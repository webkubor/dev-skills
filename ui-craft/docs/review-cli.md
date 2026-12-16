# 可执行的视觉评审报告

`review` 只在声明范围内的首屏复核、七个评审维度和证据检查全部通过，且没有未解决的
critical/major 问题时返回 `PASS`。评审者要实际打开截图并操作页面。命令不启动浏览器、
不解析图片、不验证署名真伪，也不生成美感分数。

```bash
ui-craft review --init ui-review.json
# 先开浏览器截图并实际检查，再填写报告
ui-craft review ui-review.json
ui-craft review ui-review.json --json
```

初始化返回 0；评估返回 0=PASS、1=HOLD、2=输入错误。初始化不覆盖现有文件。
模板故意不填产品契约、目标版本、截图和判断，生成后评估必然 HOLD。

在 ui-craft 目录运行 `node src/cli.js review example/ripple-review.json` 可复核 [Ripple 的完整记录](../example/ripple-review.json)。仓库测试另校验该示例 HTML 的 SHA-256 和截图文件，示例改动后要重新截图验收。

## 逐张验收首屏

在 `scope.pageTypes` 里按用户打开页面的目的标明每条路由的类型。展示首页和落地页用
`showcase`，文档与连续阅读用 `reading`，查询、编辑等业务操作用 `task`。
写在根路径的工作台也按实际任务分类。把分类理由写进 `scope.rationale`。

每条路由、每个主题、每个宽度都要打开目标版本的首屏原图，检查未滚动时看到的内容，
实测主要操作。在对应的 `reviewed` 截图记录上署名 `reviewer`，填写 `firstView`。
初始状态默认叫 `default`，使用其他名称时将 `scope.entryState` 设为 `scope.states` 中的初始状态。
其他状态和旧版本的截图不能代替首屏。旧版 `schemaVersion: 1` 报告仍可读取，缺分类或复核记录会返回 `HOLD`。

下面示例只展示新增的字段，原有字段仍须填写。示例中的首页会被拦下。

```json
{
  "scope": {
    "pageTypes": { "/": "showcase", "/docs": "reading", "/app": "task" },
    "entryState": "default"
  },
  "evidence": [{
    "route": "/",
    "state": "default",
    "firstView": {
      "layout": "purposeful",
      "hierarchy": "clear",
      "interaction": "usable",
      "content": "text-heavy",
      "basis": "390px 下标题和试听按钮清晰，点击可以播放。下方三段介绍占满余下首屏，滚动后才看到第一首作品。"
    }
  }]
}
```

| 字段 | 通过条件 | 拦截条件 |
|---|---|---|
| `layout` | `purposeful` 构图围绕实际内容与任务 | `template` 沿用传统拼装套路，换掉品牌和文案仍能套给任何产品 |
| `hierarchy` | `clear` 看得出首读对象与主次 | `confused` 关键对象被淹没，多个区域争夺注意力 |
| `interaction` | `usable` 实测能完成主要操作 | `blocked` 关键操作被遮挡或任务无法继续 |
| `content` | `focused` 首屏有明确主体，简洁原创的文字排版也可以成立 | `text-heavy` 文字占主导时直接拦截展示首页和落地页。阅读与业务页按阅读或操作任务验收 |
| `basis` | 写出这张图里最先看到的对象、具体布局和操作结果 | 缺少依据或只填空白 |

任一项缺失或被拦截，整份报告都返回 `HOLD`。同一张图的其他维度、其他首屏记录都无法抵消。
文字是否占主导由评审者看实际画面判断，堆一张装饰图不会让满屏文案过关。

## 报告字段

- `contract`：product、user、job、primaryAction、firstRead、density、signature、constraints。
  写具体选择及理由。例如目录的第一识别物是工具名称，密度优先支持横向比较，
  品牌识别来自命令语言、排版和真实工具数据。
