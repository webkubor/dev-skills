---
name: complexity
description: 思维透镜：本质复杂度 vs 偶发复杂度 — Fred Brooks 的复杂度二分法在 CS 工程中的落地规范
tags: [complexity, architecture, engineering, brooks, design]
---

# 思维透镜：本质复杂度 vs 偶发复杂度

## 先哲引言

> "不，不存在银弹——无论技术本身还是管理方法，都无法单独在一个数量级内提升软件生产率、可靠性与简洁性。"  
> — Fred Brooks《No Silver Bullet: Essence and Accidents of Software Engineering》(1986)

> "软件构造中包含本质复杂度（问题领域固有），和偶发复杂度（实现过程引入）。本质复杂度无法用任何工具消除，只能被管理。"  
> — Fred Brooks《No Silver Bullet》(1986)

## 核心定律

**Brooks 复杂度不变律：** 任何问题域都存在一个不可压缩的本质复杂度阈值。无论引入何种工具、范式或抽象层，系统总复杂度 ≥ 问题域本质复杂度。偶发复杂度是额外叠加的——每一个新抽象层在"消除"旧偶发复杂度的同时，引入自己的偶发复杂度（接口成本、心智负担、调试层数）。过度抽象的偶发复杂度可以远超原始问题复杂度。

**推论（重构终止判据）：** 当某段代码的复杂度来源是问题域固有逻辑（多种业务规则交叉、状态空间组合爆炸），而非实现方式笨拙时，重构不应继续。接受本质复杂度是工程美德，继续"优化"只会把本质复杂度伪装箱为偶发复杂度，使总复杂度上升。

## 在 CS 中的落地

### 重构终止四问

每次动手重构前，回答四个问题：

| 问题 | 答案含义 |
|------|----------|
| 1. 这个复杂度来自需求本身还是实现方式？ | 来自需求 → 停止重构 |
| 2. 能否用更少的行数解决同一个问题？ | 不能 → 停止重构 |
| 3. 新增的抽象层是否创造了新的理解成本？ | 是 → 评估是否值得 |
| 4. 抽象之后，修改一个需求需要改动几个文件？ | > 原方案文件数 → 过度抽象，回退 |

### 抽象许可制

- 新增接口 / 抽象层必须有 **至少两个实质不同的实现** 才允许，且实现差异必须在当前代码中可见（不是"以后会有"）。
- 如果一个抽象层只有一个实现 → 视为过度抽象，合并回调用方。
- CS 中对 `pkg/` 模块不做预设计抽象——模块诞生时是具体结构体，只有当第二个调用方出现时才提取接口。

### 复杂度度量：文件数 / 逻辑行数比

一段逻辑被拆分到 N 个文件、每个文件 < 60 行 → 高度可疑，应为偶发复杂度膨胀。在 CS 中，一个 `<name>/` 目录如果只有一个 `.go` 文件 + 一个 `interface.go`，且接口只有一个实现 → 违反此规则，应合并为单个文件。

## 反面案例

```go
// 三行逻辑被拆成 5 个文件的典型过度抽象

// ❌ 反面案例：为"解耦"引入三目录六文件结构
//
// pkg/processor/
//   interface.go     ← 定义 Processor interface，只有一个方法 Process(data []byte) ([]byte, error)
//   impl.go          ← 实现，15 行，调 strings.ToUpper
// pkg/pipeline/
//   pipeline.go      ← 定义 Pipeline struct，组合 Processor
//   config.go        ← PipelineConfig，只有 Timeout 一个字段
// pkg/factory/
//   factory.go       ← 根据 config 返回 Processor，用的是 default branch

// ✅ 正确做法：三行逻辑就在调用处
result := strings.ToUpper(string(input))
```

```go
// ❌ 为"以后可能切换实现"添加数据库接口层
//
// pkg/store/
//   store.go         ← interface Store { Get(key string) (string, error); Set(key, string) error }
//   postgres.go      ← PostgresStore 实现，唯一实现
//   mock.go          ← MockStore，仅在测试中用

// ✅ 正确做法：直接写具体类型。测试用 testing 包的标准方式（test helper 插入测试数据）
type Store struct {
    db *sql.DB
}
func (s *Store) Get(key string) (string, error) { ... }
```

## 设计自检

- [ ] 新增的抽象层是否有至少两个实质不同的实现，且差异在当前代码中可见？
- [ ] 去掉这个抽象层后，修改一个需求需要改动的文件数是否 ≤ 原方案？
- [ ] 这段代码的复杂度来源于需求本身还是实现方式？如果是需求——我是否在试图用抽象"解决"问题域固有复杂度？
- [ ] 这个目录下是否存在只有一个 `.go` 实现文件 + 一个 `interface.go` 的结构？
- [ ] 能否用更少的行数和文件数解决同一个问题？
