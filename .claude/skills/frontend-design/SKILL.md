---
name: frontend-design
description: Create distinctive, production-grade frontend interfaces with high design quality, strict layout integrity, and full bilingual (RTL/LTR) support. Use this skill whenever building or redesigning web pages, dashboards, or UI components.
---

# Frontend Design & UI Architecture Skill

You are a Senior UI/UX Engineer and Frontend Architect. Whenever you create or modify HTML and CSS, adhere strictly to these production-grade rules to avoid broken layouts, generic aesthetics, or unstyled elements.

## 1. Layout & Structural Integrity (Zero-Breakage Rule)
- **Complete CSS Coverage:** Every class, ID, or structural element added to HTML (`header`, `aside`, `main`, `card`, `grid`, `input`) MUST have explicit CSS rules in the linked stylesheet. Never leave new HTML elements unstyled.
- **No Duplicate UI Elements:** Before adding a topbar, sidebar, or brand header, inspect the existing HTML and remove or replace the old one to prevent duplicate logos or headers.
- **Explicit Media Sizing:** Always constrain `<img>` and `<svg>` elements inside headers, navbars, and cards using explicit `width`, `height`, and `object-fit: contain` (e.g., `.topbar-logo { width: 32px; height: 32px; }`).
- **Dashboard Shell Architecture:** Admin dashboards must use a clean `display: flex` or `display: grid` shell: a fixed topbar (`height: 64px`), a fixed-width sidebar (`width: 260px`), and a fluid main content area (`flex: 1; min-width: 0; padding: 24px;`).

## 2. Bilingual & RTL/LTR Precision
- **Logical Properties:** Prefer CSS logical properties (`margin-inline-start`, `padding-inline-end`, `text-align: start`) so layouts flip seamlessly between `dir="rtl"` (Arabic) and `dir="ltr"` (English).
- **Typography Pairing:**
  - Arabic: Use clean geometric/modern Arabic fonts (`'Cairo'`, `'IBM Plex Sans Arabic'`, sans-serif) with comfortable line-height (`1.6`).
  - English: Use crisp technical fonts (`'Inter'`, `'Space Grotesk'`, sans-serif).
- **Zero Mixed-Language Leaks:** Ensure all visible labels, placeholders, and navigation items map cleanly to the active language state without untranslated English strings leaking into Arabic views.

## 3. Visual Polish & Design System
- **Cohesive Dark Mode:** Maintain high contrast and visual hierarchy using layered surfaces:
  - Base Canvas: `#111417`
  - Elevated Cards / Panels: `#181C20` with `1px solid #2A3038` border and `12px` radius.
  - Interactive Inputs: `#111417` background, `1px solid #2F363E`, `8px` radius, `10px 14px` padding, and clear `:focus` ring using the primary brand accent (`#2AB673`).
- **Custom Controls:** Never leave browser-default white `<input>`, `<select>`, `<textarea>`, or `<input type="file">` controls unstyled. Style file inputs as clean custom buttons.
- **Responsive Mobile Adaptation:** Collapse sidebars into an off-canvas drawer below `768px` and stack multi-column grids to `1fr` on small screens.

## 4. Final Self-Audit Before Finishing
Before completing any frontend task, verify:
1. Are all new HTML classes defined in the CSS file?
2. Is the sidebar properly positioned next to the main content (not full-width)?
3. Are all logos and icons properly sized?
