---
name: gemini-frontend-design
description: "Design and review original websites and app interfaces. 用于新建与改版时探索布局、视觉语言和交互。精确还原与纯接口修改走专项流程。触发词：视觉方向、设计官网、设计落地页、品牌改版、网站改版、视觉改版、界面改版、动效设计、视觉评审、风格探索、设计作品集、设计工作台、网页设计、redesign、typography。"
license: Apache-2.0
metadata:
  author: Google Gemini
  origin: gemini-original
  adaptation: personal-design-guidance
version: "1.2.0"
---

# Gemini Frontend Design

Read the [personal design baseline](references/owner-baseline.md) alongside this guide. Work within the brief and the project's design system. The creative examples below are optional starting points. The agent can choose a different visual language, composition, material or motion when the task benefits. Keep the experience truthful, legible and operable.

For open briefs, explore contrasting ideas before investing in polish. A photography archive might open on a contact sheet for comparison, a single image for immersion, or a map for discovery. Test the strongest idea against the visitor's first real action. Choose independently unless the user asked to compare options. For exact reproduction, preserve the supplied composition. For a local fix, protect the surrounding design.

## 1. Commit to a Tailored Visual Direction

-   **Honor explicit style requests; otherwise derive the aesthetic from the
    subject**:
    -   When the user asks for a specific look, mood, era, or level of restraint
        (such as minimalist, brutalist, funky, or editorial), lean into it
        wholeheartedly.
    -   When the aesthetic is open, draw palette, contrast, and layout rhythm
        from the **subject's real materials, environment, and audience** rather
        than generic category reflexes.
    -   **Try a palette rooted in the subject.** Look at the materials, light and environment. A warm neutral, saturated primary or neon glow can each be a good fit when it supports the content.
-   **Navigation**. Follow how people enter, orient themselves and return. A quiet wordmark may suit a writing tool. A publication may need a large masthead and multiple navigation tiers. For immersive work, the surface may reach the top edge. Check fixed headers over actual content and at zoom.
-   **Color**. Use the project's brand and semantic tokens where defined. For new work, derive a palette from the subject and use enough contrast for actual states and backgrounds. Plan for status and focus in addition to the main accent. Pair color with another cue where it carries meaning.
-   **Typography**. A small family of styles often creates a strong rhythm. Vary typeface, size, weight, measure and spacing where they clarify hierarchy or express the subject. Code, multilingual text, dense data and editorial pages may need different systems. Check real names, numerals, long labels and fallback fonts at narrow widths. Let the script and locale guide case, tracking and line breaks.

## 2. Match the Opening Screen to the Format (Bold Hero When Earned)

-   **When immediacy matters**, try opening on the first story, live data, search or workspace. If an immersive introduction serves the brief, check how easily returning users reach the main task.
-   **If a hero helps**, choose a focal point and a meaningful next action. A split can support a live comparison, a broad image can establish atmosphere, and a short line of text can give a demonstration space to breathe. Include supporting facts or several paths when visitors use them to decide. Remove interchangeable filler. The examples use illustrative proportions. Pick your own composition and scale.

-   **Sample hero spatial directions (adapt, combine, or invent freely - never
    assign mechanically by business type)**:
    -   *Centered monumental headline + wide interactive stage*: A wide centered
        display `<h1>` spanning `70%-92%` of the viewport (optionally setting a
        cutout portrait, live visual tile, or animated token **inline between
        words inside the `<h1>` line itself**), 1-2 concise centered lines + one
        button, rising above a wide (`80%-100%`) interactive workbench, tactile
        preview, or full-bleed lower stage visible above the fold.
    -   *Full-bleed photographic or living-canvas takeover*: Edge-to-edge
        (`width: 100%`, `min-height: 100dvh`) photography, portrait, or
        interactive fluid/shader canvas from `top: 0` behind a borderless
        header, with centered or horizon-anchored display type and CTA placed
        cleanly in a high-contrast clearing (such as the lower third or dead
        center).
    -   *Layered depth & foreground occlusion*: Ultra-wide or monumental display
        lettering spanning edge-to-edge *behind* a central cutout subject,
        sculptural product, or interactive object (`z-index` depth layering),
        with crisp title and primary action anchored along the lower horizon.
    -   *Wall-to-wall poster or corner-to-corner choreography*: Oversized
        tightly-stacked poster typography commanding most of the screen over
        bold chromatic color-blocking, top-edge painterly gradients, graphic
        shapes bleeding off the viewport edges, or diagonal corner-to-corner
        headline tension across open space.
