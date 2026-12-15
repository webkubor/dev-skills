---
name: architecture-hygiene
version: "1.0.0"
description: 让 AI 具备真实代码架构意识：类型契约、API 层、业务入口、复用工具包、单向依赖与机械门禁，从源头杜绝耦合和垃圾代码。适用于新建项目搭骨架、改造臃肿模块、写代码前架构预检或给仓库加架构护栏测试。触发词：架构规范、分层隔离、高内聚低耦合、少写垃圾代码、架构门禁、arch-guard、ARCHITECTURE.md、代码复用、不要重复造轮子。
---

# Architecture Hygiene（架构卫生与机械门禁）

给 AI 喊「高内聚低耦合、少写垃圾代码」没有用；有效的是 **仓库地图 + 动手前三问 + 机器拦截门禁 + 三次复用沉淀**。

## 一、动手前 3 问预检（必做）

修改或新增任何非琐碎代码前，先用 10 秒核对三件事：

1. **归属哪一层**：这次改动属于 `types`（类型契约）、`utils/sdk`（无业务通用工具）、`api`（外部/HTTP/DB 适配）、`domain`（业务入口与规则）还是 `views`（纯展示与交互）？
2. **先搜再写**：仓库内上述四层目录及全局公共包（个人项目查 `cs repo` / `cs tool`）是否已有可复用类型、请求封装或工具函数？**有就扩展或复用，不另造平行实现。**
3. **依赖方向是否合法**：只允许单向依赖 `types → utils → api → domain → views`，禁止下层反向 import 上层、禁止 `views` 绕过 `api` 直接 `fetch` 或拼存储查询。

## 二、仓库级蓝图（`ARCHITECTURE.md`）

每个活跃代码仓在根目录维护一份 **≤80 行的 `ARCHITECTURE.md`**（或并入仓内 `AGENTS.md`），模板见 [ARCHITECTURE.template.md](https://github.com/webkubor/dev-skills/blob/main/skills/architecture-hygiene/templates/ARCHITECTURE.template.md)：

- **四区真源表**：明确类型目录、API 层目录、业务入口目录、复用工具包清单。
- **单向依赖规则**：列出允许/禁止的 import 方向。
- **体积与复杂度上限**：典型单文件 200–400 行（硬线 600 行）、单函数 ≤50 行、嵌套 ≤4 层。
- **反模式黑名单**：禁止裸 `any` / 裸 `Map`、禁止在 UI 组件内写业务状态机或硬编码映射表、禁止 `console.log` 与死代码。

## 三、机械门禁（越界即测试失败）

把口头规范落成可自动执行的单测与工具门禁：

1. **强类型门禁**：TS 开 `strict: true` + `noUncheckedIndexedAccess`；Rust 开 `clippy -D warnings`；Dart 开 `strict-raw-types`；Go 保持显式错误返回。
2. **依赖边界测试**：把本 skill 目录下的 `templates/arch-guard.test.mjs` 复制到目标仓库 `scripts/` 或 `tests/`，纳入 `npm test` / pre-push：
   - 拦截 `views/`、`pages/`、`components/` 中直接调用裸 `fetch(` 或跨层引用 `db/`；
   - 拦截 `utils/`、`lib/`、`shared/` 反向引用 `views/`、`pages/`、`routes/`、`features/`；
   - 拦截未豁免的超大文件（默认 >600 行）和新增 `console.log`。
3. **反垃圾代码工具**：JS/TS 项目在 CI 接入 `knip`（清死文件、死导出、未用依赖）与 `jscpd`（拦截复制粘贴）。

## 四、跨项目复用：三次法则

- **第 1 次**：写在当前项目的 `lib/` 或 `utils/`，保持零业务依赖。
- **第 2 次**：跨项目需要同样逻辑时，评估是否与上一份同源，标明复用候选项。
- **第 3 次**：抽成独立公共包 / CLI / SDK（如通知、凭据、SSE、埋点），登记进统一工具台账，不再在业务仓各抄一份。

## 五、提交前减法复核

提交前逐 hunk 自检 3 项：
- 删掉这段新增抽象/样板会不会破坏需求？不会就删。
- 同一份映射/校验/判断是不是在两个以上业务文件里重复出现了？是就收拢到唯一模块。
- 新加的函数名字是否已经说清意图？没说清就改名，不用大段注释兜底。
