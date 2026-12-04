---
name: subtraction
description: 思维透镜：减法优先 — 定律与判据以 deadcode-reaper-skill 为唯一真源；价值由 owner 判定
tags: [subtraction, deletion, maintenance, decision, agent-governance]
---

# 思维透镜：减法优先

## 先哲引言

> "完美的达成不在于无可增加，而在于无可删减。"
> — Antoine de Saint-Exupéry《人类的大地》(1939)

> "最好的代码是压根没写的代码。你写的每一行都是要被调试、被阅读、被理解、被支持的负债。"
> — Jeff Atwood《The Best Code is No Code At All》(2007)

> "人类系统性地忽略减法。给出一个待改进的对象时，绝大多数人只想到加什么，
> 哪怕删掉一部分明显更优——而且这个偏误在认知负荷高、时间紧的时候更严重。"
> — Adams et al.《People systematically overlook subtractive changes》，Nature (2021)

## 定律、判据与「谁来判有没有用」

不在本透镜复述。唯一真源是 [deadcode-reaper-skill](https://github.com/webkubor/deadcode-reaper-skill/blob/main/SKILL.md)
的「核心定律」一节（owner 2026-12-04 拍板）：减法定律、成本不对称、客观判据、何时必须问 owner、反模式都在那里。

用这个透镜时记住一句：**客观判据命中是事实，可以直接删；「有没有价值、以后用不用得上」是价值判断，判定权在 owner。**

## 与其他透镜的关系

- `complexity` 管**别新增**偶发复杂度，本条管**主动清掉**已存在的 —— 方向相反，互补
- `ssot`（单一真源，CortexOS 专属透镜）给出最常见的删除理由：第二真源就是该删的那个
- `second-order` 提醒删要删干净：代码、文档、检查项、路由表一起走
- `brain-over-hands`（脑高于手脚，CortexOS 专属透镜）是前提：判据机械时，判断该由规则完成，不该占用主人的注意力
