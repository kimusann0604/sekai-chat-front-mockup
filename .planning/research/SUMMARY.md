# Project Research Summary

**Project:** Sekai Chat — Frontend Mockup
**Domain:** C2C NSFW anime character interaction platform (frontend mockup for dev agency handoff)
**Researched:** 2026-03-10
**Confidence:** HIGH

## Executive Summary

Sekai Chat is a frontend mockup of a C2C platform where illustrators upload anime characters and users pay to interact with them via an immersive eroge-style chat interface. The platform sits at the intersection of OnlyFans (creator monetization model), Character.AI (character interaction), and SillyTavern VN mode (large-character-area chat layout). Research confirms this is a well-trodden product category with established design conventions: dark theme is universal, the eroge layout (70% character area, 30% chat sidebar on desktop) is the industry standard, and hard paywalls before chat access are the norm across every comparable platform. The existing codebase is a functional Next.js 14 App Router scaffold — this is a brownfield extension project, not a greenfield build.

The recommended approach is to stay strictly on the existing stack (Next.js 14, Tailwind v3, framer-motion v11) and add only what is needed: shadcn/ui for component primitives, Recharts via shadcn/ui Chart for KPI graphs, react-dropzone for the multi-image upload UI, and react-hook-form + zod for the creator form. The primary objective is producing a high-fidelity visual spec the dev agency can use as authoritative reference — which means all screens must be walkable end-to-end and every design decision (dark theme, character area proportions, payment flow transition, multi-image upload grid) must be unambiguous in the mockup itself.

The key risks are all about communication to the dev agency, not technical implementation. Five of the eight critical pitfalls describe scenarios where the mockup's visual choices send the wrong signal: a light-themed UI contradicting a dark platform spec, a 192px character area failing to show the immersive eroge aesthetic, a single-file upload widget that does not communicate multi-image intent, a dead-end payment page with no post-payment flow, and a KPI dashboard with no agreed metric definitions. None of these are hard engineering problems — they are scope-and-clarity problems that must be solved before any feature work starts on their respective phases.

---

## Key Findings

### Recommended Stack

The existing project already provides the right foundation. Do not upgrade Next.js to 15 or Tailwind to v4 during this mockup — both upgrades introduce breaking changes with no mockup-value benefit. The additions required are all lightweight and Tailwind-compatible.

shadcn/ui is the correct component library choice: it generates code you own, is built on Radix UI (full accessibility), and uses Tailwind for all styling — zero paradigm shift. For charts, shadcn/ui's Chart component wraps Recharts with project CSS variable theming, avoiding any dark mode integration work. For state that needs to cross page navigations (mock session, payment status), Zustand at ~1KB is sufficient — though the ARCHITECTURE.md note is correct that per-page `useEffect + useState` is the baseline and global state should only be added when the demo flow demands it.

**Core technologies:**
- Next.js 14 + React 18: Keep existing — do not upgrade
- Tailwind CSS v3: Keep existing — do not upgrade to v4
- framer-motion v11: Keep existing — use for event-driven transitions (AnimatePresence, layout animations), not for replacing existing CSS idle animations (sway, blink, talk)
- shadcn/ui (CLI v4): Add — component primitives (buttons, cards, dialogs, tabs, badges, tooltips)
- Recharts via shadcn/ui Chart: Add — KPI dashboard area/bar/line charts with automatic dark mode theming
- react-dropzone v15: Add — multi-image upload zone primitive for creator character upload form
- react-hook-form v7 + zod v3: Add — character creation form (replaces fragile useState-per-field pattern in CreatorForm.tsx)
- next-themes v0.4: Add — dark mode class injection without hydration flash
- lucide-react v0.577: Add — icon system (tree-shakable, aligned with shadcn defaults)
- Zustand v5: Add conditionally — cross-page mock session state if payment-to-chat flow requires it

### Expected Features

The platform has two user roles (creator and end-user) with distinct but equally important screen inventories. Research confirms 8 must-have screens plus 2 should-have screens. The chat interaction page is the signature product screen and should be built first to establish the visual benchmark all other screens reference.

