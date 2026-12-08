---
name: failure
description: 思维透镜：拥抱失败 — 防御性编程与错误处理在 CS Go 工程中的落地规范
tags: [error-handling, defensive-programming, reliability, go, engineering]
---

# 思维透镜：拥抱失败

## 先哲引言

> "失败不是异常，而是系统必须处理的正常状态。"  
> — Peter Deutsch（分布式计算八大谬误提出者之一）

> "错误就是值。"  
> — Rob Pike《Errors are Values》

## 核心理念

1. **凡事皆会失败** — 网络会断、磁盘会满、API 会超时、数据会损坏。写代码时假设一切正常 = 写 bug。
2. **错误是头等公民** — 在 Go 中，`error` 不是异常，不是边缘情况，是正常返回值。处理错误是函数逻辑的一部分。
3. **错误信息是给人看的** — 好的错误信息包含上下文（在哪、做什么、为什么失败），让 debug 时间从 30 分钟降到 30 秒。

## 在 CS 中的落地

### 不吞错误

```go
// ❌ 吞错误 — 调用方永远不知道发生了什么
data, _ := os.ReadFile(path)
// data 是 nil，但没人知道

// ✅ 传递错误 — 错误链完整保留
data, err := os.ReadFile(path)
if err != nil {
    return nil, fmt.Errorf("读取规则文件失败 [%s]: %w", path, err)
}
```

### 禁止返回 `nil, nil`

`nil, nil` 是 Go 中最隐蔽的 bug 源之一。调用方不知道"没东西"还是"出错了"。

```go
// ❌ nil,nil — 调用方无法区分"不存在"和"出错了"
func findSkill(name string) (*SkillInfo, error) {
    // 找不到时
    return nil, nil  // ← 没有错误，但也没有结果？
}

// ✅ 明确语义
func findSkill(name string) *SkillInfo {
    // 找不到 → 返回 nil（不带 error），表示"查询完成但结果为空"
    return nil
}
// 或者：
func findSkill(name string) (*SkillInfo, error) {
    return nil, fmt.Errorf("未找到 skill: %s", name) // ← 明确说"这是错误"
}
```

> **CS 实际：** `skill.go` 的 `findSkill` 返回 `*SkillInfo`（不带 error），nil 表示"找不到"——语义清晰。`LoadPlaintext` 在 vault.go 中返回 `("", error)` 表示"加载失败"——语义同样清晰。

### 错误信息带上下文

每个错误信息应回答三个问题：**在做什么？操作对象是？底层原因？**

```go
// ❌ 没有上下文的错误信息
return fmt.Errorf("查询失败: %w", err)

// ✅ 带上下文：动作 + 对象 + 原因
return fmt.Errorf("D1 查询密钥失败 [ref=%s]: %w", ref, err)
```

### CS 中的错误链好例

```go
// vault.go — 每层都带上下文，形成完整错误链
func LoadPlaintext(client *D1Client, ref string) (string, error) {
    raw, err := client.Query("SELECT ciphertext, nonce FROM secret_vault WHERE id = ?1", ...)
    if err != nil {
        return "", fmt.Errorf("D1 查询密钥失败: %w", err)      // 层1: D1 查询
    }
    resp, err := parseD1(raw)
    if err != nil {
        return "", err                                        // 层2: 解析（parseD1 自带上下文）
    }
    if err := checkD1Response(resp); err != nil {
        return "", err                                        // 层3: D1 业务错误
    }
    if len(resp.Result) == 0 || len(resp.Result[0].Results) == 0 {
        return "", fmt.Errorf("未找到密钥引用: %s", ref)       // 层4: 数据不存在
    }
    row := resp.Result[0].Results[0]
    return decrypt(client, toString(row["ciphertext"]), toString(row["nonce"]))
    // 层5: decrypt 内部再有 "密文格式错误" / "nonce 格式错误" / "解密失败"
}
```

### 防御性编程检查点

在关键边界处增加防御检查：

```go
// vault.go 的 ValidateValue — 在入口处拦截脏数据
func ValidateValue(secret string) error {
    value := strings.TrimSpace(secret)
    lower := strings.ToLower(value)
    blocked := []string{"...", "***", "redacted", "<redacted>", "截断", "省略"}
    for _, marker := range blocked {
        if strings.Contains(lower, strings.ToLower(marker)) {
            return fmt.Errorf("拒绝保存：检测到 %q，这看起来是截断或脱敏后的密钥", marker)
        }
    }
    if utf8.RuneCountInString(value) < 8 {
        return fmt.Errorf("拒绝保存：密钥长度过短，请确认复制的是完整值")
    }
    return nil
}
```

### Fallacies of Distributed Computing — CS 视角

在 CS 的 Cloudflare + D1 + API 架构中必须记住：

| 谬误 | CS 含义 |
|------|---------|
| 网络是可靠的 | D1 API 会超时，必须有 error 处理 |
| 延迟为零 | Cloudflare API 响应不即时，不能依赖同步结果 |
| 带宽无限 | `cs brief --full` 输出有 token 限制，需摘要 |
| 网络是安全的 | 密钥必须加密存储，永远不在日志/输出中暴露 |
| 拓扑不变 | Agent 注册/心跳是临时状态，不假设"上次在线=现在在线" |
| 只有一个管理员 | 多 Agent 并发写 D1，用 `ON CONFLICT DO UPDATE` |
| 传输成本为零 | token 消耗要记账，免费模型优先 |

## 自检清单

- [ ] 每个 `err != nil` 分支是否传递了错误（没有 `_ = err` 吞掉）？
- [ ] 错误信息是否包含：动作 + 对象 + 原因？
- [ ] 是否有返回 `nil, nil` 的函数？→ 改为明确语义。
- [ ] 所有外部调用（D1、HTTP、文件系统）是否都有错误处理？
- [ ] 是否有 `defer resp.Body.Close()` 这类资源释放？
- [ ] 关键边界（用户输入、密钥值、文件路径）是否有防御性校验？
- [ ] `%w` 是否正确用于包装错误（保留错误链），而非 `%v`（丢失错误链）？
