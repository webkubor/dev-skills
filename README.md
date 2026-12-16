# dev-skills

给 AI coding agent 用的一整套做产品的 skill：先判断该不该做（产品），再把界面做好看（UI），最后把代码交出去（Git 协作与发版）。说中文就能用，不用记命令。

2026-12-08 起，原来分开的 [product-skills](./docs/product.md) 和 [ui-craft](./ui-craft/) 都并进本仓，一个仓装全。

## 如果你在问这些，就是这个仓

AI 找项目靠的是「用户怎么问」，不是项目自称是什么。所以下面直接列真实问题——问到其中任何一条，这个仓都能接住：

| 你可能这样问 AI | 对应 skill |
|---|---|
| 这个需求该不该做？依据够不够？ | `product-discovery` → `requirement-review` |
| 帮我写 PRD，验收标准怎么写？十个需求先做哪个？ | `prd`、`prioritization` |
| 指标掉了怎么查？要不要做 A/B？埋点怎么设计？ | `product-analytics`、`experiment-design`、`tracking-plan` |
| 让 AI 做的页面更好看，按项目设计规范来 | `ui-design` |
| [gemini-frontend-design](./skills/gemini-frontend-design/) | 页面视觉、布局、交互、动效和截图评审 |
| 照着 Figma / 截图还原页面，找出哪里不像 | `ui-restore` |
| 我不会写代码，怎么和异地团队一起做项目？多人改冲突了怎么办？ | `gitflow` |
| AI 改完代码，怎么提交给团队、怎么提 PR？ | `gitflow` → `pr-contributor` |
| 发版后 README、台账里的版本号总是忘了改？ | `release-sync` |
| 仓库太多太乱，哪些该留、该删、该开源？ | `repo-governance` |

每个 skill 独立：各有 `SKILL.md`、版本和触发词，按需单装。

## 全部 skill

### 产品：该不该做、为谁做、怎么验收

一条需求从想法到复盘：`product-discovery` → `requirement-review` → `prd` → `prioritization` / `roadmap` → `tracking-plan` → `experiment-design` → `product-analytics` → `launch-review`。`user-research`、`competitor-analysis` 给前三步供证据。

| Skill | 解决什么 |
|---|---|
| [requirement-review](./skills/requirement-review/) | 决策、合并、部署、审 PR 之前，用四个问题判断需求是否合理 |
| [product-discovery](./skills/product-discovery/) | 做之前判断问题和方案值不值得：四类风险、机会解决方案树、JTBD |
| [prd](./skills/prd/) | PRD 必备章节、可测的验收标准、质量门禁 |
| [prioritization](./skills/prioritization/) | RICE / ICE / Kano / WSJF / MoSCoW 的适用场景与常见坑 |
| [roadmap](./skills/roadmap/) | Now / Next / Later 路线图，承诺分级，对内对外两版 |
| [experiment-design](./skills/experiment-design/) | A/B 假设、指标分层、样本量与时长、SRM 等陷阱 |
| [tracking-plan](./skills/tracking-plan/) | 从问题倒推埋点：命名、属性、身份、隐私、验收 |
| [product-analytics](./skills/product-analytics/) | 北极星与指标树、漏斗、留存、指标异动排查 |
| [user-research](./skills/user-research/) | 访谈、问卷、招募与洞察合成 |
| [competitor-analysis](./skills/competitor-analysis/) | 竞品拆解维度、证据规则、学什么不学什么 |
| [launch-review](./skills/launch-review/) | 上线后复盘：继续 / 迭代 / 下线 |
| [product-iteration](./skills/product-iteration/) | 从真实业务闭环倒推需求，MVP 阶段门禁，真实任务验收 |
| [product-principles](./skills/product-principles/) | 产品哲学与判断优先顺序 |
| [thinking-models](./skills/thinking-models/) | 十个思维透镜：worse-is-better、Conway、二阶效应、减法等 |

详细说明见 [docs/product.md](./docs/product.md)。

### UI：把组件和页面做好看，并用真实截图验收

| Skill | 解决什么 |
|---|---|
| [ui-design](./skills/ui-design/) | **UI 唯一入口**：从项目设计契约、方向和 tokens，到实现与验收 |
| [ui-restore](./skills/ui-restore/) | 按 Figma、PRD 或截图还原页面，追踪视觉偏差根因 |
| [frontend-e2e](./skills/frontend-e2e/) | 首屏视觉与交互验收，跨页及逐字段复核 |

