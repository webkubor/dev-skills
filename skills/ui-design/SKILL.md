---
name: ui-design
description: 项目 UI 设计入口。以项目 LOGO 确定品牌主色，建立统一的颜色 tokens，再用 gemini-frontend-design 设计整套页面与交互。
---

# 项目 UI 设计

1. **先看 LOGO。** 找到项目实际使用的标志和对应品牌规范。已有正式主色就沿用；标志为单色或有多个颜色时，先查品牌定义。新项目先完成标志和主色选择，再设计界面。
2. **把主题色落到项目 tokens。** 从品牌主色建立色阶，为背景、文字、主操作、选中和焦点分配用途，补齐中性色与成功、警告、错误色。检查实际前景与背景组合的对比度，复用已有 token 名称。
3. **整套设计一起定。** 加载已安装的 `gemini-frontend-design`，以用户参考和前两步确定的品牌为输入。缺少本地技能时读取[上游 SKILL.md](https://raw.githubusercontent.com/google-gemini/demolab/main/skills/gemini-frontend-design/SKILL.md)。先定所有页面共用的字体层级、间距、材质、控件状态和动效，再用真实内容贯通一条跨页路径。在桌面和手机上点过这条路径，确认整套方向后推广到其余页面。

按需使用本仓的对稿、浏览器验收和对比度工具。
