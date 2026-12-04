# product-skills 维护约定

- 本仓是产品逻辑与思维透镜的唯一真源。别的仓只放链接，不复制正文。
- 每个 `skills/<名>/SKILL.md` 的 frontmatter 带 `version`，与仓库 git tag 同步。
- 视觉与交互放 ui-craft，文字写法放 writing-standard-skills，不往本仓塞。
- 发版超过三个功能点必须更新 `CHANGELOG.md`，每条写清改了什么、谁提出、关联哪张单。
- 提交前运行 `bash scripts/check.sh`。
