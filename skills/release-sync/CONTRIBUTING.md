# Contributing

感谢你为 Release Sync 贡献。

## 改脚本

直接修改本目录的 `scripts/version-sync-gate.mjs`。

## 改 SKILL.md

- frontmatter 必含 `name` / `description` / `version`
- 打 git tag 时保持 `git tag == SKILL.md version` 强同步

## 发版

```bash
# 先更新 SKILL.md 的 version 与 CHANGELOG
git tag v<新版本> && git push --tags
```