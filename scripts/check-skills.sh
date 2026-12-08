#!/usr/bin/env bash
# 检查 skills/*/SKILL.md 的 frontmatter：name 与目录一致，带 version 和 description。
# 链接检查另由 scripts/check-links.mjs 负责。
set -euo pipefail
cd "$(dirname "$0")/.."
fail=0
count=0
for f in skills/*/SKILL.md; do
  dir=$(basename "$(dirname "$f")")
  name=$(sed -n 's/^name: *//p' "$f" | head -1 | tr -d "\"'")
  ver=$(sed -n 's/^version: *//p' "$f" | head -1)
  desc=$(sed -n 's/^description: *//p' "$f" | head -1)
  [ "$name" = "$dir" ] || { echo "✗ $f: name=$name 与目录 $dir 不一致"; fail=1; }
  [ -n "$ver" ] || { echo "✗ $f: 缺 version"; fail=1; }
  [ -n "$desc" ] || { echo "✗ $f: 缺 description"; fail=1; }
  count=$((count + 1))
done
[ "$fail" = 0 ] && echo "✓ check passed ($count skills)"
exit $fail
