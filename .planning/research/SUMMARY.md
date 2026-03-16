# Project Research Summary

**Project:** Sekai Chat — Hashimoto v3 Feature Implementation (v1.2 UI/UX Overhaul)
**Domain:** C2C anime character AI chat platform — brownfield feature addition to existing Next.js 14 app
**Researched:** 2026-03-16
**Confidence:** HIGH (based on direct codebase audit + reference platform analysis)

## Executive Summary

This milestone delivers the v1.2 UI/UX overhaul requested by reviewer Hashimoto, the highest-priority reviewer in the feedback pipeline. The scope is a brownfield addition to a fully functional Next.js 14 mockup: introducing a left sidebar navigation (YouTube/FANZA/Candy AI style), moving the search bar to the top with unified character/creator/tag search, overhauling the chat page for full immersion (no header, floating skeleton-style buttons), adding a comprehensive profile page, and creating a new public creator page. Reference platforms are YouTube (sidebar, search UX), Character.AI (unified search, tags), FANZA (creator circle pages), and OnlyFans (creator profiles).

The recommended approach treats this as a **layout-first, content-second** implementation. The left sidebar creates a fundamentally different spatial model for the entire application — every other feature either depends on it or must coexist with it. The single highest-risk decision is navigation architecture: adding a sidebar to a codebase with GlobalNav (top) + MobileTabBar (bottom) creates a triple-navigation conflict that must be pre-empted by restructuring navigation hierarchy before writing any sidebar code. On desktop, the top bar becomes a utility bar (logo + search + avatar only) and all nav links migrate to the sidebar. On mobile, the bottom tab bar remains primary and the sidebar becomes a drawer overlay.

The implementation requires only 2 new npm packages (nuqs for URL search state, lucide-react for icons) and can complete in approximately 6-10 developer days across 6 phases. The existing Tailwind CSS 3.4 + framer-motion 11.18 stack handles all animation requirements. The most dangerous pitfalls are architectural: the `/creator` route namespace collision between Creator Studio and the new public creator page, the literal misreading of "remove chat header" that would destroy critical action access, and the genre-to-tag filter migration that breaks existing AND-logic filtering behavior.

---

## Key Findings

### Recommended Stack

The existing stack requires minimal additions. Next.js 14.2.35, React 18.3.1, TypeScript 5, Tailwind CSS 3.4.19, and framer-motion 11.18.2 are all confirmed installed and sufficient for all new features. **Do not upgrade** any existing package — specifically, do not upgrade Tailwind to v4 and do not upgrade Next.js.

Add exactly 2 new packages:
- **nuqs ^2.8.9** — Type-safe URL query state management for the unified search bar; replaces 5 separate `useState` calls with `useQueryState` calls that persist to the URL, enabling Hashimoto's bookmarkable search condition requirement. Confirmed compatible with Next.js 14.2.35. Requires `NuqsAdapter` in `Providers.tsx`.
- **lucide-react ^0.577.0** — Icon library for the new sidebar and UI elements; the codebase has 221 inline SVGs across 24 files (already unmaintainable), and the sidebar requires 8-10 consistently styled icons with active/inactive state variants. Do NOT migrate existing inline SVGs — use lucide-react only for new components.

Everything else (sidebar animation, collapsible panels, carousel auto-slide, skeleton buttons, chat headerless layout, profile tabs, creator pages) is achievable with the existing stack. Do NOT install embla-carousel, @radix-ui/react-collapsible, @radix-ui/react-tabs, or shadcn/ui for this milestone.

**Core technologies:**
- Next.js 14.2.35: App Router, dynamic routes for creator/ranking pages — keep, do not upgrade
- Tailwind CSS 3.4.19: sidebar layout, skeleton button styles, responsive breakpoints — keep, do not upgrade
- framer-motion 11.18.2: sidebar collapse animation, collapsible panels (AnimatePresence) — already installed, sufficient
- nuqs ^2.8.9: URL-synced search state for bookmarkable search — ADD
- lucide-react ^0.577.0: consistent icon system for new components — ADD

