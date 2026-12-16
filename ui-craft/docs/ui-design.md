# 个人 UI 工作入口

所有个人项目的 UI 任务从 [ui-design](../../skills/ui-design/SKILL.md) 开始。视觉和交互设计用 `gemini-frontend-design`，浏览器能力与兼容策略用 `modern-web-guidance`。开源与私有项目都按意图选择路径。新建或改版可自主探索风格，借鉴参考时只保留指定特征。按稿还原对照原稿，局部修复保护周边体验，只评审时不改文件。跨页面复用的设计决定记在项目 DESIGN.md。

外部任务按 [README 上游清单](../README.md#整合的上游技能)选择。新建品牌或重做 LOGO 交给 logo-brand-designer；已有标识的项目直接读取资产。设计自查之后，由 frontend-e2e 独立验收首屏。项目要求的截图和浏览器工具优先。

## 本仓专项分工

| 用户要完成的事 | 唯一负责的 skill |
|---|---|
| 设计页面视觉、布局、交互与动效 | [gemini-frontend-design](../../skills/gemini-frontend-design/SKILL.md) |
| 根据现有稿件或网站还原页面 | ui-restore |
| 首屏验收、验证跨页任务、字段与状态 | frontend-e2e |

## 交付验收

分别按[样式与阶段截图](frontend-review-standard.md)和[前端工程交付检查](frontend-engineering-methods.md)记录结果。发布执行与线上复验使用目标项目的环境和发布入口。

## 维护这个入口

每项能力只指定一个负责人。改动先说明用户需要完成什么，再检查上表已有的职责。效果差就改当前 skill；替代方案更好时，在同一变更中切换入口、移除旧 skill 和安装说明，复跑原任务。确认不用的功能直接下架，历史版本由 Git 保存。只有现有职责都无法覆盖的真实任务才增设位置。
