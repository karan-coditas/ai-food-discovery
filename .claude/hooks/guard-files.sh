#!/usr/bin/env bash
# PreToolUse hook (Edit|Write|MultiEdit|NotebookEdit): refuse writes that break
# golden rules 3 and 6.
#   - docs/00-client-inputs/** is read-only (humans file client material there)
#   - .env / .env.* files hold real config; only .env.example is editable
#   - new content must not contain something that looks like a live secret
# Exit 2 + stderr blocks the tool call and tells Claude why. Otherwise exit 0.

set -uo pipefail

input=$(cat)
file=$(printf '%s' "$input" | jq -r '.tool_input.file_path // .tool_input.notebook_path // empty' 2>/dev/null)
[ -n "$file" ] || exit 0

root="${CLAUDE_PROJECT_DIR:-$(pwd)}"
case "$file" in /*) ;; *) file="$root/$file" ;; esac
rel="${file#"$root"/}"
name=$(basename "$file")

block() { printf 'Blocked by .claude/hooks/guard-files.sh: %s\n' "$1" >&2; exit 2; }

case "$rel" in
  docs/00-client-inputs/*)
    block "docs/00-client-inputs/ is read-only client material (golden rule 3). Put derived work in docs/01-discovery/ or later." ;;
esac

case "$name" in
  .env.example) ;;
  .env | .env.*)
    block "$name holds real configuration. Edit .env.example instead and let a human fill the real values (golden rule 6)." ;;
esac

# Content being written: Write.content, Edit.new_string, MultiEdit.edits[].new_string, NotebookEdit.new_source
content=$(printf '%s' "$input" | jq -r '[.tool_input.content, .tool_input.new_string, .tool_input.new_source, (.tool_input.edits // [] | .[].new_string)] | map(select(. != null)) | join("\n")' 2>/dev/null)
[ -n "$content" ] || exit 0

# High-confidence secret shapes only (keep false positives rare).
patterns=(
  'AKIA[0-9A-Z]{16}'                                  # AWS access key id
  '-----BEGIN ([A-Z]+ )?PRIVATE KEY-----'             # PEM private key
  'sk_live_[0-9A-Za-z]{16,}'                          # Stripe live key
  'rzp_live_[0-9A-Za-z]{12,}'                         # Razorpay live key
  'gh[pousr]_[0-9A-Za-z]{36}'                         # GitHub token
  'xox[abprs]-[0-9A-Za-z-]{10,}'                      # Slack token
  'AIza[0-9A-Za-z_-]{35}'                             # Google API key
  'postgres(ql)?://[^:@/[:space:]]+:[^@/[:space:]]{8,}@[^/[:space:]]*\.(com|net|io|aws|cloud)' # DB URL with password on a real host
)
for p in "${patterns[@]}"; do
  if printf '%s' "$content" | grep -Eq -e "$p"; then
    block "the new content of $rel matches a secret pattern ($p). Use an env var / Secrets Manager reference and synthetic values (golden rule 6)."
  fi
done
exit 0
