# Sekai Chat

## What This Is

A frontend mockup/prototype for a C2C NSFW webapp where illustrators upload certified IP anime 2D characters and users interact with AI-powered characters (moving, talking) with OnlyFans-style monetization. This project is the visual reference that a dev agency will use to build the real application — no actual backend or functionality, just pixel-perfect UI flows.

## Core Value

A complete, polished frontend mockup that a dev agency can reference to build the exact look and feel of the Sekai Chat platform — covering both creator and user experiences end-to-end.

## Requirements

### Validated

(None yet — ship to validate)

### Active

**Landing Page (Feedback 2 & 3):**
- [ ] User→Creator nav order, C2C marketplace hero messaging, shop nav, social proof numbers
- [ ] Login/account creation screen, user-focused entry (creators via MyPage)

**User Flow:**
- [ ] Character browse grid with creator name, attribute tags, play/view counts, likes, comments, custom thumbnails
- [ ] Character profile detail, pricing tiers, payment gate mock
- [ ] Center-aligned chat layout (novel game style): character centerpiece, input below, voice-style text, toggleable log
- [ ] Chat social features: profile modal, favorites, shop link, like/comment

**Creator Flow:**
- [ ] Dashboard: KPI summary at top, per-character graphs, publish status (draft/public/limited), sort/filter, test→edit order
- [ ] Upload: image-first layout, multi-image grid, guideline consent, required tags, pricing
- [ ] Per-character analytics with graphs and earnings breakdown

**Foundation:**
- [ ] Dark theme, responsive layouts, real character images/video, age gate

### Out of Scope

- Backend/API — This is a frontend-only mockup
- Real AI integration — No actual AI chat functionality
- Real payment processing — Mock payment flow only
- User authentication — No real auth, just UI screens
- Database/storage — No data persistence needed

## Context

- Existing Next.js + Tailwind CSS project (brownfield)
- Design references: OnlyFans (creator dashboard, monetization flow), Pornhub (creator page layout), Character.AI (chat interaction feel)
- Mixed aesthetic: adult platform dark theme layout + modern AI chat interaction feel
- Three rounds of stakeholder feedback integrated (Iguchi, Komine, Hashimoto) — see `.planning/feedback/`
- Komine: C2C marketplace identity must be visible (shop nav, social proof, User→Creator order, monetization teaser)
- Komine: Center-aligned chat layout (novel game style) to reduce eye movement, voice-style text
- Hashimoto: User-focused entry, login/account screen, attribute tags, likes/comments, creator name on cards
- Hashimoto: Chat input below character, toggleable log, publish status 3-tier
- Character display: center-aligned with character as visual centerpiece, input below
- Multi-image upload: UI must make it immediately obvious that multiple images/sketches can be uploaded

## Constraints

- **Tech stack**: Next.js + Tailwind CSS (existing project)
- **Scope**: Frontend mockup only — no real functionality
- **Purpose**: Dev agency reference — must be production-quality visual fidelity
- **Responsive**: Desktop and mobile layouts both critical

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Frontend-only mockup | Dev agency needs visual reference, not working prototype | — Pending |
| OnlyFans + Pornhub + Character.AI hybrid design | Mix of adult platform layout with AI chat interaction feel | — Pending |
| Center-aligned chat layout | Novel game style — input below character, reduces L-R eye movement (revised from eroge sidebar per Komine/Hashimoto feedback) | — Pending |
| Click-through payment mock | Shows payment UI, user clicks pay and proceeds to chat | — Pending |

---
*Last updated: 2026-03-10 after v1 revision (3 stakeholder feedbacks integrated)*