**Must have (table stakes):**
- Character browse/discovery page — dark-themed grid, personality preview, tags; expected on every AI character platform
- Character profile page — bio, sample images, tags, creator attribution, pricing tiers, CTA; the decision screen before payment
- Payment/unlock gate page — tiered pricing display (basic + premium), single CTA, mock click-through flow; hard paywall before chat is the universal pattern
- Chat interaction page (desktop) — eroge/VN layout: ~50-70% character animation area left, chat panel right; this is the product's primary differentiator
- Chat interaction page (mobile) — character area top (~60dvh minimum), scrollable chat below, input pinned at bottom
- Creator character upload form — multi-image drag-and-drop zone (3-6 visible upload slots), name/personality/backstory fields, pricing settings
- Creator KPI dashboard — aggregate stat cards (revenue, fans, conversations) + per-character impression/conversation charts
- Character list/management view — creator's own characters with status, stats, edit/delete actions

**Should have (differentiators):**
- Full-bleed video/animation character display — replace static image with `<video autoPlay loop muted playsInline>` for characters with video assets; the eroge "moving character" aesthetic
- Character personality preview in browse grid — tagline + mood tags visible before clicking in; discoverability signal
- Creator IP certification badge — trust signal on character cards; novel differentiator with no direct market precedent
- Multi-image upload with numbered pose slots — labeled zones (standing pose, close-up, full body) communicate illustrator workflow intent explicitly
- Tiered pricing display on character profile — show free preview vs. paid access tier side-by-side (OnlyFans model)
- Age verification / content warning gate — first screen users see; sets platform tone; legal convention; must use established dark theme

**Defer (v2+):**
- Working AI chat responses — anti-feature for mockup; show static bubbles + "AI typing..." placeholder only
- Real payment processing (Stripe, card entry forms) — single CTA button navigating to chat is sufficient
- User authentication (login/signup screens) — explicitly out of scope per PROJECT.md
- Admin/moderation panel, notification system, payout settings, live streaming, social feed

### Architecture Approach

The codebase already has the correct two-role route structure (`/creator/*` and `/user/*`) with 8 existing pages. Four new pages must be added: `user/character/[id]`, `user/payment/[id]`, `creator/analytics/[id]`, and an age gate at `/` or a new `/welcome` route. Six new components must be built: `MultiImageUpload`, `PaymentWall`, `CharacterProfile`, `KPIDashboard`, `KPIChart`, and `ChatSidebar` (refactored from `ChatInterface` for mobile). A new `src/lib/mockData.ts` file provides static KPI numbers, pricing tiers, and payment state — it should not be embedded in `api.ts` since it serves mockup-only concerns.

**Major components:**
1. `ChatInterface` (extend existing) — eroge split layout; fix mobile character height from h-48 to h-[60dvh]; extract `ChatSidebar` for independent mobile control
2. `MultiImageUpload` (new) — replaces single-file input in `CreatorForm.tsx`; renders 3-6 visible upload slots with thumbnails and drag-target zone
3. `KPIDashboard` + `KPIChart` (new) — aggregate stat cards + Recharts area/bar charts for impressions, conversations, revenue; consumes `mockData.ts`
4. `PaymentWall` (new) — tiered pricing display with mock 3-screen flow (paywall -> processing -> success); navigates to `/user/chat/[id]`
5. `CharacterProfile` (new) — character bio, image gallery from multi-upload, tags, pricing CTA; used by `user/character/[id]`
6. `src/lib/mockData.ts` (new) — static source of truth for chart data, pricing tiers, payment state; must contain 8-10 varied character entries including edge cases

The existing `api.ts` fetch-with-fallback pattern must be preserved. All pages stay `'use client'`. i18n uses the existing `useI18n()` hook — do not introduce next-intl or react-i18next.

### Critical Pitfalls

1. **Light theme masquerading as a dark platform** — The current codebase uses `bg-white` and `bg-gray-50` throughout despite a dark reference aesthetic. Fix globally in `layout.tsx` as Phase 1, before any feature work. Set `darkMode: 'class'` in tailwind.config, install next-themes, apply deep dark base (`#0d0d14` range) globally.

