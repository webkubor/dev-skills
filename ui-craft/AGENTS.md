# AGENTS.md — ui-craft project guide

## Curating the workflow

Route personal UI work through `ui-design`. Each distinct job has one owner. Improve or replace a weak skill in place, removing retired files, routes and installation instructions in the same change. See the [role map](docs/ui-design.md).

## What this repository is

`ui-craft/` is the UI part of dev-skills (merged from the former ui-craft repo on 2026-12-08). Its main entry is `../skills/ui-design/SKILL.md`, supported by focused design, implementation and review skills. A separate optional CLI provides color-pair checks, computed-style sampling, Vite setup and review-record validation.

## Key files

- `../skills/`: the UI skills (ui-design, gemini-frontend-design, ui-restore, frontend-e2e) live at the dev-skills repo root since 2026-12-08; keep their links and frontmatter valid.
- `README.md` / `README.en.md` / `llms.txt`: Chinese-first product definition and installation guidance; update both README languages and the machine-readable summary together.
- `docs/frontend-review-standard.md`: source of truth for UI review criteria.
- `src/`: optional CLI; retain its zero runtime dependency design and actionable color correction values.

## Product principles

- Lead with the problem the skills solve: help agents build better-looking components and pages.
- Follow a project's design contract; do not impose one visual style on every project.
- For authorized implementation work, make and document reasonable design choices instead of blocking on preference-only approvals.
- Real screenshot review must be performed by an agent or person. The CLI does not assign aesthetic scores.
- Keep `ui-craft` as the sole executable name.
- GEO statements must be accurate, useful to people and answer engines, and explicit about the tool's limitations. Do not claim rankings or guaranteed visibility.

## Validation

Before delivery, run `npm test`, `npm run check`, and `node ../scripts/check-links.mjs --offline` (from the repo root: `node scripts/check-links.mjs --offline`). Release documentation and package metadata must agree on the version. The CLI is not published to npm; projects install it by local path (`file:<clone>/dev-skills/ui-craft`).
