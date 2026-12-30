# Codex working agreement
- Read PRODUCT, ROADMAP and relevant GENERATOR-SPEC sections before changes. Do not load every document for every task.
- User is product owner. Ask only for blocking decisions; report assumptions and trade-offs. No multi-agent orchestration required.
- React + Vite + TypeScript strict + CSS/SCSS, desktop-first static web; useState/useReducer and LocalStorage; no login, server, AI API, analytics or cloud sync by default.
- Keep generation pure, seeded, deterministic; separate content, presentation, layout and export. Never silently relax constraints.
- Implement one vertical slice at a time with user-led manual functional testing and actual browser print verification. Automated tests are deferred until the user requests them. Continue TypeScript build and ESLint checks.
- Use existing dependencies where possible; check license and compatibility before adding packages/assets. No copied competitor artwork.
- Update only affected docs and STATUS.md; report files changed, tests run, unresolved issues, next step. Do not rewrite entire docs or initialize project until requested.