- `scope`：`revision` 是目标构建/提交标识；routes、themes、widths、states 的笛卡尔积
  是必须覆盖的范围。rationale 解释为何选择这些状态；单主题产品可只声明一个主题，
  但不能用缩小范围掩盖已改动的组件。
- `evidence`：每张截图有唯一 id，route/theme/state/width/height、revision、screenshot 路径或 URL、
  capturedAt、reviewer、observation、status（pending/reviewed）、页面级 scrollWidth。
  只有目标 revision 且标为 reviewed 的证据计入覆盖矩阵；旧版本记录仅可用于前后比较。
  reviewer 是评审署名，不是独立性认证。路径不等于图像已经被检查，也不验证文件存在。
- `assessments`：七个维度分别填写 status（pass/hold/unreviewed）、evidenceIds、observation、rationale：
  product-fit、hierarchy、typography、spacing-layout、color-tokens、components-states、distinctiveness。
  指向旧版本、pending 或不存在的证据，不算有效评审。
- `findings`：唯一 id、ruleId、severity（critical/major/minor）、status（open/resolved）、evidenceIds，
  以及 observation→impact→hypothesis→change→verify。每个问题给可执行修改和复测条件。
  minor 可以保持 open 并作为后续改进；critical/major open 会 HOLD。
- `iterations`：id、findingId、before/after 证据 id、change、outcome、guardObservation、guardsPassed、
  result（improved/regressed/inconclusive）。解决问题需要同 route/theme/state/width/height、
  不同 revision 的前后 reviewed 证据，明确改善且保护条件通过。主题不同的截图不能互充前后对照。

## 真实试跑：不溢出仍然可能难读

2026-10-26 浏览器查看 SuperCLI 首页：390×844 浅色默认态，页面 `scrollWidth=390`，
没有页面横向溢出。但 Wrangler 的安装命令末尾 `g` 单独换行。
1280×800 下同一命令完整显示。两张都是实际打开检查的截图，不能只靠计量宣称“全绿”。

一条有效 finding 应类似：

```json
{
  "id": "F-command-wrap",
  "ruleId": "typography.command-legibility",
  "severity": "major",
  "status": "open",
  "evidenceIds": ["mobile-light-default"],
  "observation": "Wrangler 安装命令末尾 g 在 390px 独占一行。",
  "impact": "命令作为可复制的工作对象，阅读被拆断；零页面溢出没有保证内容可读。",
  "hypothesis": "复制按钮固定宽度挤占命令轨道，逐词 span 与终端换行规则共同导致碎裂。",
  "change": "窄屏命令与复制按钮分行；保持命令 token 完整，必要时给命令区局部横向滚动。",
  "verify": "390px 明暗主题检查短/长命令、长名称、焦点与复制；1280px 布局保持可读。"
}
```

该问题仍是 HOLD：本轮改的是评审工具，没有改 SuperCLI 的组件。
不填造假的 after 截图把结论冲绿。实际截图保存在当次会话工作产物中，
没有把带本机路径的截图当作仓库永久测试资源。

## 每轮怎么提高

从 [评审标准](frontend-review-standard.md) 选一个最影响任务的具体问题，
限制这一轮的改动预算，记录修改假设及保护条件，取得同条件的新版证据。
效果不确定就保持 inconclusive，出现退步就回滚；没有明确问题时停止修改。
可复用规则进入 [规则演进流程](rule-evolution.md)，至少带正例、反例、适用域和失败案例。
首批 [机器可读规则库](visual-rules.json) 包含命令可读性、语义 token 溯源、首读对象与任务匹配三条，
分别处于 trial/proposed；它们是有反例与升级条件的待验证规则，不是自动评分权重。

## 参考边界

[DTCG Format 2025.10](https://www.designtokens.org/TR/2025.10/format/)
定义命名值、类型、描述、别名与跨工具交换；它是 Community Group Report，不是审美标准。
本工具的 token 审查原则参考这些概念，不声称已实现完整 DTCG 格式解析器。
“语义 token 正确”与“页面有设计感”仍需分别验证。
