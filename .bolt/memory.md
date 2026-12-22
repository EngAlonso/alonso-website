# Project memory

## Product intent & audience

- Static multi-page Arabic marketing website (Egyptian audience): main landing page (`index.html`) plus admin panel (`admin.html`), plain CSS/JS with Vite as dev server/build tool.
- Landing page sections include hero, why choose us, services, portfolio/works, how we start (steps), contact — apparently a services/company site (chair-related imagery mentioned).
- User communicates in Arabic (Egyptian dialect); responses should be in Arabic.

## Brand personality & voice

- Friendly, direct Egyptian Arabic support style.

## Visual design & UX direction

- Scroll-reveal animations are a desired pattern: sections below the hero fade/slide up when entering viewport, with staggered per-item reveal inside sections.
- Trigger reveal slightly before element reaches viewport center; fast-scroll guard ensures visible sections never stay hidden.

## Decisions, constraints & rationale

- Static HTML project, no backend; Vite added for preview/build, with `admin.html` as an additional build entry.

## Open questions & assumptions

- Admin panel functionality and access control still unclear; assume no backend auth/data storage yet.
- Animation speed/timing not yet confirmed by user; may need tuning.