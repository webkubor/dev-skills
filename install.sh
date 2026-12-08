#!/usr/bin/env bash
# dev-skills 统一安装入口：把一个 skill 挂进本机各 Agent 的 skills 目录。
# 自带安装器的 skill 走自己的；其余（产品、UI 类）经 scripts/install-skill.py 复用规范安装器。
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
GENERIC="$HERE/scripts/install-skill.py"

usage() {
  echo "用法: ./install.sh <skill|all> [安装器参数...]" >&2
  echo "" >&2
  echo "  <skill>  skills/ 下任一目录名，例如 gitflow、prd、ui-design" >&2
  echo "  all      把 skills/ 下全部 skill 依次装上" >&2
  echo "" >&2
  echo "安装器参数：--list（只看会装到哪）/ --copy / --uninstall / --target <claude|codex|agents|dsh|magpie|hermes>" >&2
  echo "给 Node 包接发版门禁是另一件事，用 skills/release-sync/install-version-gate.sh。" >&2
  echo "" >&2
  echo "可装的 skill：" >&2
  for d in "$HERE"/skills/*/; do [ -f "$d/SKILL.md" ] && echo "  $(basename "$d")" >&2; done
}

install_one() {
  local name="$1"; shift
  local dir="$HERE/skills/$name"
  [ -f "$dir/SKILL.md" ] || { echo "未知 skill: $name" >&2; usage; exit 1; }
  case "$name" in
    gitflow|pr-contributor) bash "$dir/install.sh" "$@" ;;
    release-sync)           bash "$dir/install-skill.sh" "$@" ;;
    *)                      python3 "$GENERIC" "$name" "$@" ;;
  esac
}

case "${1:-}" in
  -h|--help|"") usage; exit 0 ;;
  all)
    shift
    for d in "$HERE"/skills/*/; do
      [ -f "$d/SKILL.md" ] || continue
      echo "== $(basename "$d")"
      install_one "$(basename "$d")" "$@"
    done
    ;;
  *) name="$1"; shift; install_one "$name" "$@" ;;
esac