### Expected Features

**Must have (table stakes — Hashimoto explicitly required):**
- Left sidebar menu, collapsible to icon rail on desktop, drawer overlay on mobile
- Prominent unified search bar in the header (characters + creators + tags from one bar)
- Move "Recent Chats" from homepage into sidebar
- Dedicated `/ranking` page; homepage carousel replaced with ad banners
- Remove genre tabs; promote tag chips as primary filter mechanism
- Remove tagline/free text from character cards
- Prioritize recently-updated characters as default sort
- Hide CreateCharacterFAB for non-logged-in users
- Chat page: remove opaque header, replace with floating skeleton-style overlay buttons
- Collapsible character intro below chat (default: collapsed)
- Comments/character-intro toggle section below chat
- Comprehensive profile page with 8 sections: basic info, login info, credit card, creator settings, service usage, chat history, comment history, purchase history
- Public creator page at new route (FANZA circle page style, character grid + follow button)

**Should have (competitive differentiators, implement if time allows):**
- Search autocomplete dropdown with mixed result types (characters, creators, tags in sections)
- URL-bookmarkable search conditions (partially delivered via nuqs)
- Creator page analytics teaser (total characters, views, average rating)
- Sidebar keyboard shortcut (/ focuses search, Cmd+B toggles sidebar)
- Recently-updated characters quick section in sidebar

**Defer to v2+:**
- Detailed tag/sort refinement UI (Hashimoto explicitly deferred)
- Fan rank system redesign (Hashimoto deferred; needs separate design discussion)
- Creator-to-user conversion flow (Hashimoto deferred)
- In-platform points/virtual currency
- Dark mode
- Real-time notification system

### Architecture Approach

The core architectural pattern for v1.2 is the **AppShell component with pathname detection**. Rather than restructuring existing pages into Next.js route groups (which would require moving all 10+ page files and create destructive churn), a single `AppShell` client component reads `usePathname()` and conditionally renders navigation elements (GlobalNav, LeftSidebar, MobileTabBar, FAB) based on route patterns. Chat routes (`/user/chat/*`) go fully headerless. Browse/discovery routes (`/`, `/ranking`, `/c/*`) get the full sidebar. Other routes (`/creator/*`, `/mypage`, `/shop`) get standard nav without sidebar. The root `layout.tsx` is simplified to delegate all conditional rendering to AppShell.

New routes required: `/ranking` (dedicated ranking page), `/c/[creatorSlug]` (public creator page — note: NOT `/creator/[id]` due to route collision with Creator Studio), and `/profile` (comprehensive profile page that may eventually replace `/mypage`).

**Major components:**
1. **AppShell** (`src/components/AppShell.tsx`) — route-aware layout orchestrator; conditionally renders GlobalNav, LeftSidebar, MobileTabBar, FAB based on `usePathname()`
2. **LeftSidebar** (`src/components/LeftSidebar.tsx`) — desktop fixed sidebar (w-64/w-16 collapse) + mobile drawer overlay; reads favorites and recent chats from localStorage
3. **FloatingChatActions** (`src/components/FloatingChatActions.tsx`) — ghost/skeleton-styled overlay buttons replacing the removed chat header
4. **CharacterInfoPanel + CommentPanel** — mutually exclusive collapsible panels below chat viewport, toggled by tab bar
5. **AdBanner** (`src/components/AdBanner.tsx`) — auto-sliding promotional carousel replacing FeaturedCarousel on homepage
6. **TagFilter** (`src/components/TagFilter.tsx`) — replaces the GENRE_TABS system

Search state moves from React `useState` to URL params (via nuqs). Favorites and recent chat history stay in localStorage (existing pattern) and are read directly by LeftSidebar via custom events (`window.dispatchEvent(new Event('favorites-updated'))`) — no new context required.

### Critical Pitfalls

1. **Triple navigation conflict (GlobalNav + Sidebar + MobileTabBar)** — Restructure nav hierarchy BEFORE building sidebar. Desktop: GlobalNav becomes utility bar (logo + search + avatar only), all nav links move to sidebar. Mobile: MobileTabBar stays primary, sidebar becomes hamburger drawer. Define a "Navigation target | Desktop location | Mobile location" table before any code.

