---
name: thinking-models
description: 十个思维透镜，做决策和拆问题时按场景挑一个用：简单优先、只优化瓶颈、组织决定架构、从简单系统演化、宽进严出、复杂度最小化、减法优先、为失败设计、二阶效应、执行时序。触发词：思维透镜、思维框架、决策前想清楚、worse is better、Amdahl、Conway、Gall、Postel、二阶效应、减法、happens-before、该不该做、怎么拆。
version: 1.0.1
license: MIT
author: webkubor
category: thinking
---

# 思维透镜

一个决策只挑最相关的一两个透镜，读对应 reference 的「核心定律」和「自检清单」，不要全读。

| 透镜 | 一句话 | 什么时候用 |
|---|---|---|
| [worse-is-better](references/worse-is-better.md) | 覆盖 80% 的简单方案，胜过 100% 的复杂方案 | 简易实现和完备实现二选一 |
| [amdahls-law](references/amdahls-law.md) | 只优化瓶颈，非瓶颈的局部优化整体收益趋零 | 估并行、多 Agent、性能改造的收益上限 |
| [conways-law](references/conways-law.md) | 系统架构映射组织沟通结构 | 定团队或 Agent 边界、模块切分 |
| [galls-law](references/galls-law.md) | 能用的复杂系统都从能用的简单系统长出来 | 新建系统或大改之前 |
| [robustness](references/robustness.md) | 对外宽容接收，对内严格产出 | 定接口边界和解析容错 |
| [complexity](references/complexity.md) | 本质复杂度和偶发复杂度分开，为想象的边缘预设计是负收益 | 拆需求、评估改动该不该做 |
| [subtraction](references/subtraction.md) | 减法优先；定律与判据见 deadcode-reaper-skill，价值由 owner 判定 | 加代码、加配置、加功能之前 |
| [failure](references/failure.md) | 显式报错、快速失败、可追溯 | 写错误处理、降级和恢复 |
| [second-order](references/second-order.md) | 每个决策有三类后果：想要的、没想到的、不想但跑不掉的 | 决策前追问「然后会发生什么」 |
| [happens-before](references/happens-before.md) | 没有共享时钟，只有因果顺序 | 排查竞态、幂等、重复执行 |

reference 里的「在 CS 中的落地」和反面案例来自 owner 自己的 CortexOS 系统，用作示例。换到别的项目，保留定律和自检清单，案例换成项目自己的。

## 在 CortexOS 里

`cs think` 列出透镜，`cs think <名>` 展开全文，`cs think --for "<决策>"` 按场景走决策树。CortexOS 只保留它自己专属的透镜（brain-over-hands、gate、convergence、ssot、separation），通用透镜以本目录为真源。
