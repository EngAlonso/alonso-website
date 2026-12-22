# Project memory

## Product intent & audience

- Static multi-page Arabic marketing website (Egyptian audience): main landing page (`index.html`) plus admin panel (`admin.html`), plain CSS/JS with Vite as dev server/build tool.
- Landing page sections include hero, dive-showcase (post-hero), why choose us, services, portfolio/works, how we start (steps), contact — appears to be a services/company site (chair-related imagery mentioned).
- User communicates in Arabic (Egyptian dialect); responses should be in Arabic.

## Brand personality & voice

- Friendly, direct Egyptian Arabic support style.

## Visual design & UX direction

- Scroll-reveal animations desired: sections below the hero fade/slide up on viewport entry, with staggered per-item reveal; trigger slightly before element reaches center, with fast-scroll guard.
- Dive-showcase section (right after hero) shows a full mock website/system ("ALONSO ERP") pinned in background; scrolling drives a zoom-into-details effect — signature interaction the user explicitly wanted.
- Zoom behavior implemented: strong scale (up to ~1.65 desktop, more on mobile), with the "camera" panning progressively to different detail regions (dashboard/charts → code area → invoices/alerts → control/sync) across 4 phases (interface, code, security, control).

## Decisions, constraints & rationale

- Static HTML project, no backend; Vite for preview/build, `admin.html` as additional build entry.
- Kept existing dive-showcase section rather than rebuilding; only strengthened zoom depth and added camera movement.

## Open questions & assumptions

- Admin panel functionality and access control still unclear; assume no backend auth/data storage yet.
- Animation timing not yet user-confirmed: zoom depth/pace and camera target positions may need tuning per user feedback.