#!/usr/bin/env python3
"""给没有自带安装器的 skill（产品类、UI 类）复用规范安装器。

用法：python3 scripts/install-skill.py <skills/下的目录名> [--list|--copy|--uninstall|--target X]

规范源是 skills/pr-contributor/scripts/install_skill.py，它按自身位置推出要装的 skill。
这里加载它、把 SOURCE 换成目标 skill 目录再调 main()，不复制也不改规范源，
各 skill 目录里的安装器副本摘要保持一致。
"""
import importlib.util
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parent.parent
CANONICAL = ROOT / "skills/pr-contributor/scripts/install_skill.py"


def main(argv):
    if not argv or argv[0].startswith("-"):
        print(__doc__, file=sys.stderr)
        return 2
    source = ROOT / "skills" / argv[0]
    if not (source / "SKILL.md").is_file():
        print(f"未知 skill: {argv[0]}", file=sys.stderr)
        return 1
    spec = importlib.util.spec_from_file_location("install_skill", CANONICAL)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    module.SOURCE = source
    return module.main(argv[1:])


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