2. **Character area too small on mobile** — `ChatInterface.tsx` currently sets `h-48` (192px) for the character panel on mobile. This must be `h-[60dvh]` minimum. The character animation IS the product; treating it as secondary on mobile kills the eroge aesthetic and misleads the agency.

3. **Single-image upload UI does not communicate multi-image intent** — The current `CreatorForm.tsx` single file input must be replaced with a grid of 3-6 numbered upload slots with labeled pose types, thumbnail previews, and an "add more" affordance. This is explicitly flagged in PROJECT.md as a requirement.

4. **Dead-end payment page** — A static payment screen with a non-functional button gives the agency no spec for the post-payment UX. Must build a 3-screen sequence: (1) paywall/pricing, (2) processing state (spinner on CTA), (3) success/transition before entering chat.

5. **Hardcoded Japanese strings outside i18n system** — `CreatorForm.tsx` and `api.ts` contain hardcoded Japanese text and `alert()` calls that bypass `lib/i18n.ts`. Every Japanese string must live in `i18n.ts`. Run a grep pass before each phase handoff.

6. **KPI dashboard with no agreed metric definitions** — Before building the analytics phase, define metric names, units, chart types, and time granularity. The mockup must include: overview stats, per-character drill-down, empty state, and 30/90-day toggle.

7. **Aspect ratio collapse on character display** — `CharacterAnimation.tsx` uses `fill` mode in a flex chain; `h-full` can resolve to zero at certain viewport sizes. Set explicit `aspect-[3/4]` on the character container instead of relying on `h-full` propagation.

8. **Missing age verification/content warning screen** — Adult platforms are legally expected to show a content gate. Build this as the first user-visible screen in the foundation phase. It must use the established dark theme.

---

## Implications for Roadmap

Based on combined research, the build order has clear dependency tiers. Foundation work (dark theme, design system, mock data) must come first because every other phase depends on it. The chat interaction page should be the first feature built because it is the product's signature screen and defines the visual benchmark. Creator-facing screens can be built in parallel once the foundation is established.

### Phase 1: Foundation and Design System

**Rationale:** All 8 critical pitfalls that affect every screen (dark theme, i18n, mock data shape) must be resolved before any feature screen is built. The agency's first impression of the mockup depends on this. A light-themed foundation cannot be patched screen by screen.
**Delivers:** Dark theme globally applied, shadcn/ui initialized, next-themes wired to layout.tsx, tailwind.config updated with `darkMode: 'class'`, `src/lib/mockData.ts` created with 8-10 varied character entries, age gate / content warning screen, tailwind.config cleanup (remove unused `pages/` glob)
**Addresses:** Browse page, character cards (will look correct immediately), age gate screen
**Avoids:** Pitfall 1 (light theme), Pitfall 4 (thin mock data), Pitfall 8 (hardcoded Japanese — establish rule now), Pitfall 14 (metadata title), Pitfall 15 (tailwind config noise)

### Phase 2: Chat Interaction Page (Desktop + Mobile)

**Rationale:** This is the product's signature screen and the hardest layout to get right. Building it first establishes the visual benchmark the dev agency needs to see. Desktop and mobile are the same component at different breakpoints — build together.
**Delivers:** `ChatInterface.tsx` extended with correct eroge split layout (50% character area desktop), mobile fix from `h-48` to `h-[60dvh]`, `ChatSidebar` extracted for independent mobile scroll, character area with `aspect-[3/4]` constraint, framer-motion `AnimatePresence` for message entrance animations, static chat bubbles with "AI typing..." placeholder
**Uses:** framer-motion v11 (existing), next-themes dark mode (Phase 1), character video/image display via `<video>` fallback
**Implements:** Chat/Immersive page layout pattern from ARCHITECTURE.md
**Avoids:** Pitfall 2 (character area too small on mobile), Pitfall 7 (aspect ratio collapse), Pitfall 12 (document animation intent with inline comments)

### Phase 3: User Discovery Flow (Browse + Character Profile + Payment Gate)

