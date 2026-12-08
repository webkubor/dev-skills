---
name: worse-is-better
description: 思维透镜：Worse is Better — Richard Gabriel 的简易性优先原则在 CS 工程中的落地规范
tags: [simplicity, design, tradeoff, engineering, unix-philosophy]
---

# 思维透镜：Worse is Better

## 先哲引言

> "Worse-is-Better 的哲学：简单性优先于正确性；一致性优先于完整性；覆盖 80% 场景的简单方案优于覆盖 100% 场景的复杂方案。"  
> — Richard P. Gabriel《The Rise of Worse is Better》(1990)

> "Unix 和 C 赢了 Lisp Machine 不是因为更好——恰恰是因为更差（更简单）。简单的接口即使不完全正确，也比复杂但正确的接口更容易实现、更容易移植、更容易传播。"  
> — Richard P. Gabriel《The Rise of Worse is Better》(1990)

> "正确的程序是那种能够在大多数时间里正常工作，即使在不可预测的条件下也能表现得合理，并且在遇到无法处理的问题时优雅失败。"  
> — Richard P. Gabriel《Worse is Better》设计原则

## 核心定律

**Gabriel 简易性优势律（不可证伪）：** 给定两个方案 A 和 B，其中 A 更简单但覆盖 80% 场景，B 更完整但实现复杂度 ≈ A 的 3 倍——在市场选择（用户采用、团队维护、跨平台移植）下，A 将以压倒性概率胜出。这是因为：简单的方案传播快（采用成本低），传播快产生更多使用，更多使用产生更多改进反馈，改进反馈最终让 A 达到 B 被设计时要达到的正确性——但 A 全程保持更简单。

**推论（完美是好的敌人）：** 为覆盖定义不清的"未来边缘情况"而增加的复杂度，其维护成本 > 那些边缘情况实际出现时手工处理的成本。因此，针对边缘情况的预设计是负 ROI 决策。

## 在 CS 中的落地

### 80% 覆盖律

- **新功能默认只覆盖 80% 使用场景**。不写"通用"版本——写"够用"版本。
- 判断标准：如果这个功能被 100 个人使用，其中 80 个人不需要任何额外配置就能完成任务 → 合格。剩余 20 个人可以用组合现有功能或手动步骤达成目标 → 合格。
- 只有当某个边缘场景被 ≥3 个独立用户报告为阻塞问题时，才为该场景增加代码路径。

### CS 工程实践

- **配置项最小化**：一个 flag/参数在 ≥2 个用户要求之前不添加。默认值覆盖 80% 场景。
- **错误处理分级**：80% 场景使用 `if err != nil { return err }`；不为罕见错误设计恢复策略、重试队列、降级链路。
- **命令设计**：一个 `cs <verb>` 只做最直白的事，不设 `--mode`、`--strategy`、`--fallback` 等多态参数，除非多态被 ≥2 种实质不同的使用场景证明必须。
- **数据格式**：优先选择 JSON（简单、人类可读、够用），不选 Protocol Buffers/MessagePack（虽然更正确/更快/更小），除非性能瓶颈被实际测量到。

### 简易传递律

在设计对外接口（API、CLI 命令、pkg 导出函数）时，优先级排序：

```
1. 简单性  — 调用方能否用一行代码 / 一个命令完成任务？
2. 正确性  — 在覆盖场景内是否行为正确？
3. 一致性  — 是否与 CS 其他命令/函数风格一致？
4. 完整性  — 是否覆盖所有可想到的场景？（最低优先级）
```

完整性是最后一个被考虑的维度——不完整但简单 > 完整但复杂。

## 反面案例

```go
// ❌ 为可能永远不会出现的边缘情况设计复杂 fallback 链路

// 需求：读取配置文件
// 过度设计：
type ConfigLoader struct {
    primary   Loader   // 本地文件
    secondary Loader   // 环境变量注入
    tertiary  Loader   // 远程配置中心
    fallback  Loader   // 硬编码默认值
    timeout   time.Duration
    retries   int
}

func (c *ConfigLoader) Load() (*Config, error) {
    // 四层 fallback 链：
    // primary → secondary → tertiary → fallback
    // 每层有独立的超时和重试策略
    // 150 行代码处理一个简单的配置读取需求
}

// ✅ 正确做法：80% 场景从文件读，不行就报错
func LoadConfig(path string) (*Config, error) {
    data, err := os.ReadFile(path)
    if err != nil {
        return nil, fmt.Errorf("config: %w", err)
    }
    return parseConfig(data)
}
// 仅 30 行。边缘情况由用户自己处理（设置正确的路径）
```

```go
// ❌ 为一个参数设计了 --mode raw|json|yaml|table|html
//    实际情况：99% 的用户只用 table，0.5% 用 json

// ❌ 为文件操作设计了 --strategy atomic|direct|copy-on-write
//    实际情况：所有人用 atomic，其余策略无人验证、充满 bug

// ✅ 正确做法：只提供默认模式，用最简实现。
//    当有人真的需要第二个模式时再加（此时需求清晰，实现也有动力）
```

## 设计自检

- [ ] 这个方案是否覆盖了 80% 的目标场景，用 ≤30% 的"完整方案"代码量？
- [ ] 是否存在为一个尚未被 ≥3 人报告的场景设计的代码路径？
- [ ] 这个配置项/flag/参数是否只有我和我猜想的"未来用户"需要？
- [ ] 如果删掉 fallback/重试/降级逻辑，核心功能是否仍然正常工作？
- [ ] 这个接口能否用一行代码调用成功？如果不行，是否可以在不损失核心功能的前提下简化到一行？
