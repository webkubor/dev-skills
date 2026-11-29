# 个人 UI 工作入口

所有个人项目的 UI 任务从 [ui-design](../skills/ui-design/SKILL.md) 开始。视觉和交互设计用 `gemini-frontend-design`，浏览器能力与兼容策略用 `modern-web-guidance`。每个项目先确定风格，再沿真实任务路径验收。采用的标识、色系、材质、内容层级和动效记在该项目的 DESIGN.md。

## 专项分工

| 用户要完成的事 | 唯一负责的 skill |
|---|---|
| 组织落地页的转化路径与文案 | landing-page-design |
| 根据现有稿件或网站还原页面 | ui-restore |
| 设计可中断的手势和触控反馈 | apple-design |
| 将既有画面编排成动效演示 | design-to-motion |
| 诊断视觉层级、排版和对比度 | ui-review |
| 验证跨页任务、字段与状态 | frontend-e2e |
| 排查白屏、浏览器驱动或截图异常 | browser-verify |

## 维护这个入口

每项能力只指定一个负责人。改动先说明用户需要完成什么，再检查上表已有的职责。效果差就改当前 skill；替代方案更好时，在同一变更中切换入口、移除旧 skill 和安装说明，复跑原任务。确认不用的功能直接下架，历史版本由 Git 保存。只有现有职责都无法覆盖的真实任务才增设位置。
