# 更新日志

## v1.1.0（2026-12-05）

### 新增功能

从「该不该做」扩到产品经理的日常执行：写需求、排优先级、做实验、定埋点、看数据、做调研、拆竞品、上线复盘。选题参考 SpaceZephyr/pm-skills 的覆盖面；该仓没有开源许可证，本仓正文全部重写，没有复制。提出：owner（2026-12-05，「场景太小、厚度不够、专业度不够」）｜关联：product-skills#3

- `prd`：什么时候写 PRD、必备章节、Given-When-Then 验收标准、质量门禁，附模板和示例。
- `prioritization`：RICE、ICE、Kano、延迟成本 / WSJF、价值-成本矩阵、MoSCoW 的适用场景和输入估法；结论交给有权拍板的人。
- `roadmap`：按目标组织的 Now / Next / Later 路线图，承诺分级，对内对外两版。
- `experiment-design`：A/B 实验的假设写法、指标分层、样本量与时长、SRM 检查、偷看和多重比较等陷阱。
- `tracking-plan`：从问题倒推埋点，事件命名、属性、身份打通、隐私和验收。
- `product-analytics`：北极星与指标树、漏斗、留存 cohort、指标异动排查顺序。
- `user-research`：访谈问过去行为不问意见、招募筛选、问卷偏差、洞察合成。
- `competitor-analysis`：对比集合、拆解维度、证据带来源和日期、学什么和刻意不学什么。
- `launch-review`：上线后复盘，目标对实际、区分决策质量和结果质量、继续 / 迭代 / 下线的选项和代价。
- `product-discovery`：六个方法透镜——Cagan 四类风险、Torres 机会解决方案树、Build Trap、Story Mapping、JTBD、俞军用户价值公式。

### 变更

- `requirement-review` 增加多角色评审（产品、研发、设计、数据、运营客服、法务合规各查什么），四个问题不变。

### 注意事项

- 原型类（截图或网页转原型）属于视觉和交互，归 ui-craft，本仓不收。

## v1.0.3（2026-12-05）

- `product-iteration` 将用户对角色操作、授权范围、首屏信息、品牌和任务回传的反馈提炼为 1.0 MVP 开工顺序与验收案例。提出人：owner（产品 1.0 迭代反馈）。

## v1.0.2（2026-12-05）

- `product-iteration` 增加授权、绑定与切换页的确认要求，以及跨公司设备授权的真实验收案例。提出人：owner（Agent Guild 授权反馈）。

## v1.0.1（2026-12-04）

### 变更

- `thinking-models` 的 `subtraction` 透镜不再复述减法定律与判据，改为指向 deadcode-reaper-skill「核心定律」一节；那里写明客观判据可直接删，价值判断归 owner。提出：owner（2026-12-04 拍板）｜关联：webkubor/deadcode-reaper-skill#4

## v1.0.0（2026-12-04）

### 新增功能

- 新建产品技能仓，产品逻辑与 UI 分开维护。提出：owner（2026-12-04 拍板）｜关联：product-skills#1
- `requirement-review`：决策、合并、部署、审 PR 前先判断需求是否合理的四个问题，来自 CortexOS 治理规则 §1.5 ④。提出：owner（2026-12-04）｜关联：product-skills#1
- `product-principles`：产品哲学「用户功能、用户反馈、更新日志、用户贡献做成一条线」，以及判断优先顺序、核心价值观、思维原则。提出：owner（2026-12-04）｜关联：product-skills#1
- `product-iteration`：从 ui-craft 迁入，并合入 CortexOS 原 `product-ux-discipline` 作为 MVP 阶段门禁参考。提出：owner（2026-12-04）｜关联：product-skills#1
- `thinking-models`：从 CortexOS 迁入 10 个通用思维透镜（worse-is-better、amdahls-law、conways-law、galls-law、robustness、complexity、subtraction、failure、second-order、happens-before）。提出：owner（2026-12-04）｜关联：product-skills#1

### 注意事项

- ui-craft 和 CortexOS 不再保留这些正文，只留指向本仓的引用。
