# 桌面工作台空间布局与交互契约

> 适用范围：桌面 App（Wails / Electron / Tauri）与桌面优先的管理后台、运维看板、操作台。阅读型站点与营销落地页不套用本契约的密度和分栏约束。
> 沉淀来源：2026-12-15 在 `CortexOS Harness` 桌面端作为实验田，针对「高频页藏进二级抽屉、顶部大卡片不可收起挤出首屏、点选列表跳顶、主从详情上下错位」完成全站重构与 Playwright 机检验证后回灌到公共基座。

## 四条硬契约（必须可机检）

1. **首屏主区优先，次要卡片必可折叠**
   - 1440×900 桌面视口下，核心工作区（主列表 / 对话流 / 明细表）顶部必须落在首屏上方（建议 `y ≤ 320px`）。
   - KPI 卡片群、趋势图、规则说明等次要信息，一律收敛进单行可折叠摘要条（收起态高度 ≤ 44px，展示关键数字胶囊，**默认收起**并将展开意图持久化到 `localStorage`）。禁止在主列表上方堆叠不可收起的大卡片群。
2. **同页交互零跳顶**
   - SPA 路由的 `scrollBehavior` 对同路径 query 变更（`to.path === from.path`）必须返回 `false`；仅跨页导航返回 `{ top: 0 }`，前进/后退恢复 `savedPosition`。
   - 任何同页点选条目、切换筛选、切换 Tab 前后，外层页面 `|scrollY_after - scrollY_before| ≤ 5px`。需要把详情复位到顶部时，只滚动右侧详情自身的局部容器。
3. **主从分栏同屏并排，独立滚动**
   - 凡是「点左看右」的列表 + 详情页，桌面宽屏必须采用固定视口高度的左右双栏（左侧 32%–40%，右侧 60%–68%）或右栏粘滞对齐（`position: sticky; top: ≥ topbar高度 + 12px`），两边各自 `overflow-y: auto; overscroll-behavior: contain`。
   - 禁止把详情放在长列表下方，也禁止用 `position: fixed` 浮层抽屉遮挡正在扫读的列表。
   - 列表非空且无深链指定时默认自动选中首条，避免右侧空白占位；支持 `↑ / ↓` 键盘快速切换（输入框聚焦时自动让出）。
   - 详情区多组写操作表单（如认领 / 答复 / 结案 / 重开）收敛为单选项卡聚焦展示，不纵向堆叠多个空表单挤走正文与时间线。
4. **导航层级按动作频次与告警优先级，不按工程分类**
   - 每天高频闭环或带未处理告警红点的业务入口（如用户反馈、任务待办、核心对话）必须直达一级主导航并外露语义计数；低频运维与配置页才收进二级抽屉。

## 推荐的最小共享原语

避免每个页面手搓一套折叠和分栏样式，桌面项目应提供三件套共享组件：

- `CollapsibleSummary`：基于原生 `<details>` 的单行摘要条（收起 ≤ 44px、支持 `storageKey` 持久化与语义 badge，兼顾键盘可访问性与 SSR）。
- `DesktopSplitPane`：视口受限双栏容器，窄屏（≤ 960–1040px）自动降级为单列堆叠。
- `CompactPageBar`：单行页头（≤ 48px），把冗长说明移出首屏或收进辅助提示。

## 自动化门禁（Playwright 必查 4 项）

验收桌面端改动时，除单元测试与截屏目检外，必须跑真实浏览器的几何与滚动契约断言：

```js
// 1. 首屏主工作区顶部落点
const listBox = await page.locator('.list-pane').boundingBox()
assert.ok(listBox.y <= 320, `主工作区被挤出首屏: y=${listBox.y}`)

// 2. 主从左右并排不遮挡
const detailBox = await page.locator('.detail-pane').boundingBox()
assert.ok(detailBox.x > listBox.x + listBox.width - 2, '详情区必须在列表右侧并排')

// 3. 向下滚动后点选条目零跳顶
const before = await page.evaluate(() => window.scrollY)
await page.locator('.list-row').nth(3).click()
const after = await page.evaluate(() => window.scrollY)
assert.ok(Math.abs(after - before) <= 5, `同页点选发生跳顶: ${before} -> ${after}`)

// 4. 次要摘要默认收起且无横向溢出
assert.equal(await page.locator('details.collapsible-summary[open]').count(), 0)
assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true)
```
