# ARCHITECTURE（项目架构蓝图 · AI 开工必读）

> 控制在 80 行内，只写事实与硬约束，不写愿景。

## 1. 四区真源地图（写代码前先查有没有现成的）

| 层级 | 目录 / 包 | 职责 | 禁止 |
|---|---|---|---|
| 类型契约 (`types`) | `src/types/` | 领域模型、接口入参/出参、枚举真源 | 禁止业务逻辑与外部 I/O |
| 复用工具 (`utils`) | `src/lib/` · 共享包（如 `im-notify-kit` / `kyvault`） | 纯函数、格式化、通用基础设施 | 禁止 import `domain/` 或 `views/` |
| 接口适配 (`api`) | `src/api/` · `server/routes/` | HTTP/DB/CLI 请求封装与响应校验 | 禁止塞入 UI 状态或复杂编排 |
| 业务入口 (`domain`) | `src/domain/` · `src/services/` | 用例编排、状态机、业务规则唯一真源 | 禁止直接操作 DOM / 组件状态 |
| 展示交互 (`views`) | `src/views/` · `src/components/` | 页面渲染与用户交互，调用 `domain`/`api` | 禁止裸 `fetch(`、拼 SQL 或复制业务判断 |

## 2. 单向依赖方向

```
types  →  utils  →  api  →  domain  →  views
```

只允许向右依赖（外层调内层），严禁反向 import 和循环依赖。

## 3. 体积与卫生红线

- 单文件典型 200–400 行，超过 600 行须按职责拆分（历史遗留写入 `arch-guard` 豁免名单，只减不增）。
- 单函数 ≤ 50 行，嵌套 ≤ 4 层。
- 同一业务判断或映射表只允许一处声明（SSOT）；跨 3 个项目复用的能力抽为独立包。
- 禁止未说明原因的 `any`、裸 `console.log`、注释掉的废弃代码与投机抽象。

## 4. 校验命令

```bash
# 类型 / 架构边界 / 死代码检查
npm run typecheck
node --test scripts/arch-guard.test.mjs
```
