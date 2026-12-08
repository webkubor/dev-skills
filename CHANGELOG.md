# 集合仓变更记录

各 skill 的功能变更记录在各自目录内：`skills/pr-contributor/CHANGELOG.md`、`skills/release-sync/CHANGELOG.md`。本文件只记集合仓层面的结构性变更。

## [2.0.0] - 2026-12-08

- 并入 `webkubor/product-skills`（14 个产品 skill，v1.1.0）与 `webkubor/ui-craft`（4 个 UI skill + 可选 CLI），用 `git subtree` 保留两仓完整提交历史。owner 原话：「现在太散了」。
- 全部 skill 平铺在 `skills/`，共 22 个：产品 14 · UI 4 · Git 4。UI CLI 留在 `ui-craft/`，`setup` 只铺 UI 四个 skill。
- 根安装入口 `install.sh` 支持 `skills/` 下任一 skill 和 `all`；没有自带安装器的 skill 经 `scripts/install-skill.py` 复用规范安装器，不改各副本摘要。
- 新增 `scripts/check-skills.sh`（frontmatter）与仓根 `scripts/check-links.mjs`（原 ui-craft 链接门禁，扩到 `skills/`、`docs/`、`ui-craft/docs/`），CI `skills-check.yml` 每次推送都跑。
- skill 内指向旧仓 `github.com/webkubor/ui-craft/blob/main/…` 的链接改为 `github.com/webkubor/dev-skills/blob/main/ui-craft/…`。
- 已知限制：`ui-craft setup` 写进消费项目的依赖仍是 `github:webkubor/ui-craft`（npm 不支持从仓库子目录装包），旧仓需归档保留、不能删除。

## [1.1.0] - 2026-11-27

- 新增第三个 skill `gitflow`（v0.1.0）：面向不懂代码的异地团队，把 GitFlow 分支协作包装成中文触发词工作流。覆盖五个场景——开分支、多人冲突、做完合并、发版/急修、AI 改动把关。
- `gitflow` 的提交信息遵循本技能的提交约定：Conventional Commits + `Agent:` trailer，author 交给 `~/.gitconfig` 解析，绝不用 `-c` / `--author` 临时覆盖。
- 根安装入口新增 `gitflow`；三份安装器副本 hash 一致。

## [1.0.0] - 2026-11-27

- 新建 `webkubor/dev-skills` 集合仓，收纳 `pr-contributor`（v0.2.0）与 `release-sync`（v0.1.1）两个独立 skill。
- 根层新增统一安装入口 `install.sh <skill>`，底层转发到各 skill 自有安装器，安装器规范源与副本结构不变。
- release-sync 的发版门禁接线脚本 `install.sh` 改名为 `install-version-gate.sh`，与 skill 安装入口区分。
- GitHub Actions 上移到根层 `.github/workflows/`，两份 publish 改用 `pr-contributor-v*` / `release-sync-v*` 独立 tag 前缀。
- 所有指向旧仓库的链接更新为 `webkubor/dev-skills`；旧仓 `pr-contributor-skill`、`release-sync-skill` 删除。
