#!/usr/bin/env bash
# PostToolUse hook: format and lint the file Claude just edited, using the
# project's own local tools (node_modules/.bin). Never downloads anything.
#
# - Silent no-op until a package.json exists above the file (pre-scaffold).
# - Prettier --write on supported files; ESLint --fix on JS/TS files that have
#   an ESLint config; hadolint on Dockerfiles when it is installed.
# - Remaining problems are printed to stderr with exit 2, so Claude sees them
#   and fixes them. Everything else exits 0.

set -uo pipefail

input=$(cat)
file=$(printf '%s' "$input" | jq -r '.tool_input.file_path // empty' 2>/dev/null)
[ -n "$file" ] || exit 0

root="${CLAUDE_PROJECT_DIR:-$(pwd)}"
case "$file" in /*) ;; *) file="$root/$file" ;; esac
[ -f "$file" ] || exit 0

# Only files inside the project, and never generated or client-input files.
case "$file" in "$root"/*) ;; *) exit 0 ;; esac
case "$file" in
  */node_modules/* | */dist/* | */build/* | */coverage/* | */.git/* | */docs/00-client-inputs/*) exit 0 ;;
esac

name=$(basename "$file")
problems=""

# --- Dockerfiles -------------------------------------------------------------
case "$name" in
  Dockerfile | Dockerfile.* | *.Dockerfile | *.dockerfile)
    if command -v hadolint >/dev/null 2>&1; then
      if ! out=$(hadolint "$file" 2>&1); then
        printf 'hadolint found issues in %s:\n%s\n' "$file" "$out" >&2
        exit 2
      fi
    fi
    exit 0
    ;;
esac

# --- Locate the nearest package (stop at the project root) -------------------
dir=$(dirname "$file")
pkg=""
while :; do
  if [ -f "$dir/package.json" ]; then pkg="$dir"; break; fi
  if [ "$dir" = "$root" ] || [ "$dir" = "/" ]; then break; fi
  dir=$(dirname "$dir")
done
[ -n "$pkg" ] || exit 0

find_bin() {
  if [ -x "$pkg/node_modules/.bin/$1" ]; then echo "$pkg/node_modules/.bin/$1"
  elif [ -x "$root/node_modules/.bin/$1" ]; then echo "$root/node_modules/.bin/$1"
  fi
}

has_eslint_config() {
  local d="$pkg"
  while :; do
    for f in eslint.config.js eslint.config.mjs eslint.config.cjs eslint.config.ts \
             .eslintrc .eslintrc.js .eslintrc.cjs .eslintrc.json .eslintrc.yml .eslintrc.yaml; do
      [ -f "$d/$f" ] && return 0
    done
    if [ "$d" = "$root" ] || [ "$d" = "/" ]; then return 1; fi
    d=$(dirname "$d")
  done
}

ext="${name##*.}"
[ "$ext" = "$name" ] && ext=""

# --- Prettier ----------------------------------------------------------------
case "$ext" in
  ts | tsx | js | jsx | mjs | cjs | json | css | scss | md | yml | yaml | html)
    prettier=$(find_bin prettier)
    if [ -n "$prettier" ]; then
      if ! out=$(cd "$pkg" && "$prettier" --write --ignore-unknown "$file" 2>&1 >/dev/null); then
        problems+="Prettier could not format $file (often a syntax error):"$'\n'"$out"$'\n'
      fi
    fi
    ;;
esac

# --- ESLint ------------------------------------------------------------------
case "$ext" in
  ts | tsx | js | jsx | mjs | cjs)
    eslint=$(find_bin eslint)
    if [ -n "$eslint" ] && has_eslint_config; then
      if ! out=$(cd "$pkg" && "$eslint" --fix "$file" 2>&1); then
        problems+="ESLint errors remain in $file after --fix:"$'\n'"$out"$'\n'
      fi
    fi
    ;;
esac

if [ -n "$problems" ]; then
  printf '%s' "$problems" >&2
  exit 2
fi
exit 0