-   **Expressive / kinetic hero typography**: Where it elevates a hero, use
    purposeful typographic motion - staggered line/word entrance, curved
    `<svg><textPath>` ribbons, subtle variable-weight or tracking response, or
    inline animated tokens - making sure the headline renders **visibly and
    legibly at rest** (never stuck at `opacity: 0`) and honors
    `prefers-reduced-motion`.
-   **Sustain the exact same ambition below the fold**: Carry the opening
    screen's color conviction, surface craft, and bespoke interactivity all the
    way to the footer, varying pacing across full-bleed stages, interactive
    tools, asymmetric editorial splits, and focused reading moments rather than
    dropping into generic three-column card rows after screen one.

## 3. Art-Directed Imagery & Calibrated Motion

-   **Imagery**. Choose real product states, supplied assets, original illustrations, custom generated art or a typographic composition to suit the task. Keep the composition coherent across crops, lighting and scale. Give overlapping text a readable background throughout motion. Preserve source proportions and label conceptual imagery honestly. Use paths that resolve in the delivered project.

-   **Scroll & UI motion**:
    -   Consider using **cohesive, content-driven scroll moments** where they
        elevate the story (such as a pinned stage stepping a live diagram or
        product view, or scroll-linked reveals via `animation-timeline` /
        `requestAnimationFrame`), sized cleanly for laptop and mobile screens. On
        utility tools, news feeds, recipes, data views, or sidebar navigation
        menus, keep scrolling native and immediate.

    -   Design the response across input, motion, interruption, completion and error. A pressed toggle can respond immediately, a drag can track the hand, a scene transition can linger if it helps orientation. Start a reversal at the current visual state. Measure the actual interaction on target devices before trading away fidelity. Preserve feedback and control with reduced motion.

## 4. Critique familiar patterns in context

-   If the same layout could advertise an unrelated product, find a specific fact, image or action that would change the composition. An order book, a reading sample and a design canvas each invite different arrangements.
-   Check whether borders, cards, badges, labels, numbering and accent colors explain groups, sequence or status. Keep them when they help. Remove decoration that competes with the main task. Never invent usage metrics or live activity.
-   Choose controls by their behavior. For a comparison, two equally prominent paths may be right. For a destructive operation, distinguish the consequence, confirmation and escape route. Preserve keyboard access and accessible names.
-   Preserve supplied wording when required. Otherwise choose language that matches the audience. A precise measurement may be the strongest headline for an expert audience. Test copy in context with real content and localization.

## 5. Critique the design before independent acceptance

For a showcase homepage, put the subject or experience on the first screen. Move long explanatory copy below it. A distinctive typographic composition can work with very few words. Challenge conventional scaffolding that could be reused unchanged for an unrelated product. After this design pass, use `frontend-e2e` for separate first-view acceptance against actual screenshots and interactions. A design rationale alone cannot clear that check.

1. **Look before explaining.** Inspect the rendered result at relevant sizes and states. Name the first visible focus, the next available action and the point where attention gets lost. For a long page, check how the rhythm evolves below the fold. For a tool, follow a complete task.
2. **Try to break it.** Use realistic long content, missing data, rapid input, focus navigation and alternative input methods as appropriate. Inspect intentional layering for readability and hit targets. Confirm movement can be reduced and that state changes remain clear.
3. **Challenge your own direction.** Pick the weakest moment and consider a materially different treatment. For example, would an annotated detail explain more than the current animation? Keep the choice that better serves this brief. A successful minimal solution needs no extra effect.
4. **Verify changes.** When implementation is in scope, fix high-impact defects, then recheck under the same conditions. If only reviewing, report evidence and suggested fixes. Separate functional failures from aesthetic alternatives and untested assumptions. Report an observation only when the relevant render or interaction was actually inspected.
