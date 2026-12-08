---
name: galls-law
description: 思维透镜：Gall 定律 — 复杂系统只能从简单系统演化而来，在 CS 工程中的落地规范
tags: [system-design, evolution, architecture, engineering, complexity]
---

# 思维透镜：Gall 定律

## 先哲引言

> "一个能工作的复杂系统，必然是从一个能工作的简单系统演化来的。一个从头设计的复杂系统永远不会工作，也无法通过修补让它工作。你必须从一个能工作的简单系统重新开始。"  
> — John Gall《Systemantics: How Systems Really Work and How They Fail》(1975)

> "复杂系统设计者倾向于在第 N 次失败后引入更大的复杂性来'覆盖所有情况'，这恰好是第 N+1 次失败的原因。"  
> — John Gall《Systemantics》(1975)

## 核心定律

**Gall 定律（不可证伪）：** 任何复杂系统若要成功运行，其起源必须追溯到一个成功运行的简化版本。直接构建复杂系统（即系统在第一次运行之前已经包含 N 个交互子系统）的运行失败概率趋近于 1，且失败后的修补只会增加系统复杂性，不会使系统从不工作变为工作。唯一的修复路径是：退回到最近一个能工作的简化版本，从那里重新演化。

**推论（迭代刚性）：** 每一次迭代交付的系统必须本身是"完整可运行"的。不能把"先搭框架、后填逻辑"作为策略——框架在没有逻辑驱动时是不可运行的，因此违反 Gall 定律。任何不可运行的中间状态都是死代码节点，不是演化步骤。

## 在 CS 中的落地

### 新功能启动三问

| 问题 | 不合格回答 | 合格回答 |
|------|-----------|----------|
| 1. 最小可运行版本是什么？ | "先定义接口/插件系统" | "hardcode 一条路径，main 里调通" |
| 2. 第一阶段能独立跑通吗？ | "要等第二阶段对接完才能跑" | "main.go 里 `go run .` 即可验证" |
| 3. 如果现在砍掉所有未实现的部分，系统还能跑吗？ | 不能 | 能 |

### 强制迭代路径

- **V1（最小可运行版本）**：一个函数 / 一个 `cmd/*.go` / 一个硬编码路径。能 `go run .` 跑通整个链路。
- **V2**：在 V1 能跑的基础上加参数化、加一个子命令。
- **V3**：在 V2 能跑的基础上加可插拔组件。
- **禁止跳过 V1 直接做 V3**。任何包含"插件系统""多级抽象层""策略工厂"但尚未跑通端到端链路的 PR 应被拒绝。

### CS 工程实践

- 新命令先在 `cmd/` 里写一个 `RunE` 全部硬编码完成端到端链路，测试通过后再提取到 `pkg/`。
- 禁止在没有一个能跑的实现之前编写 `interface` 或 `Factory` 抽象。接口从实现中提取（extract），不是先于实现设计（design）。
- 任何超过 3 天的 feature branch 必须每天合并一次能跑的主干版本——长时间游离在可运行系统之外的代码违反 Gall 定律。

## 反面案例

```go
// ❌ 一次设计完美架构：插件系统先于功能实现
//
// 需求：支持从 3 个数据源（本地文件、HTTP、S3）读取配置
// 错误做法：还没跑通任何一个数据源，先设计插件接口

// pkg/config/
//   loader.go        ← interface ConfigLoader { Load(path string) (Config, error) }
//   local.go         ← LocalLoader（未实现，TODO）
//   http.go          ← HTTPLoader（未实现，TODO）
//   s3.go            ← S3Loader（未实现，TODO）
//   registry.go      ← LoaderRegistry，工厂模式注册 loader
//   resolver.go      ← 根据 URL scheme 路由到对应 loader
//   config.go        ← Config struct，字段还不确定

// cmd/root.go ← 连一个 loader 都调不通，因为没一个实现了
```

```go
// ✅ 正确做法：先跑通一个，再演化

// 第 1 天：硬编码本地文件路径，跑通读取
func loadConfig() Config {
    data, _ := os.ReadFile("/etc/app/config.json")
    // parse...
    return cfg
}

// 第 2 天：把路径参数化
func loadConfig(path string) Config { ... }

// 第 3-4 天：加 HTTP 支持——此时已经有了能跑的本地加载器
func loadConfig(path string) Config {
    if strings.HasPrefix(path, "http") { ... }
    return loadFromFile(path)
}

// 第 5 天：现在才是提取接口的正确时机——有两个实质性实现
type ConfigLoader interface { Load(path string) (Config, error) }
```

## 设计自检

- [ ] 当前版本能否独立运行，不依赖"还没实现"的部分？
- [ ] 如果现在砍掉所有标记为 TODO / 未实现 / "以后补"的代码，系统还能跑吗？
- [ ] 这次提交是否包含一个抽象接口/插件系统，但其所有实现都尚未跑通端到端？
- [ ] 最近的 feature branch 是否超过 3 天没有合并回能跑的主干？
- [ ] 这个系统的最小可运行版本是否可以在 1 天内完成并验证？
