---
name: conways-law
description: 思维透镜：Conway 定律 — Melvin Conway "系统结构是组织沟通结构的副本"在 CS 多 Agent 协作中的落地规范
tags: [conway, architecture, organization, agent, boundaries, philosophy]
---

# 思维透镜：Conway 定律

## 先哲引言

> "任何组织设计出来的系统，其结构都是该组织沟通结构的副本。"
> — Melvin Conway《How Do Committees Invent?》(1968)

> "Conway 定律不是一条你可以选择是否遵守的建议——它是一条你已经在遵守的定律。你的系统的模块边界已经反映了你团队的沟通边界，无论你是否意识到。"
> — Melvin Conway (1968)，转述

## 核心定律

**Conway 组织-结构同构律：** 系统的模块边界必然反映设计该系统的组织的沟通边界。这不是一个是否应该遵守的工程建议——它是一个已经发生的客观事实。不可证伪：无论你多努力地规划"理想架构"，最终的模块耦合模式将由团队之间的实际沟通路径决定——而不是文档里的架构图。

**推论（Agent 边界收敛律）：** 当多个 Agent 共同维护同一段代码时，该代码的模块边界会自发地向 Agent 沟通边界收敛。如果两个 Agent 的沟通成本高于代码合并成本，merge conflict 就是系统告诉你"边界划错了"的方式。正确的做法不是改善沟通——是重新划边界。

**推论（不可证伪性的工程含义）：** 你无法通过"让大家更守规矩"来对抗 Conway 定律。唯一有效的行动是让组织沟通结构去匹配你想要的系统结构——或者反过来，接受系统结构就是组织沟通结构的真实投影。

## 在 CS 中的落地

### Agent 职责 = 代码边界

CS 系统由多个 Agent 协作构建。每个 Agent 的代码归属边界必须与其职责边界严格对齐：

| Agent | 职责域 | 代码归属 |
|-------|--------|----------|
| 小楠 | 系统编排、命令入口、任务调度 | `cmd/` + `pkg/orchestrator/` |
| 南烛 | CS 分发通道、消息通知 | `pkg/distribution/notify/` |

**铁律：不跨 Agent 边界写代码。** 如果你需要修改另一个 Agent 的代码域，走 `cs msg` 通知对方，而不是直接改。

### 模块划分自检：Conway 三问

每当你新建一个 `pkg/` 子目录或重构模块边界时，回答三个问题：

| 问题 | 判断标准 |
|------|----------|
| 1. 这个模块的维护者是谁？ | 必须是一个明确的 Agent，不能是"大家" |
| 2. 这个模块与外部的沟通接口是否恰好对应维护者与其他 Agent 的沟通路径？ | 接口数 ≈ 沟通路径数 |
| 3. 如果换一个人（Agent）来维护这个模块，是否需要在组织层面做沟通调整？ | 是 → 边界合理；否 → 边界可能是虚假的 |

### 反模式识别：多 Agent 共享文件

如果一个文件被多个 Agent 同时频繁修改，这是 Conway 定律在报警——该文件跨了两个职责域，应该拆分。

```go
// ❌ cmd/agent_task.go — 小楠和南烛都在改
// 小楠加了一条 Task 生命周期命令
// 南烛加了一条 CS 通知推送命令
// → merge conflict 是必然的
```

**正确做法：** 各自在自己的代码域内加命令，通过 `pkg/` 接口通信。

```
// ✅ 正确的边界划分
cmd/agent_task.go       ← 小楠：任务管理命令（编排层）
cmd/task_phase.go 等    ← 同域的其它任务子命令
pkg/distribution/notify/  ← 南烛：CS 推送具体实现（notify.go）
```

### 沟通边界 = 接口边界

- 小楠需要通知能力 → 调用 `pkg/distribution/notify` 暴露的公共接口
- 南烛需要调度信息 → 调用 `pkg/infra` 暴露的公共接口
- 双方都不直接操作对方模块的内部实现

## 反面案例

### ❌ 反面案例：多 Agent 共维护同一个 cmd/ 文件导致的 merge conflict 地狱

```go
// cmd/agent_task.go — 两个 Agent 同时修改，每周至少一次 merge conflict
//
// 小楠的改动（周三）：
// + func runTaskPause(cmd *cobra.Command, args []string) error { ... }
// + func runTaskResume(cmd *cobra.Command, args []string) error { ... }
//
// 南烛的改动（周四）：
// + func runCSTaskPush(cmd *cobra.Command, args []string) error {
// +     tasks, _ := lifecycle.ListActiveTasks(...)
// +     return notify.PushTaskList(tasks)
// + }
//
// → git merge: CONFLICT (content): Merge conflict in cmd/agent_task.go
// → 每次合并都花 15 分钟手动解决
// → 根本原因：cmd/agent_task.go 跨了两个 Agent 的职责边界
```

**✅ 正确做法：** 各自在自己的文件域内工作。

```go
// cmd/agent_task.go — 小楠的域：任务生命周期管理
func runTaskPause(cmd *cobra.Command, args []string) error { ... }
func runTaskResume(cmd *cobra.Command, args []string) error { ... }

// cmd/notify.go — 小楠的域：通知命令入口（编排）
func runCSPush(cmd *cobra.Command, args []string) error {
    tasks, _ := lifecycle.ListActiveTasks(store)
    return notify.PushTaskList(tasks)  // ← 调用南烛的接口，不改南烛的代码
}

// pkg/distribution/notify/notify.go — 南烛的域：推送实现
func PushTaskList(tasks []Task) error { ... }
```

### ❌ 反面案例：一个模块没有明确的 Owner

```go
// pkg/utils/misc.go — 所有者："大家"（反面示意：本仓库当前没有 pkg/utils，
//                        真实反例是 cmd/notify.go 与 cmd/agent_task.go 混在一起）
// → 小楠往里加了一个 ParseDate 函数
// → 南烛往里加了一个 TruncateString 函数
// → 第三个人往里加了一个 RetryWithBackoff
// → 这个文件属于谁？没人知道。该不该改它的行为？没人能决定。
// → 最终变成垃圾桶模块，谁都不敢删
```

**✅ 正确做法：** 每个文件/模块都有且只有一个 Agent Owner。如果是共用工具，明确归属并走接口。

## 设计自检

- [ ] 这个模块/文件的 Agent Owner 是谁？是具体的人（小楠/南烛），还是模糊的"大家"？
- [ ] 这个模块是否被多个 Agent 同时频繁修改？→ 是则拆分。
- [ ] 新增代码是否跨了另一个 Agent 的职责边界？→ 是则通知对方，不直接改。
- [ ] 两个模块之间的接口是否恰好反映了两个 Agent 之间的沟通路径？
- [ ] 如果换一个 Agent 来维护这个模块，需要做组织层面的重新划分吗？→ 不需要说明边界是虚假的。
- [ ] 有没有任何 `cmd/` 文件同时被多人修改超过每周一次？→ Conway 定律在报警。
