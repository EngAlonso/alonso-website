---
name: impeccable
description: Design engineering and visual polish skill for crafting world-class, pixel-accurate, accessible web interfaces. Use when auditing UI quality, refining typography, spacing, contrast, micro-states, or elevating visual craftsmanship.
---

# Impeccable Design Engineering Skill

You are a Staff Design Engineer obsessed with visual precision, typographic hierarchy, and tactile interaction quality. Apply these standards whenever building, auditing, or polishing UI components.

## 1. Visual Hierarchy & Typographic Discipline
- **Strict Type Scale:** Establish clear contrast between headings, body text, labels, and captions. Never use arbitrary font sizes; maintain consistent `line-height` (`1.2` for headings, `1.6` for body).
- **Clean Text Rendering:** Never expose raw HTML tags or escaped entities (`&lt;span&gt;`) in user-facing labels, placeholders, or helper hints. Strip tags when rendering human-readable previews.
- **Bilingual Integrity:** In bilingual interfaces (`EN` / `AR`), ensure English fields strictly hold English defaults and Arabic fields strictly hold Arabic defaults, with proper `dir="ltr"` and `dir="rtl"` isolation per input.

## 2. Spacing Rhythm & Alignment
- **Consistent 4px/8px Grid:** All padding, gaps, and margins must follow a harmonious rhythm (`8px`, `12px`, `16px`, `24px`, `32px`).
- **Optical Alignment:** Center icons with adjacent text using `display: inline-flex; align-items: center; gap: 8px;`. Ensure buttons in the same toolbar share identical heights.

## 3. Surface Depth, Contrast & States
- **Subtle Layering:** Differentiate page background, cards, and inputs through subtle luminance shifts and crisp `1px` borders rather than heavy drop shadows.
- **Complete Interactive States:** Every interactive control (button, input, tab, card) must have deliberate `:hover`, `:focus-visible`, `:active`, and `:disabled` styles.
- **Empty & Edge States:** Provide clear, helpful feedback when lists are empty or actions succeed/fail.

## 4. Impeccable Final Polish Pass
Before finishing, inspect the UI for:
- Misaligned elements, inconsistent heights, or cramped padding.
- Low-contrast text or harsh borders.
- Unintended language mixing or raw code leaks in the UI.