2. **Chat header removal destroys action access** — "Remove header" does NOT mean remove buttons. Every action currently in the header (back, profile, favorite, like, comment, shop) must be relocated as floating skeleton-style overlay buttons BEFORE the header element is removed. Treat this as "relocate actions," not "remove header."

3. **Route collision: `/creator` namespace** — The existing `/creator` route is Creator Studio (authenticated tool). The new public creator page MUST use a different prefix: `/c/[creatorSlug]`. Using `/creator/[id]` causes active-state logic errors in both GlobalNav and MobileTabBar, and collides with existing sub-routes like `/creator/upload`.

4. **Genre-to-tag migration breaks filter behavior** — Current genre tabs use OR logic (a genre groups related tags). Current tag chips use AND logic. Removing genres and promoting individual tag chips without changing filter logic means selecting 2 tags returns far fewer results than selecting 1 genre previously did. Must change tag filter logic from AND to OR, or implement tag suggestions in the search dropdown instead of standalone filter chips.

5. **Profile page information overload** — Hashimoto's 8+ sections stacked on top of the existing 8-section MyPage creates an unusable monster page. Implement as a tabbed layout (Profile / Activity / Billing / Settings tabs) before adding any new sections.

---

## Implications for Roadmap

Based on research, suggested 6-phase structure mirroring the dependency graph identified in both ARCHITECTURE.md and FEATURES.md:

### Phase 1: Layout Foundation
**Rationale:** Every other feature either occupies the sidebar, assumes the new layout model, or must coexist with the sidebar's spatial impact. Building this first avoids retroactive padding/margin adjustments on every subsequent component. Critical pitfalls 1, 7, 9, and 13 all cluster here and share a dependency chain — nav restructure must precede search bar position, content width testing, and sidebar state persistence.
**Delivers:** AppShell component, LeftSidebar (desktop + mobile drawer), simplified GlobalNav (utility bar only), auth-gated FAB
**Addresses:** Left sidebar, Recent Chats in sidebar, Move nav links from top bar, FAB visibility fix
**Avoids:** Pitfall 1 (triple nav conflict), Pitfall 7 (content width at 1366px — test explicitly), Pitfall 9 (sidebar state persistence via localStorage), Pitfall 12 (FAB auth gate)
**Research flag:** NONE — well-documented AppShell + pathname detection pattern; framer-motion sidebar animation is straightforward

### Phase 2: Search Consolidation
**Rationale:** Hashimoto's stated top priority is the search bar placement. Once AppShell exists and GlobalNav is a utility bar, the search bar slots in naturally. URL-sync requirement (nuqs) must be set up here so homepage adopts it before Phase 3 further modifies homepage code. Genre-to-tag migration logic change must be co-designed with the search UX.
**Delivers:** Search bar embedded in GlobalNav, nuqs URL-synced search state, TagFilter component replacing GENRE_TABS, unified search UX
**Addresses:** Prominent search bar, Unified search (characters + creators + tags), Genre tabs removed, Bookmarkable search URLs
**Uses:** nuqs ^2.8.9 (new install), Next.js useSearchParams pattern
**Avoids:** Pitfall 4 (genre-to-tag filter logic — change to OR), Pitfall 5 (ambiguous unified results — implement result type sections), Pitfall 13 (search bar integrated into GlobalNav)
**Research flag:** NONE — nuqs integration is well-documented; filter logic change is straightforward

### Phase 3: Homepage Simplification
**Rationale:** With the sidebar absorbing "Recent Chats" and GlobalNav absorbing the search bar, the homepage content area is now clear for simplification. These are bounded visual changes within the content area that do not affect other pages.
**Delivers:** FeaturedCarousel replaced with AdBanner (auto-sliding), CharacterCard tagline removed, recently-updated sort as default, Recent Chats section removed from homepage body
**Addresses:** Ad banner carousel, Remove free text from character cards, Recently updated prioritization
**Avoids:** Pitfall 10 (sort confusion — enhance existing popular sort rather than adding a conflicting sort option), Pitfall 14 (double carousel — replace FeaturedCarousel, do not add alongside it)
**Research flag:** NONE — standard component refactor, no new patterns

