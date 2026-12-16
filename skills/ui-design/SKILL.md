---
name: ui-design
description: 项目 UI 设计入口。所有官网、Web App 与可视化界面的设计统一使用 `gemini-frontend-design`（含 `owner-baseline.md`）统一视觉和交互，使用 `modern-web-guidance` 选择浏览器能力、核对兼容性和降级方式。
version: "1.0.0"
---

# 项目 UI 设计

1. **先看 LOGO。** 新建或重做标志时调用独立的 `logo-brand-designer`。找到项目实际使用的标志和对应品牌规范。已有正式主色就沿用；标志为单色或有多个颜色时，先查品牌定义。个人站可用头像作标识，主题色可独立依据内容和作者的参考来定。
2. **把主题色落到项目 tokens。** 从品牌主色建立色阶，为背景、文字、主操作、选中和焦点分配用途，补齐中性色与成功、警告、错误色。检查实际前景与背景组合的对比度，复用已有 token 名称。
3. **整套设计一起定。** 加载本地唯一规范源 `gemini-frontend-design`（及其 `references/owner-baseline.md`），以用户参考和前两步确定的品牌为输入（若未安装则运行 `dev-skills/install.sh gemini-frontend-design`）。先定 `DESIGN.md` 与所有页面共用的字体层级、间距、材质、控件状态和动效，再用真实内容贯通一条跨页路径。在桌面和手机上点过这条路径，确认整套方向后推广到其余页面。

4. **用 modern-web-guidance 做实现决策。** 按[上游安装说明](https://github.com/GoogleChrome/modern-web-guidance)运行 `npx modern-web-guidance@latest install`。涉及 CSS、动画或浏览器 API 时，按功能用英文查询并读取相关指南，核对目标设备支持和回退，然后在实际页面验证。

**owner 的个人交互偏好**：涉及选中态（胶囊/滑块）、卡片悬停光效、强调边框流光、原位展开、底部图标停靠栏这几类交互时，先读 [owner-motion-preferences](references/owner-motion-preferences.md)。它写明每套交互「该是什么感觉 + 验收什么」。

做按钮、卡片、选项卡、主题切换、拖动或原位展开时，参考 [Liquid Glass UI](https://liquidglass.onemorethink.dev/docs) 的交互手感。按[对应场景](https://github.com/webkubor/dev-skills/blob/main/skills/gemini-frontend-design/references/owner-baseline.md#5-liquid-glass-交互参考)选取反馈，保留项目原有风格。

**桌面工作台与操作台空间契约**：做桌面 App（Wails/Electron/Tauri）或桌面优先的操作台/运维看板时，必须先读 [桌面工作台空间布局与交互契约](https://github.com/webkubor/dev-skills/blob/main/skills/ui-design/references/desktop-workspace-layout.md)，落实首屏主区优先、次要大卡默认折叠、主从左右并排独立滚动、同页点选零跳顶与 Playwright 几何/滚动门禁。

它是 **owner 的偏好基线，不是全局标准**：项目自己的 DESIGN.md + tokens 永远优先；owner 明说了「苹果风从来不是标准」——任何设计流派（HIG / Material / 潮流风格）都只是**可选参考源**，不因为「某家这么做」就采用。偏好只在「项目没反对且该交互确实出现」时启用。

个人 UI 任务统一从这里进入。按[本地职责表](https://github.com/webkubor/dev-skills/blob/main/ui-craft/docs/ui-design.md)和[上游清单](https://github.com/webkubor/dev-skills/blob/main/ui-craft/README.md#整合的上游技能)选择专项工具；同一职责只调用一个 skill。

交付时分别检查[样式与阶段截图](https://github.com/webkubor/dev-skills/blob/main/ui-craft/docs/frontend-review-standard.md)和[工程交付项](https://github.com/webkubor/dev-skills/blob/main/ui-craft/docs/frontend-engineering-methods.md)，按仓库可见性选择开源质检。