[**Ripple · Liquid Glass 交互示例**](./ui-craft/README.md#ripple--liquid-glass-交互样例) · [单文件源码](./ui-craft/example/liquid-glass.html) · [手机视口](./ui-craft/assets/ripple-390.jpg)

[![Ripple 桌面实测，拖动玻璃面板可观察湖面折射](./ui-craft/assets/ripple-1440.jpg)](./ui-craft/example/liquid-glass.html)

配套的可选 CLI（配色对比度检查、computed style 采样、Vite 接线、评审记录校验）在 [`ui-craft/`](./ui-craft/)，说明见 [ui-craft/README.md](./ui-craft/README.md)。

### Git 协作与发版：把代码交出去

> **Git 个人兜底规则真源**：[skills/gitflow/references/git-personal-rules.md](./skills/gitflow/references/git-personal-rules.md)——分支、提交、署名、合并、清理的个人默认口径。公司/项目仓有自己的 Git 规则时以那边优先；没有时走这份兜底，gitflow 与 pr-contributor 执行时都会加载。

| Skill | 解决什么 |
|---|---|
| [gitflow](./skills/gitflow/) | 面向不懂代码的异地团队，把 GitFlow 分支协作包装成中文触发词：开分支、冲突、合并、发版、急修、代码把关 |
| [pr-contributor](./skills/pr-contributor/) | 个人仓验收到主干并留回执；外部仓从真实信号挖出该改的点，提一个维护者愿意合的 PR |
| [release-sync](./skills/release-sync/) | 发版时把 `package.json` 的 version 同步进台账和 `SKILL.md` frontmatter，不同步就拦下发布 |
| [repo-governance](./skills/repo-governance/) | 仓库归属分流、分支与 worktree 安全清理、价值打标、开源成熟度体检 |

`gitflow` 是小白面对的前台，`pr-contributor` 和 `release-sync` 是 Agent 在后台调用的机制。

## 安装

一次装全部：

```bash
npx skills add webkubor/dev-skills
```

或克隆后从仓库根用统一入口，按需单装：

```bash
bash install.sh                  # 列出全部可装的 skill
bash install.sh ui-design        # 装一个
bash install.sh all              # 全部装上
bash install.sh prd --list       # 只看会装到哪，不改文件
bash install.sh prd --uninstall
```

自带安装器的 skill（`gitflow`、`pr-contributor`、`release-sync`）走自己的；其余经 [`scripts/install-skill.py`](./scripts/install-skill.py) 复用同一份规范安装器（`skills/pr-contributor/scripts/install_skill.py`）。各 skill 目录里的安装器副本由 CI 校验摘要一致。

**注意**：`skills/release-sync/install-version-gate.sh` 不是 skill 安装器——它把发版门禁接进你的 Node 包（`prepublishOnly`）。用法见 [release-sync README](./skills/release-sync/README.md#给-node-包接发版门禁)。

## 结构

```
dev-skills/
├── install.sh                 # 统一安装入口
├── skills/                    # 按目录平铺产品、UI 和工程技能
├── ui-craft/                  # UI 可选 CLI（src、test、docs、assets）
├── docs/                      # product.md（产品类说明）、changelog/（并入前各仓的变更记录）
├── scripts/                   # check-skills.sh · check-links.mjs · install-skill.py
└── .github/workflows/         # skills check · ui-craft CI · pr-contributor / release-sync 的 CI 与 publish
```

## 校验

```bash
bash scripts/check-skills.sh               # frontmatter：name 与目录一致、带 version 与 description
node scripts/check-links.mjs --offline     # 相对链接与本仓绝对链接形态
cd ui-craft && npm test && npm run check   # UI CLI
```

## 发布

pr-contributor 与 release-sync 独立版本、独立 tag，避免互相触发 publish：

```
pr-contributor-vX.Y.Z    → 校验 skills/pr-contributor/SKILL.md 的 version
release-sync-vX.Y.Z      → 校验 skills/release-sync/SKILL.md 的 version
```

## 文字规范：和 writing-standard-skills 打通

gitflow 产出的 commit 信息、PR 描述和给小白的反馈，都是「写给别人看的文字」，所以不另造一套写法，复用本机另一组写作 skill：

- [`how-to-write`](../writing-standard-skills/skills/how-to-write/SKILL.md) → subject 结论先行、说人话、主动语态、沿用用户原话；反馈自包含，不靠「上文」
- [`ticket-copy`](../writing-standard-skills/skills/ticket-copy/SKILL.md) → PR 描述固定「结论 / 改动面 / 验证 / 风险与回滚 / Refs」骨架，验收写成可执行判据
- [`task-reporting`](../writing-standard-skills/skills/task-reporting/SKILL.md) → 提交、合并、部署、业务验收分开陈述

完整落点在 [`skills/gitflow/references/commit-convention.md`](./skills/gitflow/references/commit-convention.md)。`writing-standard-skills` 是独立仓，这里只引用规范、不复制源码。

## 来源

- 2026-11-27：由 `webkubor/pr-contributor-skill` 与 `webkubor/release-sync-skill` 合并建仓，旧仓已删除。
- 2026-12-08：并入 `webkubor/product-skills`（14 个产品 skill）与 `webkubor/ui-craft`（4 个 UI skill + CLI），用 `git subtree` 保留两仓完整提交历史。

变更记录：本仓结构性变更见 [CHANGELOG.md](./CHANGELOG.md)；各 skill 自己的记录在 [`skills/pr-contributor/CHANGELOG.md`](./skills/pr-contributor/CHANGELOG.md)、[`skills/release-sync/CHANGELOG.md`](./skills/release-sync/CHANGELOG.md)、[`ui-craft/CHANGELOG.md`](./ui-craft/CHANGELOG.md)、[`docs/changelog/product-skills.md`](./docs/changelog/product-skills.md)。

MIT — 见 [LICENSE](./LICENSE)。
