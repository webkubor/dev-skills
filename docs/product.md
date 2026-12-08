# 产品类 skills

产品逻辑与思维练习的 skills：先判断该不该做，再决定怎么做。和 UI 分开维护，UI 类 skill 按需引用；2026-12-08 由独立仓 product-skills 并入 dev-skills。

## 如果你在问这些，就用这组 skill

| 你可能这样问 AI | 对应 skill |
|---|---|
| 这个 PR / 需求该不该合？依据够不够？要拉哪些角色评审？ | `requirement-review` |
| 这个方向值不值得做？用户真的会换过来吗？ | `product-discovery` |
| 帮我写 PRD / 需求文档，验收标准怎么写？ | `prd` |
| 十个需求先做哪个？RICE 怎么算？ | `prioritization` |
| 下个季度路线图怎么排、怎么对外说？ | `roadmap` |
| 这个改动要不要做 A/B？样本要多少、跑多久？ | `experiment-design` |
| 埋点怎么设计、怎么验收？ | `tracking-plan` |
| 指标突然掉了怎么查？北极星怎么定？留存怎么看？ | `product-analytics` |
| 用户访谈怎么问？问卷怎么出才不误导？ | `user-research` |
| 竞品怎么拆、怎么写竞品分析？ | `competitor-analysis` |
| 功能上线一个月了，效果怎么复盘？ | `launch-review` |
| 新产品从零开始，怎么避免做完 80% 却不可用？页面信息怎么用真实任务验收？ | `product-iteration` |
| 我们做产品的原则是什么？更新日志为什么要写提出人和任务单？ | `product-principles` |
| 这个决策会引发什么后果？简单方案还是完整方案？ | `thinking-models` |

## 一条需求从想法到复盘

`product-discovery`（值不值得做）→ `requirement-review`（依据够不够）→ `prd`（写清楚）→ `prioritization` / `roadmap`（什么时候做）→ `tracking-plan`（上线前定好怎么量）→ `experiment-design`（要不要实验）→ `product-analytics`（上线后看数据）→ `launch-review`（复盘，结论回到路线图）。`user-research` 和 `competitor-analysis` 给前三步供证据。

| Skill | 解决什么 | 目录 |
|---|---|---|
| **requirement-review** | 决策、合并、部署、审 PR 之前，用四个问题判断需求是否合理；多角色评审清单 | [`skills/requirement-review/`](../skills/requirement-review/) |
| **product-discovery** | 做之前判断问题和方案值不值得：四类风险、机会解决方案树、Build Trap、Story Mapping、JTBD、用户价值公式 | [`skills/product-discovery/`](../skills/product-discovery/) |
| **prd** | PRD 必备章节、可测的验收标准、质量门禁，附模板和示例 | [`skills/prd/`](../skills/prd/) |
| **prioritization** | RICE / ICE / Kano / WSJF / MoSCoW 的适用场景、输入估法和常见坑 | [`skills/prioritization/`](../skills/prioritization/) |
| **roadmap** | 按目标组织的 Now / Next / Later 路线图，承诺分级，对内对外两版 | [`skills/roadmap/`](../skills/roadmap/) |
| **experiment-design** | A/B 实验假设、指标分层、样本量与时长、SRM 与偷看等陷阱 | [`skills/experiment-design/`](../skills/experiment-design/) |
| **tracking-plan** | 从问题倒推埋点：命名、属性、身份、隐私、验收 | [`skills/tracking-plan/`](../skills/tracking-plan/) |
| **product-analytics** | 北极星与指标树、漏斗、留存 cohort、指标异动排查 | [`skills/product-analytics/`](../skills/product-analytics/) |
| **user-research** | 访谈、问卷、招募与洞察合成 | [`skills/user-research/`](../skills/user-research/) |
| **competitor-analysis** | 竞品拆解维度、证据规则、学什么与不学什么 | [`skills/competitor-analysis/`](../skills/competitor-analysis/) |
| **launch-review** | 上线后复盘：目标对实际、决策质量与结果质量、继续 / 迭代 / 下线 | [`skills/launch-review/`](../skills/launch-review/) |
| **product-iteration** | 从真实业务闭环倒推需求，MVP 阶段门禁，页面信息层级与真实任务验收 | [`skills/product-iteration/`](../skills/product-iteration/) |
| **product-principles** | 产品哲学：用户功能、用户反馈、更新日志、用户贡献做成一条线；判断优先顺序；PDCA | [`skills/product-principles/`](../skills/product-principles/) |
| **thinking-models** | 十个思维透镜：worse-is-better、Amdahl、Conway、Gall、Postel、二阶效应、减法等 | [`skills/thinking-models/`](../skills/thinking-models/) |

## 安装

```bash
npx skills add webkubor/dev-skills
```

或克隆后用 `bash install.sh <skill名>` 装进本机各 Agent。

## 边界

- 产品判断（该不该做、为谁做、怎么验收）在这里。
- 视觉、交互、前端实现与评审在本仓 UI 类 skill（入口 [ui-design](../skills/ui-design/SKILL.md)），可选 CLI 在 [ui-craft/](../ui-craft/)。
- 文字怎么写（发版说明、工单、汇报）在 [writing-standard-skills](https://github.com/webkubor/writing-standard-skills)。

## 许可

MIT
