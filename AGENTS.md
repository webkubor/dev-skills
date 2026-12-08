# dev-skills 维护约定

- 本仓是产品、UI、Git 协作三类 skill 的唯一真源。别的仓只放链接，不复制正文。
- 每个 skill 一个目录：`skills/<名>/SKILL.md`，frontmatter 的 `name` 与目录名一致，带 `version` 和 `description`。
- 边界：产品判断放产品类 skill，视觉与交互放 UI 类 skill（入口 `ui-design`），文字写法放 writing-standard-skills，不往本仓塞。
- skill 里指向本仓文档的绝对链接统一写 `https://github.com/webkubor/dev-skills/blob/main/<路径>.md`（copy 安装时相对链接会断）。
- UI 可选 CLI 在 `ui-craft/`，维护细则见 `ui-craft/AGENTS.md`。
- 结构性变更写进根 `CHANGELOG.md`，每条写清改了什么、谁提出。
- 提交前运行：`bash scripts/check-skills.sh`、`node scripts/check-links.mjs --offline`；动了 `ui-craft/` 再跑 `cd ui-craft && npm test && npm run check`。