**Rationale:** This is the end-to-end user journey. Browse -> Character Profile -> Payment Gate -> Chat is the core conversion funnel. All three screens depend on the chat page existing (Phase 2) to close the loop. Build in dependency order within the phase.
**Delivers:** `user/page.tsx` enhanced with dark-theme character grid and personality preview cards, `user/character/[id]/page.tsx` new (bio, image gallery, tags, pricing tiers, CTA), `user/payment/[id]/page.tsx` new (3-screen payment flow: paywall, processing spinner, success transition), navigable end-to-end from browse to chat
**Uses:** shadcn/ui (card, badge, tabs, dialog), mockData.ts pricing tiers, PaymentWall component
**Implements:** Payment Wall layout and Character Profile layout from ARCHITECTURE.md
**Avoids:** Pitfall 5 (dead-end payment page — must be 3-screen walkable flow), Pitfall 4 (stress-test with varied mock character data)

### Phase 4: Creator Upload Form (Multi-Image)

**Rationale:** The multi-image upload UI is a standalone component that replaces the existing single-file input. It has no dependencies on Phase 3 user screens and can be built in parallel, but creator-facing work is lower priority than the core user funnel.
**Delivers:** `MultiImageUpload` component with 3-6 numbered upload slots, drag-and-drop zone via react-dropzone, thumbnail grid with remove buttons, labeled pose type hints, replace single-file input in `CreatorForm.tsx`, react-hook-form + zod wired to form
**Uses:** react-dropzone v15, react-hook-form v7 + zod v3, framer-motion for upload state transitions
**Implements:** MultiImageUpload component from ARCHITECTURE.md
**Avoids:** Pitfall 3 (single-image UI misleads agency — grid of slots is mandatory), Pitfall 10 (pre-populate mock data so flow works without relying on created state)

### Phase 5: Creator KPI Dashboard and Analytics

**Rationale:** Dashboard requires prior stakeholder agreement on metric names, chart types, and time granularity before implementation starts. This is called out in Pitfall 6 as the most likely cause of full redesign. Build after the user funnel is stable (Phase 3) so the overall design language is established.
**Delivers:** `creator/page.tsx` enhanced with aggregate KPI stat cards (total revenue, active fans, this-month revenue, avg conversations/fan), inline impression/conversation counts on character cards, `creator/analytics/[id]/page.tsx` new (per-character deep-dive with AreaChart + BarChart, 30/90-day toggle, empty state), `KPIDashboard` and `KPIChart` components
**Uses:** Recharts via shadcn/ui Chart component, mockData.ts KPI arrays (30+ data points, realistic spikes/zeroes), lucide-react icons for stat card glyphs
**Implements:** KPI Dashboard layout from ARCHITECTURE.md
**Avoids:** Pitfall 6 (require metric definition sign-off before building), Pitfall 4 (chart data must have 90-day range with edge cases)

### Phase 6: Polish, Audit, and Handoff Prep

**Rationale:** A final pass ensures consistency across all screens and addresses the smaller pitfalls before the mockup is handed to the dev agency.
**Delivers:** Full dark theme audit across all pages (verify no `bg-white` or `bg-gray-50` survivors), i18n audit (grep for Japanese strings outside `lib/i18n.ts`, replace hardcoded strings and `alert()` calls), animation documentation inline comments, character video display upgrade (replace `CharacterAnimation.tsx` static image with `<video>` where assets exist), `TECH-NOTES.md` noting Next.js 14 vs. 15 patterns, creator character edit form (same as upload form, pre-populated — low marginal effort)
**Avoids:** Pitfall 8 (hardcoded Japanese), Pitfall 9 (add RSC comment annotations on client-only pages), Pitfall 12 (animation comments), Pitfall 13 (Next.js version note), Pitfall 14 (metadata title neutralized before staging deploy)

### Phase Ordering Rationale

- Foundation must be Phase 1 because dark theme and mock data are prerequisites for every other screen; building features first on a light theme means fixing them twice.
- Chat page is Phase 2 because it is the product's identity; getting it right early lets all subsequent screens reference it as a visual benchmark.
- User flow (Phase 3) before creator flow (Phase 4) because the dev agency's primary concern is the end-user experience; creator screens are important but secondary in the first pass.
- KPI dashboard is Phase 5 because it requires stakeholder metric sign-off and has no upstream dependencies on the user flow.
- Polish is last because you cannot audit what doesn't exist yet.

