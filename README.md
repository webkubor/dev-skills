# product-skills

产品逻辑与思维练习的 skills：先判断该不该做，再决定怎么做。和 UI 分开维护，UI 仓（如 [ui-craft](https://github.com/webkubor/ui-craft)）按需引用。

## 如果你在问这些，就是这个仓

| 你可能这样问 AI | 对应 skill |
|---|---|
| 这个 PR / 需求该不该合？依据够不够？ | `requirement-review` |
| 新产品从零开始，怎么避免做完 80% 却不可用？ | `product-iteration` |
| 页面信息太多还是太少？怎么用真实任务验收？ | `product-iteration` |
| 我们做产品的原则是什么？更新日志为什么要写提出人和任务单？ | `product-principles` |
| 这个决策会引发什么后果？简单方案还是完整方案？ | `thinking-models` |

| Skill | 解决什么 | 目录 |
|---|---|---|
| **requirement-review** | 决策、合并、部署、审 PR 之前，先用四个问题判断需求是否合理 | [`skills/requirement-review/`](skills/requirement-review/) |
| **product-iteration** | 从真实业务闭环倒推需求，MVP 阶段门禁，页面信息层级与真实任务验收 | [`skills/product-iteration/`](skills/product-iteration/) |
| **product-principles** | 产品哲学：用户功能、用户反馈、更新日志、用户贡献做成一条线；判断优先顺序；PDCA | [`skills/product-principles/`](skills/product-principles/) |
| **thinking-models** | 十个思维透镜：worse-is-better、Amdahl、Conway、Gall、Postel、二阶效应、减法等 | [`skills/thinking-models/`](skills/thinking-models/) |

## 安装

```bash
npx skills add webkubor/product-skills
```

或克隆后把 `skills/<名>` 软链到 Agent 的 skills 目录（`~/.claude/skills/`、`~/.codex/skills/` 等）。

## 边界

- 产品判断（该不该做、为谁做、怎么验收）在这里。
- 视觉、交互、前端实现与评审在 [ui-craft](https://github.com/webkubor/ui-craft)。
- 文字怎么写（发版说明、工单、汇报）在 [writing-standard-skills](https://github.com/webkubor/writing-standard-skills)。

## 许可

MIT
