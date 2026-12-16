个人开源与私有项目从 `ui-design` 进入。新建与改版可用 `gemini-frontend-design` 自主探索，按稿还原用 `ui-restore`，局部修复和只读评审按任务范围执行。浏览器兼容和降级查 `modern-web-guidance`。

<h1 align="center">✳️ ui-craft</h1>

<p align="center">
  <strong>让 Agent 写出更好看的组件与页面。</strong><br>
  从设计方向、设计 token 到真实页面截图评审与修改，给 UI 工作一套能执行的流程。<br>
  <i>Help AI agents build better-looking interfaces, then verify the real page and refine it.</i>
</p>

<p align="center">
  <a href="https://github.com/webkubor/dev-skills/blob/main/LICENSE"><img src="https://img.shields.io/github/license/webkubor/dev-skills?style=for-the-badge&color=gold" alt="License"></a>
  <a href="https://github.com/webkubor/dev-skills/actions/workflows/ui-craft-ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/webkubor/dev-skills/ui-craft-ci.yml?style=for-the-badge&color=4c9a6b" alt="CI"></a>
  <a href="https://github.com/webkubor/dev-skills/stargazers"><img src="https://img.shields.io/github/stars/webkubor/dev-skills?style=for-the-badge&color=coral" alt="Stars"></a>
  <a href="https://github.com/webkubor/dev-skills/releases/latest"><img src="https://img.shields.io/github/v/release/webkubor/dev-skills?style=for-the-badge&color=6c63ff" alt="GitHub Release"></a>
</p>

<p align="center">
  <a href="README.en.md">English</a> · <a href="CHANGELOG.md">更新日志</a> · <a href="../skills/ui-design/SKILL.md">主入口 skill</a>
</p>

---

## Ripple · Liquid Glass 交互样例