### Phase 4: Chat Immersion Redesign
**Rationale:** The chat page is completely self-contained (uses its own header, not GlobalNav) and can proceed in parallel with Phases 2-3. Listed fourth because it is the largest single-page refactor (~600 lines new/restructured) and benefits from Phase 1's AppShell being in place (which handles the headerless route pattern for `/user/chat/*`). Chat pitfalls (2, 6, 11) must be co-designed and resolved together.
**Delivers:** FloatingChatActions (replacing removed header), CharacterInfoPanel (collapsible, default collapsed), CommentPanel (mutually exclusive with CharacterInfoPanel), tab toggle bar below chat
**Addresses:** Remove chat header, Skeleton overlay buttons, Collapsible character intro, Comments/intro toggle
**Avoids:** Pitfall 2 (header removal — implement as "relocate actions," not "remove"), Pitfall 6 (comment relocation — floating trigger + panel, not page-bottom dump), Pitfall 11 (floating button touch targets — 44px minimum, corner placement, auto-hide on inactivity)
**Research flag:** NONE — framer-motion AnimatePresence + floating overlay are well-documented patterns; existing chat log toggle button is already a working reference in the codebase

### Phase 5: New Pages
**Rationale:** New routes that add content without modifying existing functionality. All three can be built in any internal order. Profile page is highest priority (8 sections = most effort and most Hashimoto focus). Creator page enables the creator-follow feature that the sidebar's "Favorite Creators" section depends on. Route architecture for creator page (Pitfall 3) must be decided first.
**Delivers:** `/profile` page (tabbed, 8 sections), `/c/[creatorSlug]` public creator page (FANZA-style, character grid + follow), `/ranking` dedicated ranking page
**Addresses:** Comprehensive profile page (all 8 sections), Creator public page, Creator follow/favorite, Ranking dedicated page, Creator page link from character cards ("by CreatorName" becomes clickable)
**Avoids:** Pitfall 3 (route collision — use `/c/[slug]` NOT `/creator/[id]`), Pitfall 8 (profile overload — tab-based layout: Profile / Activity / Billing / Settings before adding sections)
**Research flag:** Profile tab grouping may need brief validation — see Gaps section

### Phase 6: Polish and Integration
**Rationale:** Cross-phase integration testing, responsive QA, and edge case handling. The sidebar width + content area layout at 1366px viewport (most common laptop resolution) needs explicit verification.
**Delivers:** Responsive testing across all modified pages, mobile sidebar drawer animation tuning, edge case handling (empty favorites, no recent chats, non-logged-in user flows)
**Avoids:** Pitfall 7 (verify 1366px and 1440px viewport widths explicitly after all phases complete)
**Research flag:** NONE

### Phase Ordering Rationale

- Phase 1 is a hard prerequisite: AppShell determines the spatial model that all other phases build within; no feature can be correctly positioned until the layout shell exists
- Phases 2 and 3 form the homepage track; Phase 4 is the chat track; both can proceed in parallel after Phase 1 since they touch completely different files
- Phase 5 (new pages) depends only on Phase 1 (AppShell) and can also proceed in parallel with Phases 2 and 4
- Phase 6 requires all previous phases complete
- Pitfall dependency chains from PITFALLS.md directly map to this phase ordering: nav restructure (1, 7, 9, 13) in Phase 1; search/filter (4, 5, 13) in Phase 2; chat (2, 6, 11) in Phase 4; new routes (3, 8) in Phase 5

### Research Flags

Phases likely needing deeper research during planning:
- **Phase 5 (Profile page):** The tab grouping for 8+ profile sections is not explicitly specified by Hashimoto. If stakeholder validation is needed before deciding which sections belong under Profile vs. Activity vs. Billing vs. Settings, run a `/gsd:research-phase` focused on settings page information architecture patterns. Recommended default grouping: Profile (basic info, login info), Activity (chat history, comment history), Billing (credit card, purchase history, service usage), Settings (creator settings, preferences).

