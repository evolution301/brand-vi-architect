# Brand VI Architect

> **An interactive Brand VI 2.0 & Saturated UI Component System Skill for AI coding agents — built for launching new websites and standardizing legacy redesigns.**

[中文完整指南 (README.md)](./README.md) · [Interactive Workbench Demo (`demo/index.html`)](./demo/index.html)

## Why Run This Before Building or Redesigning Any Website?

When you ask an AI agent to jump straight into coding pages without a locked visual system, every new page drifts into generic templates, mismatched fonts, inconsistent button states, and conflicting CSS.

**Brand VI Architect** fixes this with a structured 4-stage loop:

1. **Stage 0 — Mode Detection**: Audits existing CSS/tokens/brand assets on legacy sites (separating what to keep vs. archive), or starts fresh for new brands.
2. **Stage 1 — Guided Brand Interview**: Asks concise, multiple-choice questions across 2 short rounds (target audience, existing logo/colors, sister-site separation, visual direction & banned patterns, domain components, cross-media needs).
3. **Stage 2 — Full 12-Dimension Interactive HTML Selection Workbench**: Generates a zero-dependency, single-file `vi-system/index.html` you open directly in your browser to toggle presets (A/B/C), fonts, border radius (`0/4/8px`), and form styles (`boxed/underline`) across the entire site system: Logo math & `<48px` 75% favicon compensation, 12-col grid & 8pt spacing/icon/motion/z-index tokens, supergraphics, **all button variants & states**, **complete form system with multi-file upload**, **Header + Mega-Menu + Mobile Drawer + RTL + Breadcrumb + Pagination**, **full Footer + GDPR banner**, **Product Detail (PDP) skeleton + Case Lightbox**, **Blog Archive + Single Post Demo (TOC + 65ch prose) + 404 Page + Thank You Page + Legal Page**, 4 media formats, PPT layouts, and a **1-click sign-off prompt generator**.
4. **Stage 3 & 4 — Freeze into AI-Executable Assets + Browser Verification**: Freezes your approved choice into `BRAND_VI_SYSTEM.md`, `tokens.css`, a dedicated `<brand>-vi-ui` Skill, and syncs it directly into your repository's `AGENTS.md` / `CLAUDE.md`, followed by desktop (`1440×900`) & mobile (`390×844`) browser checks.

## Quick Install

```bash
npx skills add evolution301/brand-vi-architect
```

Or clone and copy `skills/brand-vi-architect` into `~/.agents/skills/` or `<your-repo>/.agents/skills/`.

## Copy-Paste Starter Prompt

```text
Use the brand-vi-architect skill. I am building/redesigning my website and want to lock in a high-craft Brand VI 2.0 and UI component system first. Guide me through the short brand interview, then generate an interactive HTML workbench so I can preview and sign off on my preferred direction before we freeze it into a dedicated site Skill and AGENTS.md.
```

## License

[MIT](./LICENSE)
