---
name: browser-verify
description: "浏览器取证或渲染诊断参考。需要定位白屏、驱动或截图异常时调用。"
version: 1.0.0
---

通用前端研发唯一入口：[ui-design](../ui-design/SKILL.md)。项目品牌、组件库、域名和发布规则从项目读取。


# 浏览器控制 / UI 可视化验证（browser-harness）

优先使用当前环境提供的浏览器能力；以下 fallback 示例使用 **`browser-harness`**（CDP 直控本机 Chrome）。它是命令行工具，Claude / Codex / Gemini 都能 shell 调用——不绑定某个 Agent 专属的浏览器 MCP，所以跨 Agent。

## 何时用

- **UI 改动的视觉验收（DoD）**：亲眼看渲染（明暗 / 移动宽度），不靠猜。**线上改动要看部署后的真实环境（test/prod），不是只看 localhost。**
- **排查「空白 / 没数据」**：区分是数据问题还是渲染问题（先看接口/日志，再看渲染）
- 确认交互、布局、配色的实际效果

## 调用形态（heredoc，python 内核）

代理配置影响本地连接时，按当前环境设置 `NO_PROXY`；以下仅为 browser-harness 可用时的示例：

```bash
NO_PROXY=127.0.0.1,localhost browser-harness <<'PY'
new_tab("http://localhost:5173/dashboard")   # 首次导航用 new_tab；别用 goto（会抢用户当前标签页）
wait_for_load()
import time; time.sleep(2)                    # SPA 数据异步，留一点渲染时间
p = capture_screenshot()                      # 截图落 /tmp/shot.png，再用 Read 工具看图下结论
print("SHOT:", p)
PY
```

- **读 DOM 文本/值**：`js("(()=>{ ...return 字符串... })()")`——比截图快，适合核对具体数值/文案
- **点击**：先截图读坐标 → `click_at_xy(x, y)` → 再截图验证（命中走 Chrome 合成层，穿透 iframe/shadow）
- **滚动到元素**：`js("document.querySelector('.sel')?.scrollIntoView({block:'center'})")`
- **输入**：`type_text("...")` / `press_key("Enter")`

## 度量值 vs 行为：两类验收不能互相替代

| 要验的 | 用什么 | 例子 |
|---|---|---|
| **渲染成什么样** | `getComputedStyle` / `getBoundingClientRect` 的实际值 | 高度是不是 32px、字重是不是 600、数字是不是等宽、面板有没有越出视口 |
| **行为对不对** | 真实事件（真实鼠标 / 键盘） | 指针划过间隙会不会误收起、Esc 之后焦点回到哪、Tab 移出后收没收起 |

两个反复踩的坑：

- **看 class 名不算验收**。class 写了 `font-semibold`，computed 可能是 500 —— 中间有全局规则覆盖
  （Tailwind v4 会把设计稿直出 CSS 里的 `:is(.font-semibold)` 扁平成顶层 `.font-semibold{...}`，
  泄漏成全站规则）。必须量 computed。
- **假事件不算行为验证**。用 `dispatchEvent(new MouseEvent('mouseenter'))` 模拟 React 的
  `onMouseEnter` **不生效**（React 合成事件不认不冒泡的 mouseenter），要真实 `page.mouse.move()`。
  同理，透明 hover 桥必须是**真实 DOM 元素** —— 伪元素参与不了命中测试，做了等于没做。

度量脚本见 [frontend-e2e measure-page.cjs](../frontend-e2e/scripts/measure-page.cjs)。

## 验证纪律

- 部署后在项目实际目标环境复测，记录构建版本；本地验证不替代线上。
- 登录、账号和权限策略从项目读取；没有可用会话时明确阻塞，不擅自注册或更换账号。
- 空白页面先看前端错误、请求和资源状态，区分后端不可用与渲染缺陷。
- 截图后实际打开检查，记录观察，不能裸报「渲染正常」。

工具调用以当前浏览器工具的帮助为准；上面的 browser-harness 示例仅为 fallback，不是强制环境。完整验收走 [frontend-e2e](../frontend-e2e/SKILL.md)，阶段与交付走 [ui-design](../ui-design/SKILL.md)。