### Research Flags

Phases that have well-documented patterns and do not need deeper research during planning:
- **Phase 1 (Foundation):** shadcn/ui init and next-themes setup are standard, well-documented
- **Phase 2 (Chat page):** Layout patterns are directly observed across reference platforms; framer-motion integration is established
- **Phase 4 (Upload form):** react-dropzone hook API is simple and well-documented; react-hook-form + zod is the 2025 standard

Phases likely needing task-level research during planning:
- **Phase 3 (Payment flow):** The 3-screen payment -> success -> chat transition is a UX design decision, not a code question. Needs stakeholder agreement on what the transition looks like (animation style, success message language, timing) before implementation.
- **Phase 5 (KPI dashboard):** REQUIRES stakeholder sign-off on metric definitions (names, units, chart types, time granularity) before any UI work begins. This is Pitfall 6. Do not skip.

---

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | Existing stack is directly inspected; additions are well-documented with strong community precedent. Only Zustand necessity is MEDIUM — depends on whether payment flow needs cross-page state. |
| Features | HIGH | Reference platforms (OnlyFans, Character.AI, CrushOn AI, SillyTavern) are directly observed; eroge layout and hard paywall patterns are confirmed across multiple sources. IP certification badge is LOW confidence (novel concept, no market precedent). |
| Architecture | HIGH | Based on direct codebase inspection of all src/ files. Dependency graph is derived from actual component usage, not inference. |
| Pitfalls | HIGH | Pitfalls 1-3 and 7-8 are directly observed in the existing codebase. Pitfalls 4-6 are derived from project requirements + reference platform analysis. All are actionable with specific prevention strategies. |

**Overall confidence:** HIGH

### Gaps to Address

- **Payment transition UX:** What does the post-payment success state look like? Confetti? Character entrance animation? Loading spinner then immediate chat? This is a stakeholder UX decision, not researchable. Must be defined before Phase 3 payment gate is built.
- **KPI metric definitions:** Which metrics are primary (revenue vs. conversations vs. impressions)? What is the time granularity (daily, weekly)? What is the empty-state message for new creators? Must be defined by stakeholder before Phase 5 dashboard is built.
- **Character video asset availability:** The stack recommends `<video>` as the character display upgrade, but this depends on video files existing in `public/characters/`. If only static images exist, `CharacterAnimation.tsx` stays as-is. Confirm asset availability before Phase 6 video upgrade.
- **IP certification badge design:** Flagged as a differentiator but has no market precedent. Needs visual design direction (icon, placement, label text) before it can be mockuped. Can defer to Phase 6 polish or mark as out-of-scope for this mockup.

---

## Sources

### Primary (HIGH confidence — direct codebase inspection)
- `/src/app/`, `/src/components/`, `/src/lib/api.ts`, `/tailwind.config.js` — read 2026-03-10
- shadcn/ui changelog and charts docs: https://ui.shadcn.com/docs/changelog
- Next.js App Router docs: https://nextjs.org/docs/app
- next-themes GitHub: https://github.com/pacocoursey/next-themes
- react-dropzone docs: https://react-dropzone.js.org/

### Secondary (MEDIUM confidence — multiple sources agree)
- OnlyFans creator analytics pattern: Supercreator, SirenCY, Olys AI guides
- Eroge/VN layout pattern: SillyTavern VN mode docs, AiVerse, Mel AI, Rolemantic AI
- Payment gate pattern: CrushOn AI, Candy AI, Tipsy Chat — all use hard paywall
- Character.AI + Janitor AI card fields: multiple creation guides
- Recharts vs Chart.js vs Tremor npm trends: npmtrends.com

### Tertiary (LOW confidence — inference or limited sources)
- IP certification badge as differentiator — derived from project context; no direct market precedent found
- Multi-image upload for illustrators — inferred from PROJECT.md requirements + general creative platform patterns; not directly observed on reference NSFW platforms
- Mobile haptic micro-interactions — flagged as differentiator but out of scope; no specific research done

---
*Research completed: 2026-03-10*
*Ready for roadmap: yes*
