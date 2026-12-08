---
name: robustness
description: 思维透镜：健壮性原则 — Jon Postel 的 "保守发送/宽容接收" 在 CS 工程中的落地规范
tags: [robustness, api-design, error-handling, networking, engineering]
---

# 思维透镜：健壮性原则（Postel 定律）

## 先哲引言

> "TCP 实现应遵循健壮性的一般原则：对你发送的要保守，对你接收的要宽容。"  
> — Jon Postel《Transmission Control Protocol》(RFC 793, 1981)

> "互联网之所以能工作，不是因为每个实现都完美遵守规范，而是因为实现者遵循了 Postel 原则——在产出端严格约束自己，在消费端宽容对待他人。"  
> — 互联网工程实践总结

## 核心定律

**Postel 健壮性定律（不可证伪）：** 在由异构节点组成的分布式系统中，系统的整体可靠性不由最健壮的节点决定，也不由最脆弱的节点决定——而是由节点之间的"容错带宽"决定。当节点 A 宽容接收节点 B 的不完美输出时，系统生存。当节点 A 因 B 的微小偏离而拒绝服务（panic / crash / 断开连接）时，系统级联崩溃。

**推论（输出端保守律）：** 任何模块的输出必须是其下游模块能够无歧义解析的最小确定性格式。——这要求发送方做更多工作（类型校验、字段补齐、格式锁定），来减少接收方的心智负担和处理分支。

**推论（输入端宽容律）：** 任何模块的输入解析器必须容忍输入格式在以下维度上的偏差：多余字段、字段顺序变化、大小写差异、类型可兼容转换。只有在解析失败必须产生语义歧义时，才应拒绝输入。

## 在 CS 中的落地

### 输出端铁律（保守发送）

- **所有 CLI 输出到 stdout 的 JSON 必须有严格的 schema**，不允许"有时候有 `error` 字段，有时候没有"。
- **所有 `pkg/` 导出的公开函数返回值类型不允许裸 `interface{}`**——必须是具体类型或具名 interface。
- **API 响应中的字段，null 和 absent 必须语义明确**：absent = 未设置 / 不适用，null = 显式设空。不允许一个字段"有时候存在有时候不存在且语义相同"。
- **禁止向 stdout/stderr 输出未格式化的内部错误信息**（如 `panic: runtime error` stacktrace 直接漏给用户）。所有错误必须被捕获、包装为结构化输出再发。

### 输入端铁律（宽容接收）

- **JSON 解析必须容错**：多余字段 → 忽略（不报错）；缺少非必填字段 → 补默认值（不报错）；字段类型 `"123"` vs `123` → 尝试兼容（`json.Number` 或宽松解析）。
- **上游数据源换字段名/schema，CS 不 panic**：外部 API / 文件 / 用户输入变化时，打 warning 日志 + 降级工作（用旧逻辑 / 默认值），而不是退出。
- **文件路径必须做归一化处理**：`~` → `$HOME`、`./` → 绝对路径、`..` → 解析后的绝对路径、`file://` prefix → 去前缀。不因路径格式不严谨而报"文件不存在"。
- **接收字符串枚举值时做 case-insensitive 匹配 + trim 空格**。不因 `"JSON"` vs `"json"` vs `" json "` 而拒绝。

### 容错但不静默

- 宽容接收 ≠ 静默吞错。所有容错行为必须产生一条结构化日志（`log.Warn`），包含：容错了什么、原始输入、替换后的值。
- 降级行为必须有可观测性：外部接口调用方必须能知道当前工作在降级模式。
- 当同一个来源触发 ≥3 次容错时，降级模式转为硬错误——防止上游劣化而下游无知。

## 反面案例

```go
// ❌ 上游换了一个字段格式，下游直接 panic

// 外部 API 返回的 JSON：
//   {"user_id": 123, "name": "Alice"}
// 某天 API 升级后返回：
//   {"user_id": "123", "name": "Alice"}  ← user_id 从 int 变成了 string

// CS 的解析代码：
type User struct {
    UserID int    `json:"user_id"`
    Name   string `json:"name"`
}
var user User
if err := json.Unmarshal(body, &user); err != nil {
    panic(err)  // ❌ 直接崩溃！上游改了个类型，下游全线挂了
}
```

```go
// ✅ 正确做法：宽容接收 + 可观测降级

type User struct {
    UserID json.Number `json:"user_id"` // 接受 string 和 number
    Name   string      `json:"name"`
}

var user User
if err := json.Unmarshal(body, &user); err != nil {
    log.Warn("cs: user json unmarshal degraded", "error", err, "raw", string(body))
    // 尝试部分解析，提取能用的字段
    // 无法恢复的才返回 error，但绝对不 panic
    return nil, fmt.Errorf("parse user: %w", err)
}

// 使用 json.Number 兼容 string 和 number
id, _ := user.UserID.Int64() // 即使原始是字符串 "123" 也能正常转换
```

```go
// ❌ 输出脏数据：错误信息直接打印 stacktrace
fmt.Fprintf(os.Stderr, "panic: %v\n%s", r, debug.Stack())
// 用户看到的是 Go 运行时 stacktrace，无法理解也无法处理

// ✅ 输出保守：结构化错误
type ErrorOutput struct {
    Error   string `json:"error"`
    Code    string `json:"code"`
    Hint    string `json:"hint,omitempty"`
}
```

## 设计自检

- [ ] 所有 `pkg/` 导出函数的参数和返回值是否都是具体类型（非 `interface{}`）？
- [ ] JSON 反序列化是否使用了 `json.Number` 或兼容解析，容忍数字/字符串类型互转？
- [ ] 外部输入解析器是否对多余字段、字段顺序、大小写差异做了容错处理？
- [ ] 是否存在直接向 stderr/stdout 输出未包装 error/panic 的代码路径？
- [ ] 所有容错行为是否都有对应的 `log.Warn` 输出，且超过阈值会转为硬错误？
- [ ] 对外输出的 JSON schema 是否稳定——不会"同一个字段有时出现有时消失"？