Phases with standard patterns (skip research-phase):
- **Phase 1:** AppShell + pathname detection is a well-documented Next.js pattern; localStorage persistence for sidebar state is established in the codebase
- **Phase 2:** nuqs documentation is excellent; URL search state is canonical Next.js; filter logic change from AND to OR is a one-liner
- **Phase 3:** Pure component modification with no new patterns
- **Phase 4:** framer-motion AnimatePresence + floating overlay — both well-documented; existing chat log toggle button is working reference code in the codebase
- **Phase 6:** QA phase, no research needed

---

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | Direct npm verification of installed packages; nuqs and lucide-react confirmed compatible with Next.js 14.2.35 via official docs |
| Features | HIGH | Derived directly from Hashimoto v3 feedback file; reference platform analysis (YouTube, Character.AI) confirmed via official docs and help center articles |
| Architecture | HIGH | Based on full codebase read of all 30+ source files on 2026-03-16; patterns are Next.js App Router native, not speculative; specific line numbers cited throughout |
| Pitfalls | HIGH | Derived from direct codebase audit citing specific line numbers in actual source files; these are concrete code-level conflicts, not theoretical risks |

**Overall confidence: HIGH**

### Gaps to Address

- **FANZA circle page layout detail:** The public creator page (`/c/[creatorSlug]`) design is inferred from Hashimoto's reference + general marketplace patterns because FANZA could not be accessed directly for layout verification. Implementation should be validated against Hashimoto's expectation during Phase 5 before finalizing the creator page design.
- **Profile tab grouping:** Which of the 8 sections belong under which tab is not explicitly specified. A grouping decision is needed before Phase 5 begins. Recommended grouping above is a reasonable default but may need stakeholder confirmation.
- **Search autocomplete implementation:** FEATURES.md lists autocomplete as a differentiator (not table stakes). The dropdown approach (typed sections) vs. inline suggestions was not fully researched. If included, treat as a Phase 2 additive task that does not block core unified search delivery.
- **Mobile sidebar trigger placement:** Whether the hamburger icon lives in GlobalNav or replaces one of the MobileTabBar tabs is an open decision. Recommendation: add hamburger to GlobalNav's left side on mobile; keep all 4 MobileTabBar tabs unchanged to avoid disrupting existing mobile navigation patterns.

---

## Sources

### Primary (HIGH confidence)
- Direct codebase audit (2026-03-16): all files in `src/app/`, `src/components/`, `src/lib/` with specific line-number citations
- `.planning/feedback/feadback3-v3-hashimoto.md` — primary requirements source
- nuqs official docs: https://nuqs.dev/docs/adapters
- nuqs npm (v2.8.9): https://www.npmjs.com/package/nuqs
- lucide-react docs: https://lucide.dev/guide/packages/lucide-react
- Next.js App Router useSearchParams: https://nextjs.org/docs/app/api-reference/functions/use-search-params
- framer-motion AnimatePresence: https://motion.dev/docs/react-animate-presence
- Character.AI Community Updates (March/August 2025): https://support.character.ai/hc/en-us/articles/35409588582683

### Secondary (MEDIUM confidence)
- NN/g: Left-Side Vertical Navigation on Desktop — sidebar UX patterns
- YouTube visible nav drawer redesign (9to5Google) — sidebar collapse pattern reference
- Candy AI review (TheAIHunter) — sidebar character list layout reference
- OnlyFans creator profile design guides (CreatorHero, Supercreator) — creator page layout reference
- UXPin / Eleken / Subframe — profile page UX patterns, payment history design examples
- SillyTavern VN mode docs — immersive headerless chat precedent

### Tertiary (LOW confidence)
- FANZA circle page layout: inferred from Hashimoto reference + general marketplace patterns; direct access not available; needs validation in Phase 5

---
*Research completed: 2026-03-16*
*Ready for roadmap: yes*
