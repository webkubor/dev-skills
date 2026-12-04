#!/usr/bin/env bash
# 检查每个 SKILL.md 的 frontmatter 与仓内相对链接。
set -euo pipefail
cd "$(dirname "$0")/.."
fail=0
versions=()
for f in skills/*/SKILL.md; do
  dir=$(basename "$(dirname "$f")")
  name=$(sed -n 's/^name: //p' "$f" | head -1)
  ver=$(sed -n 's/^version: //p' "$f" | head -1)
  desc=$(sed -n 's/^description: //p' "$f" | head -1)
  [ "$name" = "$dir" ] || { echo "✗ $f: name=$name 与目录 $dir 不一致"; fail=1; }
  [ -n "$ver" ] || { echo "✗ $f: 缺 version"; fail=1; }
  [ -n "$desc" ] || { echo "✗ $f: 缺 description"; fail=1; }
  versions+=("$ver")
done
uniq=$(printf '%s\n' "${versions[@]}" | sort -u | wc -l | tr -d ' ')
[ "$uniq" = 1 ] || { echo "✗ 各 SKILL.md version 不一致：${versions[*]}"; fail=1; }
while IFS= read -r md; do
  base=$(dirname "$md")
  while IFS= read -r link; do
    target="${link%%#*}"
    [ -z "$target" ] && continue
    [ -e "$base/$target" ] || { echo "✗ $md: 断链 $link"; fail=1; }
  done < <(grep -o '](\([^)]*\))' "$md" | sed 's/^](//; s/)$//' | grep -v '^https\?://' || true)
done < <(find . -name '*.md' -not -path './.git/*')
[ "$fail" = 0 ] && echo "✓ check passed (${#versions[@]} skills, version ${versions[0]})"
exit $fail
