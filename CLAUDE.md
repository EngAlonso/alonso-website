# Project Workflow Rules

## Skill Usage (Phased & Smart)
- You can use multiple skills for a task, **but apply them sequentially in phases** rather than loading more than 2 heavy skills in the exact same turn:
  - **Phase 1 (Build & Content):** Activate `frontend-design` (and `humanizer` if writing copy) to build the section.
  - **Phase 2 (Polish & Audit):** Once built, activate `impeccable` or `code-review` to refine quality.
- Always state which skill(s) you are currently using at the start of your reply.

## Context Protection (Crucial)
- **NEVER** read full files (`index.html`, `style.css`, `main.js`) in one go. Always read specific sections or line ranges (max 150 lines per read) to avoid `Autocompact thrashing`.
- Work on one website section at a time (e.g., Header first, then Hero, etc.).

## Git & Deployment
- After completing any code edit or file change requested by the user, immediately run:
  `git add . && git commit -m "chore: update website" && git push`
- Always push changes to GitHub automatically without waiting for the user to ask.
