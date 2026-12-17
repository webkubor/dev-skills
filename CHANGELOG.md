# 集合仓变更记录

各 skill 的功能变更记录在各自目录内：`skills/pr-contributor/CHANGELOG.md`、`skills/release-sync/CHANGELOG.md`。本文件只记集合仓层面的结构性变更。

## 未发布

- 由 owner（2026-12-17）明确设计、动效、体验与产品哲学硬标准（「UI 不好看就是 Bug，动画不优美、体验不自然就是 Bug」；视觉 7 条禁令与层级要求、交互 5 条原则、产品哲学 5 条与人机分工）：
  - `skills/gemini-frontend-design/references/owner-baseline.md` 新增「视觉与交互硬红线」，同步更新场景、真实交互 Demo 与 Onboarding 多轮打磨口径。
  - `skills/ui-design/SKILL.md`（1.3.0）将“审美与体验不好看即 Bug”“统一设计语言”“AI 负责实现、人主导判断和审美”写入顶层取舍，并指向 `writing-standard-skills` 的 `ui-copy`。
  - `skills/ui-design/references/owner-motion-preferences.md` 前置空间连续性、即刻反馈、日常克制/关键时刻仪式感、按需展开四条动效铁律。
  - `ui-craft/docs/frontend-review-standard.md` 将过度卡片化/容器套容器、功能页 Slogan/无意义装饰小字、缺乏空间连续性或即时反馈纳入首屏否决与体验 Bug 口径。
  - `skills/product-principles/SKILL.md`（1.2.0）新增「产品品质与人机分工」五条原则。

- 按维护者要求分开设计与首屏验收。新增可离线运行的 Ripple 交互示例、浏览器截图和逐图验收记录。

- 按维护者要求统一个人开源与私有项目的设计入口。新建、借鉴、还原、修复和评审分别处理。将风格、动效和工作台布局改为按场景取用的参考，补充正反例与行为验收。

- 按维护者要求清理已退役的设计技能入口。安装程序与中英文说明统一使用仓内的 `gemini-frontend-design`，并检查分发清单和说明中的链接。

## [2.2.0] - 2026-12-15

- 由 owner 提出「让 AI 真正具备代码架构意识（类型、API、业务入口、复用工具包、高内聚低耦合、少写垃圾代码）」触发：
  - 新增 `skills/architecture-hygiene`（v1.0.0）：固化动手前 3 问预检、仓库 80 行蓝图模板（`templates/ARCHITECTURE.template.md`）、零依赖可复用架构边界门禁测试（`templates/arch-guard.test.mjs`，拦截 UI 裸 fetch / 跨层引 db / 工具层反向依赖 / 超大文件）、跨项目三次复用沉淀与提交前减法复核。

## [2.1.0] - 2026-12-15

- 由 owner 反馈桌面工作台交互与空间布局问题并指示「以桌面端作实验田、沉淀回 `dev-skills` 基座」触发：
  - `skills/ui-design` 新增 [references/desktop-workspace-layout.md](skills/ui-design/references/desktop-workspace-layout.md)，明确桌面工作台四条硬契约（首屏主区优先 + 次要大卡默认折叠、同页点选零跳顶、主从分栏同屏并排独立滚动、高频闭环直达一级导航）与 Playwright 几何/滚动门禁范式；同步更新 `skills/ui-design/SKILL.md` 与 `templates/DESIGN.md`。
  - `ui-craft/docs/visual-rules.json` 新增两条带桌面工作台实测证据的 trial 规则：`layout.desktop-first-screen-workspace` 与 `interaction.same-page-selection-no-scroll-jump`；`ui-craft/docs/frontend-review-standard.md` 补齐桌面工作台附加交互检查。

## [2.0.0] - 2026-12-08

- 并入 `webkubor/product-skills`（14 个产品 skill，v1.1.0）与 `webkubor/ui-craft`（4 个 UI skill + 可选 CLI），用 `git subtree` 保留两仓完整提交历史。owner 原话：「现在太散了」。
- 全部 skill 平铺在 `skills/`，共 22 个：产品 14 · UI 4 · Git 4。UI CLI 留在 `ui-craft/`，`setup` 只铺 UI 四个 skill。
- 根安装入口 `install.sh` 支持 `skills/` 下任一 skill 和 `all`；没有自带安装器的 skill 经 `scripts/install-skill.py` 复用规范安装器，不改各副本摘要。
- 新增 `scripts/check-skills.sh`（frontmatter）与仓根 `scripts/check-links.mjs`（原 ui-craft 链接门禁，扩到 `skills/`、`docs/`、`ui-craft/docs/`），CI `skills-check.yml` 每次推送都跑。
- skill 内指向旧仓 `github.com/webkubor/ui-craft/blob/main/…` 的链接改为 `github.com/webkubor/dev-skills/blob/main/ui-craft/…`。
- 旧仓 `webkubor/product-skills`、`webkubor/ui-craft` 先归档、后按 owner「归档的那两个 skills 删除就行」删除。删前把 ui-craft 旧仓 Orca worktree 里未提交的 4 条视觉规则实测证据搬进 `ui-craft/docs/visual-rules.json`。
- CLI 安装改为本机路径：npm 不支持从 git 仓库子目录装包，`ui-craft setup` 写入的自依赖从 `github:webkubor/ui-craft` 改为 `file:<本机 dev-skills 克隆>/ui-craft`，文档同步改为「先克隆再按路径装」。已用旧写法的项目需重跑 setup 或手改依赖。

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
