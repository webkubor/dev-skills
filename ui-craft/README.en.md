Start with `ui-design` for both open-source and private projects. Explore original designs with `gemini-frontend-design`, match supplied designs with `ui-restore`, and keep fixes and read-only reviews in scope. Consult `modern-web-guidance` for browser support and fallbacks.

# ui-craft

> UI design skills for AI coding agents: build better-looking components and pages, then inspect the real interface and refine it.

[中文主说明](README.md) · [Main skill](../skills/ui-design/SKILL.md) · [Changelog](CHANGELOG.md)

## Ripple · Liquid Glass demo

[Download the standalone HTML](https://raw.githubusercontent.com/webkubor/dev-skills/main/ui-craft/example/liquid-glass.html) · [Source](example/liquid-glass.html) · [Mobile viewport](assets/ripple-390.jpg) · [Review evidence](example/ripple-review.json)

Save the HTML and open it locally. Press play, switch soundscapes and drag the top handle to see the landscape refract. Use arrow keys to move the panel and Enter to reset. The browser generates both the landscape and the audio offline.

[![Ripple in Chrome with a floating glass player at sunset](assets/ripple-1440.jpg)](example/liquid-glass.html)

Design and acceptance are separate. After design, `frontend-e2e` checks the rendered first view and the primary interaction. Generic template layouts, confused hierarchy, blocked interactions and copy-dominated showcase homepages each trigger `HOLD`. The [review command](docs/review-cli.md) validates the evidence and recorded judgments.

## Integrated upstream skills

The CLI coordinates independent skills. The first two are the foundation; load the others for their specific task. Upstream skill files are maintained externally. The setup command copies local skills into the consuming project and can clone the independent logo repository. Use the other upstream skills through the agent installation or the linked entry points.

| Skill and upstream repository | Responsibility |
|---|---|
| [gemini-frontend-design](https://github.com/google-gemini/demolab/tree/main/skills/gemini-frontend-design) | Page design and visual critique |
| [modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance) | Web platform implementation and compatibility |
| [logo-brand-designer](https://github.com/webkubor/logo-brand-designer) | Logo commissions; setup can clone it into the consuming project |
| [browser-harness](https://github.com/browser-use/browser-harness) | Browser control and evidence where the project permits it |
| [landing-page-design](https://github.com/elayadesign/ai-design-skills/tree/main/skills/landing-page-design) | Conversion strategy and audience objections |
| [design-to-motion](https://github.com/elayadesign/ai-design-skills/tree/5e578402da175cdc539c900e4b09ceecfadcb37c/skills/design-to-motion) | Motion choreography and MP4/GIF export; pinned readable version |
| [product-skills](../docs/product.md) | Product logic before UI: whether a requirement holds, product definition and iteration review, product principles, thinking models |
| [project-maturity-audit](https://github.com/supercli-site/scorecard/tree/main/skills/project-maturity-audit) | Public repository maturity and release evidence |

## Curating the workflow

Route personal UI work through `ui-design`. Each distinct job has one owner. Improve or replace a weak skill in place, removing retired files, routes and installation instructions in the same change. See the [role map](docs/ui-design.md).

## Agent-generated pages look ugly?

<p align="center"><img src="assets/ui-craft-workflow.svg" alt="UI Craft workflow: understand, design, build, inspect the real page, and refine" width="100%"></p>

`ui-craft` is a set of UI design and implementation skills for AI coding agents. Its `ui-design` skill is the single entry point. It tells an agent to follow the project's existing design system, establish a design contract and tokens when none exist, implement the requested interface, and inspect real browser screenshots to identify and fix visual problems.

Use it for everyday components as well as full pages. It gives the agent a concrete process for hierarchy, typography, spacing, component states, responsive behavior and visual review instead of relying on a vague “make it look better” prompt.

| Problem | How ui-craft guides the agent |
|---|---|
| The page looks like a generic template | Read the project's DESIGN.md, tokens and existing pages; preserve its visual language |
| Everything competes for attention | Set task and information hierarchy before choosing layout and density |
| Components work but feel unfinished | Review focus, loading, empty, error, disabled, responsive and motion states |
| The agent claims “done” but the page still looks wrong | Inspect real screenshots, identify concrete issues, make changes and review again |
| Visual consistency degrades over time | Record accepted decisions in DESIGN.md and tokens for later work |

## Install

```bash
npx skills add webkubor/dev-skills
```

For everyday interaction fixes, load only the main skill and verify once with the project’s existing tests. Load specialist guidance when the task calls for it.

Then ask your coding agent to use `ui-design` for the UI task. For example:

> Improve this project's UI. Read its DESIGN.md and design tokens first, follow the ui-design skill, then inspect the real page in a browser and fix the visual issues you find.

When a project already has a design contract, the skill follows it. If the user has authorized the agent to complete the work autonomously, it records reasonable assumptions and proceeds; it asks for a decision when a material product or brand direction is genuinely unresolved.

## Skills

| Skill | Use it for |
|---|---|
| [ui-design](../skills/ui-design/SKILL.md) | **Single entry point**: project design contract, direction, tokens, implementation and acceptance |
| [gemini-frontend-design](../skills/gemini-frontend-design/SKILL.md) | Page layout, interactions, motion and visual review |
| [ui-restore](../skills/ui-restore/SKILL.md) | Rebuild from Figma, product requirements or screenshots and trace visual differences |
| [frontend-e2e](../skills/frontend-e2e/SKILL.md) | Browser acceptance for page structure, fields and interactions |

## GEO and machine-readable overview

**ui-craft helps AI coding agents create better-looking web pages and components.** It is a collection of agent skills, not a component library or a page generator. The `ui-design` skill guides the agent through the project's design system, implementation and real-browser visual review. It does not automatically score aesthetics or guarantee a result without inspecting the rendered page.

This page directly answers common searches such as “How do I stop AI agents from making ugly pages?”, “How can an AI coding agent build better UI?”, and “How do I improve generic AI-generated components?” A concise machine-readable summary is available in [llms.txt](llms.txt).

## Optional CLI

The repository also includes a zero-runtime-dependency CLI for checking declared color pairs, sampling computed styles and validating UI review records. It supports the skills; it does not design a page or judge screenshot aesthetics.

```bash
npm install -D file:/path/to/dev-skills/ui-craft   # clone webkubor/dev-skills first; the CLI is not on npm
npx ui-craft --init
npx ui-craft check
npx ui-craft review --init ui-review.json
npx ui-craft review ui-review.json --json
```

The CLI uses the single `ui-craft` command. See the [CLI guide](docs/contrast-cli.md) for configuration, CI, browser sampling and review evidence.

## Scope and limits

- Skills provide general methods. A project's brand, design language, environment and release rules remain with that project.
- Real screenshots must be inspected by the agent or reviewer. The CLI does not analyze screenshots or assign an automatic beauty score.
- Contrast compliance is one readability condition; it does not establish good layout, hierarchy or complete accessibility.
- Skills can be installed individually or as a collection.

## License

[MIT](LICENSE)
