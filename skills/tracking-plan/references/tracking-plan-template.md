# 埋点方案模板

一份方案由四张表组成：问题到指标、事件清单、属性字典、变更记录。放在团队共享的表格或文档里，作为 PRD 的附件，链接写回原单。

## 表 1：问题到指标

先填这张。填不出「问题」的行，后面的事件就不要埋。

| 编号 | 要回答的问题 | 指标名 | 口径（分子 / 分母 / 时间窗） | 用到的事件 | 使用方 |
|---|---|---|---|---|---|
| Q1 | 访客在注册哪一步流失最多？ | 注册漏斗分步转化率 | 各步完成人数 / 上一步人数，同一会话内 | `signup_page_viewed` → `signup_form_submitted` → `signup_completed` | 增长组 |
| Q2 | 新注册用户有多少在 7 天内激活？ | 7 日激活率 | 7 日内完成激活动作的新用户 / 当日新注册用户 | `signup_completed`、`project_created` | 产品负责人 |

## 表 2：事件清单

| 字段 | 说明 | 示例 |
|---|---|---|
| 事件名 | `object_action`，过去式，`snake_case` | `signup_form_submitted` |
| 描述 | 一句话说明发生了什么 | 用户点击注册按钮且前端校验通过 |
| 触发时机 | 精确到条件，写清什么时候不触发 | 校验失败时不触发，改发 `signup_form_failed` |
| 端 | 客户端 Web / iOS / Android / 服务端 | Web、iOS、Android |
| 权威来源 | 该结果以哪一端为准 | 客户端（无对应业务记录） |
| 关联问题 | 表 1 的编号 | Q1 |
| 事件属性 | 只列特有属性，详细见表 3 | `signup_method`、`form_version` |
| 预估量级 | 每日事件数，用于验收和监控 | 约 8,000 / 天 |
| 负责人 | 开发和需求方各一人 | |
| 状态 | 草稿 / 评审通过 / 开发中 / 已验收 / 已上线 / 已废弃 | |
| 引入版本 | App 或服务版本号 | 3.12.0 |

## 表 3：属性字典

公共属性只定义一次，事件属性按事件列出。

| 属性名 | 所属 | 类型 | 必填 | 取值 / 枚举 | 示例 | 说明 |
|---|---|---|---|---|---|---|
| `event_id` | 公共 | string | 是 | UUID | `7f3c…` | 去重用 |
| `timestamp` | 公共 | timestamp | 是 | UTC 毫秒 | `1764892800000` | 以客户端时间上报，服务端另记接收时间 |
| `anonymous_id` | 公共 | string | 是 | SDK 生成 | | 登录前后不变 |
| `user_id` | 公共 | string | 否 | 服务端生成的内部 ID | | 未登录为空；不使用手机号或邮箱 |
| `session_id` | 公共 | string | 是 | | | 30 分钟无活动切新会话 |
| `platform` | 公共 | string | 是 | `web` / `ios` / `android` | `ios` | |
| `app_version` | 公共 | string | 是 | 语义化版本 | `3.12.0` | |
| `signup_method` | `signup_form_submitted` | string | 是 | `email` / `phone` / `google` / `apple` | `email` | 枚举值不随界面文案变 |
| `form_version` | `signup_form_submitted` | string | 是 | `v1` / `v2` | `v2` | 实验或改版时区分 |
| `error_field` | `signup_form_failed` | string | 是 | `email` / `password` / `phone` / `captcha` | `password` | |
| `error_reason` | `signup_form_failed` | string | 是 | `empty` / `format` / `taken` / `too_short` | `taken` | |
| `amount` | `order_paid` | number | 是 | ≥ 0，单位：分 | `9900` | 配合 `currency` |
| `currency` | `order_paid` | string | 是 | ISO 4217 | `CNY` | |

## 表 4：变更记录

| 日期 | 事件 / 属性 | 变更类型 | 内容 | 原因 | 影响的报表 | 审批人 |
|---|---|---|---|---|---|---|
| | | 新增 / 改口径 / 废弃 / 删除 | | | | |

改口径时新建事件或给属性加版本，不在原名上改含义。废弃后保留一个发布周期，确认无报表引用再删除。

## 验收记录（每个事件一行）

| 事件 | 端 | 调试视图截图或样例 JSON | 字段齐全 | 类型正确 | 无重复上报 | 量级核对 | 验收人 | 日期 |
|---|---|---|---|---|---|---|---|---|