[下载单文件页面](https://raw.githubusercontent.com/webkubor/dev-skills/main/ui-craft/example/liquid-glass.html) · [查看源码](example/liquid-glass.html) · [手机视口截图](assets/ripple-390.jpg) · [首屏验收记录](example/ripple-review.json)

把 HTML 存到本地后用浏览器打开。右上角可切换纯景模式，点击湖面会泛起涟漪。按播放听合成环境声，点底部切换四种声景。拖动面板上沿，观察山脊和水面如何沿玻璃边缘折射。双击上沿复位。键盘可用方向键移动，回车复位。声音和风景都在浏览器内生成。

[![Ripple 桌面实测，夕阳下的湖面映入可拖动的玻璃播放器](assets/ripple-1440.jpg)](example/liquid-glass.html)

**设计与验收分开。** `gemini-frontend-design` 负责创作，`frontend-e2e` 打开真实首屏并复核主操作。传统模板拼装、主次混乱、操作受阻、展示首页文字占主导，任何一项都判 `HOLD`。命令行工具按[验收报告](docs/review-cli.md)检查证据和结论。

## 整合的上游技能

ui-craft 是个人 UI 工程的 CLI 总入口。前两项是日常基础，其余按任务调用。下表各项均由对应上游维护，本仓不分发其技能副本。 CLI 的 `setup` 会把本地技能复制到消费项目，并接入独立 LOGO 仓库。其余上游通过 Agent 已安装的技能或表中入口使用。

| 技能与上游仓库 | 调用场景 |
|---|---|
| [gemini-frontend-design](https://github.com/google-gemini/demolab/tree/main/skills/gemini-frontend-design) | 页面视觉、结构和整页截图评审 |
| [modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance) | 浏览器实现、兼容性和降级 |
| [logo-brand-designer](https://github.com/webkubor/logo-brand-designer) | 设计或重做 LOGO；setup 可按项目克隆 |
| [browser-harness](https://github.com/browser-use/browser-harness) | 项目允许时提供浏览器驱动与取证 |
| [landing-page-design](https://github.com/elayadesign/ai-design-skills/tree/main/skills/landing-page-design) | 专门分析落地页受众、转化目标和阻力 |
| [design-to-motion](https://github.com/elayadesign/ai-design-skills/tree/5e578402da175cdc539c900e4b09ceecfadcb37c/skills/design-to-motion) | 静态稿编排与 MP4/GIF 导出；链接固定到可读取版本 |
| [product-skills](../docs/product.md) | 产品逻辑：需求是否合理、产品定义与迭代评审、产品哲学、思维透镜。UI 之前先定「该不该做、为谁做」 |
| [project-maturity-audit](https://github.com/supercli-site/scorecard/tree/main/skills/project-maturity-audit) | 公开项目成熟度与发布资料质检 |

## 入口与取舍

个人 UI 工作统一从 `ui-design` 进入。每项能力只保留一个负责的 skill。效果不好就改或替换，不再使用就连同分发入口一起删除。分工见[流程表](docs/ui-design.md)。

## Agent 写的 UI 太丑？从这里开始

`ui-craft` 是一套给 AI coding agent 使用的 UI 设计与实现 skills。它要求 Agent 在写页面之前先理解项目已有的视觉语言；如果项目还没有设计依据，就先定方向并建立 DESIGN.md 与设计 tokens。实现之后，通过真实页面截图评审找出层级、排版、密度、状态与交互问题，再按具体问题修改。

它覆盖日常组件，也覆盖完整页面。目标是让 UI 决策有依据、实现能沿用、视觉问题能被指出并修复，而不是只生成一版看起来像模板的界面。

<p align="center"><img src="assets/ui-craft-workflow.svg" alt="UI Craft 流程：理解项目、确定设计、实现组件、检查真实页面、修复并复查" width="100%"></p>

| 你遇到的问题 | ui-craft 会引导 Agent 做什么 |
|---|---|
| 页面像套模板，和产品气质对不上 | 先读项目 DESIGN.md、tokens 和既有页面；没有时再定视觉方向，避免跨项目套同一张皮 |
| 标题、表格、按钮互相抢重点 | 先明确用户任务和信息层级，再确定布局、字体角色与内容密度 |
| 组件能用，但细节粗糙 | 检查交互状态、焦点、留白、响应式和动效反馈，并按项目规则实现 |
| Agent 说“已经做完”，页面实际仍不好看 | 打开真实页面截图，逐项指出问题、修改并复查；截图和浏览器条件作为验收证据 |
| 改着改着设计越来越不一致 | 将确认后的方向写入 DESIGN.md 和 tokens，后续组件继续沿用 |

## 30 秒上手

日常组件与交互修复只加载主入口，用项目现有测试验收一次。专项技能在遇到对应问题时加载。

安装 ui-craft 的 `ui-design` skill，然后在 UI 任务开始时要求 Agent 使用它：

```bash
npx skills add webkubor/dev-skills
```

也可以从 [ui-design 主入口](../skills/ui-design/SKILL.md) 开始，按任务单独加载其它 skills。若项目已有 `DESIGN.md`，Agent 会遵循它；没有时，`ui-design` 会先建立设计依据。你已授权 Agent 自主完成时，它会记录设计假设并继续实现；涉及品牌或产品方向的关键选择才会提交预览供你决定。

### 常见问题

**怎么让 AI Agent 做出好看的页面？** 给 Agent 安装 `ui-craft` 的 `ui-design` skill，让它先读取项目设计规范，再实现并对真实页面截图进行评审和修改。只在提示词里说“做漂亮一点”通常没有可检查的设计依据。

**ui-craft 是组件库或 UI 生成器吗？** 不是。它是指导 Claude Code 等 AI coding agent 设计、实现和评审 UI 的 skills；Agent 仍在你的项目里编写真实代码并运行页面。

**它能保证页面一定好看吗？** 不能靠自动工具给审美打分。ui-craft 提供设计流程、评审维度和复查方法；具体结果仍取决于项目约束、实现质量和真实页面验证。

**它和 logo-brand-designer 有什么区别？** `logo-brand-designer` 负责品牌标识；`ui-craft` 负责组件和页面的整体设计、实现与视觉评审。

## GEO：让人和 AI 搜索都能理解

**ui-craft 是一套帮助 AI coding agent 做出更好看网页和组件的 UI design skills。** 它以 `ui-design` 为唯一入口：先遵循项目设计系统；没有设计契约时建立方向与 tokens；实现后在真实页面截图中检查并修复视觉问题。适用于 Claude Code 等支持 Agent Skills 的 coding agent。

用户常用的搜索方式包括“Agent 写的页面很丑怎么办”“怎么让 AI coding agent 写出好看的 UI”“AI 生成的组件看起来像模板怎么改”“AI 前端页面设计规范”“AI agent UI design skills”。这些问题由上方工作流程和 FAQ 直接回答；仓库不声称自动美感评分，也不保证单靠 skill 就能替代实际视觉检查。

机器可读入口：[llms.txt](llms.txt)。技能定义、安装方式、适用范围和限制均使用稳定的公开路径；中文是主要维护语言，英文说明保持同步。

## Skills

| Skill | 适合处理 |
|---|---|
| [ui-design](../skills/ui-design/SKILL.md) | **唯一入口**：从项目设计契约、方向和 tokens，到实现与验收 |
| [gemini-frontend-design](../skills/gemini-frontend-design/SKILL.md) | 页面视觉、布局、交互、动效和截图评审 |
| [ui-restore](../skills/ui-restore/SKILL.md) | 按 Figma、PRD 或截图还原页面并追踪视觉偏差根因 |
| [frontend-e2e](../skills/frontend-e2e/SKILL.md) | 页面结构、字段与交互的浏览器验收 |

## 真实评审，不把检查工具当审美

真实页面好不好看，最终要在页面上检查。使用 `gemini-frontend-design` 时，固定页面状态、视口与主题，查看真实截图，把问题对应到具体组件和设计规则；修改后再次采集相同条件下的页面进行复查。仓库的 CLI 可以辅助核对记录、色彩配对与 computed style 分布，但不会自动替 Agent 设计页面、判断截图审美，也不会把通过检查说成“页面就好看了”。

## 可选 CLI：检查与评审证据

仓库还提供零运行时依赖的 CLI，供色彩检查、页面样式采样和 UI 评审记录校验。它们辅助视觉工作，不代替设计和真实浏览器验收。

```bash
npm install -D file:/你的路径/dev-skills/ui-craft   # 先 git clone webkubor/dev-skills；CLI 不发 npm
npx ui-craft --init             # 创建色彩检查配置
npx ui-craft check              # 检查已声明的色彩对，并给出可用修复值
npx ui-craft review --init ui-review.json
npx ui-craft review ui-review.json --json
```

CLI 统一使用 `ui-craft` 命令。需要配置检查、CI、浏览器采样、评审证据格式和 Vite `setup` 的详细说明，见 [CLI 指南](docs/contrast-cli.md)。

## 交付边界

- UI skills 提供通用方法；项目自己的品牌、设计语言、路径与发布要求由项目维护。
- 真实截图应当由 Agent 或评审者打开检查。CLI 不分析截图，也不提供自动美感评分。
- 色彩对比度只是可读性的一项条件；通过它不代表页面布局、层级或无障碍已经完整验收。
- Skills 按需加载。可以安装 `ui-design` 单个入口，也可以将整个 `skills/` 目录加入 Agent 的搜索路径。

## License

[MIT](./LICENSE)
