# 示例：协作工具的注册到激活漏斗

一个虚构的团队协作 SaaS，Web 和 iOS 双端。产品负责人想知道新用户卡在哪里、多少人真正用起来。下面演示从问题到验收的完整过程，数字为示意。

## 1. 先定问题和激活定义

| 编号 | 问题 | 指标 |
|---|---|---|
| Q1 | 访客从注册页到注册完成，哪一步流失最多？ | 注册漏斗分步转化率（同一会话内） |
| Q2 | 注册失败主要因为什么？ | 失败原因分布 |
| Q3 | 新用户 7 天内有多少激活？ | 7 日激活率 |
| Q4 | 邀请同事是否提高激活？ | 有邀请 vs 无邀请的激活率差异（相关性，不是因果） |

**激活定义**：注册后 7 天内，创建至少 1 个项目，并且项目里有至少 1 名其他成员加入。这个定义来自历史数据：满足这两条的用户第 30 天仍活跃的比例明显高于其他人。定义写进指标字典，改动要走变更记录。

## 2. 漏斗步骤和事件

| 步骤 | 事件 | 端 | 权威来源 | 关联问题 |
|---|---|---|---|---|
| 1 看到注册页 | `signup_page_viewed` | Web / iOS | 客户端 | Q1 |
| 2 提交表单 | `signup_form_submitted` | Web / iOS | 客户端 | Q1 |
| 2a 提交失败 | `signup_form_failed` | Web / iOS | 客户端 | Q2 |
| 3 注册完成 | `account_created` | 服务端 | 服务端（用户表有记录） | Q1、Q3 |
| 4 创建项目 | `project_created` | 服务端 | 服务端 | Q3 |
| 5 发出邀请 | `invite_sent` | 服务端 | 服务端 | Q4 |
| 6 被邀请人加入 | `project_member_joined` | 服务端 | 服务端 | Q3、Q4 |

几点取舍：
- 注册完成、创建项目、邀请、加入都有数据库记录，所以由服务端发事件。客户端也许会弹出「注册成功」页，但那个页面的浏览只说明页面被打开，不作为注册数口径。
- 没有埋「点击注册按钮」。点击但校验失败的情况由 `signup_form_failed` 覆盖，点击本身回答不了任何问题。
- 邮箱验证不是激活条件，暂不埋；等有问题需要回答时再加。

## 3. 关键属性

| 事件 | 属性 | 类型 | 必填 | 取值 |
|---|---|---|---|---|
| `signup_page_viewed` | `entry_source` | string | 是 | `homepage` / `pricing` / `invite_link` / `ad` / `other` |
| `signup_form_submitted` | `signup_method` | string | 是 | `email` / `google` / `apple` |
| `signup_form_failed` | `error_field` | string | 是 | `email` / `password` / `captcha` |
| `signup_form_failed` | `error_reason` | string | 是 | `empty` / `format` / `taken` / `too_short` |
| `account_created` | `signup_method` | string | 是 | 同上 |
| `account_created` | `invited_by_user_id` | string | 否 | 来自邀请链接时填 |
| `project_created` | `project_id` | string | 是 | 内部 ID |
| `project_created` | `template_used` | string | 是 | `blank` / 模板 ID |
| `invite_sent` | `invite_channel` | string | 是 | `email` / `link` |
| `project_member_joined` | `project_id` | string | 是 | |
| `project_member_joined` | `join_role` | string | 是 | `owner` / `member` / `guest` |

不采集邮箱地址本身。`error_reason = taken` 说明邮箱已被注册，足够分析，不需要知道是哪个邮箱。

## 4. 身份打通

```
访客打开注册页            anonymous_id = a-123，user_id 为空
提交表单                  anonymous_id = a-123
服务端创建账号            user_id = u-456；服务端发 account_created，带 anonymous_id = a-123
客户端收到登录态          调用 identify(u-456)，SDK 把 a-123 关联到 u-456
之后所有事件              anonymous_id = a-123，user_id = u-456
同一用户在 iOS 登录       新 anonymous_id = a-789，登录后 identify(u-456)，合并到同一用户
退出登录                  生成新的 anonymous_id，不复用 a-123，避免共用设备串号
```

服务端事件带上 `anonymous_id`，是为了让漏斗第 2 步（客户端）和第 3 步（服务端）能连成同一个人。

## 5. 样例数据（验收时逐字段核对）

```json
{
  "event": "signup_form_failed",
  "event_id": "5b1e9c2a-1f0d-4a7e-9d61-2c3b8f0e4a11",
  "timestamp": 1764892800000,
  "anonymous_id": "a-123",
  "user_id": null,
  "session_id": "s-20261205-001",
  "platform": "web",
  "app_version": "3.12.0",
  "properties": {
    "error_field": "password",
    "error_reason": "too_short"
  }
}
```

核对点：事件名拼写、`event_id` 每次不同、`user_id` 在未登录时为空而不是字符串 `"null"`、枚举值在列表内、没有多余字段（例如误带了输入框内容）。

## 6. 验收结果示意

测试环境跑 3 天、内部 50 人按脚本操作后的核对：

| 检查 | 结果 | 结论 |
|---|---|---|
| 调试视图逐事件核对 | 7 个事件全部到达，字段齐全 | 通过 |
| `account_created` 事件数 vs 用户表新增行数 | 50 vs 50 | 通过 |
| `signup_form_submitted` 是否重复 | iOS 连点出现 3 次重复 | 不通过：前端加防抖，服务端按 `event_id` 去重，复验通过 |
| `entry_source` 空值率 | Web 0%，iOS 12% | 不通过：iOS 深链进入时未传参，修复后复验 0% |
| 漏斗能否连成同一人 | 50 人中 50 人在第 2、3 步匹配到同一用户 | 通过 |

上线第一周再做一次生产核对：`account_created` 与用户表新增差异应 < 1%；客户端 `signup_form_submitted` 会比服务端账号数多（含失败和重复），这个比例记下来作为基线，之后偏离 ±20% 就告警。

## 7. 上线后的监控

| 监控项 | 阈值 | 接收人 |
|---|---|---|
| 各事件日量级 vs 过去 4 周同星期均值 | 偏离 ±30% | 数据负责人 |
| 必填属性空值率 | > 2% | 埋点开发负责人 |
| 枚举外取值 | 出现即告警 | 埋点开发负责人 |
| `account_created` vs 用户表新增 | 差异 > 1% | 数据负责人 |
| 新版本发布后 24 小时 | 按版本拆分量级，看新版本是否缺事件 | 发布负责人 |

## 8. 拿到数据后

- Q1、Q2 用分步漏斗和失败原因分布回答，分析方法见 [product-analytics](../../product-analytics/SKILL.md)。
- Q4 只能得到相关性：主动邀请的用户本身就更投入。要验证「引导邀请能提高激活」，需要做实验，见 [experiment-design](../../experiment-design/SKILL.md)。
