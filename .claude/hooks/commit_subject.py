"""Print the subject line of the inline message in a `git commit` command (stdin).

Handles `-m "…"`, `-m '…'`, `--message=…` and the heredoc form
`-m "$(cat <<'EOF' … EOF)"`. Prints nothing when there is no inline message.
"""
import re
import sys

cmd = sys.stdin.read()
m = re.search(r"<<-?\s*['\"]?(\w+)['\"]?[ \t]*\n(.*?)\n[ \t]*\1\b", cmd, re.S)
if m:
    body = m.group(2)
else:
    m = re.search(r"""(?:-m|--message)(?:\s+|=)(?:"((?:\\.|[^"\\])*)"|'([^']*)'|(\S+))""", cmd, re.S)
    body = next((g for g in m.groups() if g is not None), "") if m else ""
for line in body.splitlines():
    if line.strip():
        print(line.strip())
        break
