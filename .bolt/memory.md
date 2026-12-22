# Project memory

## Product intent & audience

- Static multi-page website: main page (`index.html`) and admin panel (`admin.html`), with plain CSS and JS files.
- User communicates in Arabic (Egyptian dialect); responses should be in Arabic.

## Brand personality & voice

- Not yet inferred beyond user-facing tone: friendly, direct Arabic support style.

## Visual design & UX direction

- No specific design system yet; plain HTML/CSS/JS structure with a dedicated admin page.

## Decisions, constraints & rationale

- Project is static HTML files with no backend server; preview was unavailable because no run command existed.
- Added Vite as a lightweight dev server/build tool to make the project previewable; build verified successful.
- Configured Vite to include `admin.html` as an additional entry so the admin panel is bundled on deploy.

## Open questions & assumptions

- Assume no authentication or data storage yet; admin panel's functionality and access control are unclear and worth confirming.