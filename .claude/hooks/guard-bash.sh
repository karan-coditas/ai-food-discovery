#!/usr/bin/env bash
# PreToolUse hook (Bash): enforce the commit subject rule (CLAUDE.md golden rule 4)
# for commits Claude makes with -m / heredoc messages.
#   REQ-012: …   |   REQ-012, REQ-013: …   |   docs: …   |   chore(D-001): …
#   (Merge … and Revert … are allowed.)
# Commits without an inline message (-F, editor) are left to .githooks/commit-msg.

set -uo pipefail

input=$(cat)
cmd=$(printf '%s' "$input" | jq -r '.tool_input.command // empty' 2>/dev/null)
[ -n "$cmd" ] || exit 0
printf '%s' "$cmd" | grep -Eq '(^|[;&|[:space:]])git([[:space:]]+-[cC][[:space:]]+[^[:space:]]+)*[[:space:]]+commit([[:space:]]|$)' || exit 0

subject=$(printf '%s' "$cmd" | python3 "$(dirname "$0")/commit_subject.py")
[ -n "$subject" ] || exit 0

if printf '%s' "$subject" | grep -Eq '^(REQ-[0-9]{3}(, ?REQ-[0-9]{3})*: |docs(\([^)]+\))?: |chore\(D-[0-9]{3}\): |Merge |Revert )'; then
  exit 0
fi
printf 'Blocked by .claude/hooks/guard-bash.sh: commit subject "%s" must start with "REQ-NNN: ", "docs: " or "chore(D-NNN): " (CLAUDE.md golden rule 4).\n' "$subject" >&2
exit 2
