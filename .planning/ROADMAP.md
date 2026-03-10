# Roadmap: Sekai Chat

## Overview

Build a pixel-perfect frontend mockup of Sekai Chat — a C2C NSFW anime character interaction platform — that a dev agency can use as authoritative visual reference. Starting from an existing Next.js 14 + Tailwind scaffold, six phases deliver: a dark-themed foundation with age gate, the signature eroge chat layout, the full end-user discovery-to-chat funnel, the creator upload experience, the creator KPI dashboard and analytics, and a final polish/handoff pass with real media assets inserted.

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

Decimal phases appear between their surrounding integers in numeric order.

- [ ] **Phase 1: Foundation** - Dark theme, design system, age gate, and mock data
- [ ] **Phase 2: Chat Interaction** - Eroge-style chat page (desktop + mobile) as visual benchmark
- [ ] **Phase 3: User Discovery Flow** - Browse, character profile, and payment gate end-to-end
- [ ] **Phase 4: Creator Upload** - Multi-image character upload form with pose slots
- [ ] **Phase 5: Creator Dashboard and Analytics** - KPI dashboard, per-character analytics, character management
- [ ] **Phase 6: Polish and Handoff** - Real media assets, i18n audit, dark theme audit, and agency prep

## Phase Details

### Phase 1: Foundation
**Goal**: Every screen shares a consistent dark theme, the design system is in place, and first-time visitors see an age gate before any content
**Depends on**: Nothing (first phase)
**Requirements**: FOUND-01, FOUND-04
**Success Criteria** (what must be TRUE):
  1. Every page in the app uses a deep dark background with no white or light-gray surfaces visible
  2. A content warning / age gate screen appears when navigating to the app root before any character content is shown
  3. shadcn/ui component primitives (Button, Card, Badge) render correctly with dark theme styling across all existing pages
  4. `src/lib/mockData.ts` exists with 8-10 varied character entries including pricing tiers, KPI arrays, and edge-case data
**Plans**: TBD

### Phase 2: Chat Interaction
**Goal**: Users can experience the signature eroge-style chat interface at both desktop and mobile viewport sizes, establishing the visual benchmark for all other screens
**Depends on**: Phase 1
**Requirements**: CHAT-01, CHAT-02, CHAT-03, CHAT-04, FOUND-02
**Success Criteria** (what must be TRUE):
  1. On desktop, the chat page shows a character display area occupying approximately 70% of the viewport width with a narrow chat sidebar on the right
  2. On mobile, the character area occupies at least 60dvh at the top of the viewport and the chat thread is scrollable below it with a pinned input bar
  3. Static message bubbles are visible in the chat sidebar with an "AI typing..." placeholder indicator
  4. The character video/animation area is the clear visual centerpiece — larger than any other element on the page
**Plans**: TBD

### Phase 3: User Discovery Flow
**Goal**: A user can navigate end-to-end from the character browse grid through a character profile page, through the payment gate, and into the chat page
**Depends on**: Phase 2
**Requirements**: BROWSE-01, BROWSE-02, BROWSE-03, PROFILE-01, PROFILE-02, PROFILE-03, PAY-01, PAY-02
**Success Criteria** (what must be TRUE):
  1. The browse page displays a dark-themed grid of character cards each showing thumbnail, name, tagline, price indicator, and an IP certification badge for verified creators
  2. The browse page has visible filter/sort controls for tags, price, and popularity
  3. The character profile page shows character images, personality summary, tags, and two distinct pricing tiers (free preview vs. paid access) side by side
  4. The payment gate page shows character preview, pricing, and an unlock button; clicking through a mock payment navigates the user to the chat page
**Plans**: TBD

### Phase 4: Creator Upload
**Goal**: A creator can fill out and submit the character creation form including multi-image upload with labeled pose slots, profile fields, and pricing settings
**Depends on**: Phase 1
**Requirements**: UPLOAD-01, UPLOAD-02, UPLOAD-03, UPLOAD-04
**Success Criteria** (what must be TRUE):
  1. The upload form shows a grid of 3-6 numbered upload slots with labeled pose types that are visually distinct from a single-file input
  2. Each upload slot accepts drag-and-drop and shows a thumbnail preview after a file is selected, with a remove button
  3. The form includes name, personality/backstory, and tags fields that are clearly labeled and usable
  4. Pricing settings (subscription tier or per-access price) are visible and selectable on the same form
**Plans**: TBD

### Phase 5: Creator Dashboard and Analytics
**Goal**: A creator can view aggregate platform stats, per-character KPI cards with graphs, a per-character analytics drill-down, and a list of all their characters with management actions
**Depends on**: Phase 4
**Requirements**: DASH-01, DASH-02, DASH-03, ANALYTICS-01, ANALYTICS-02, MGMT-01, MGMT-02
**Success Criteria** (what must be TRUE):
  1. The dashboard home displays aggregate stat cards (total revenue, active fans, total conversations) in an OnlyFans/Pornhub-inspired dark creator page layout
  2. Per-character cards on the dashboard show impression count and conversation count with inline mini-graphs
  3. A per-character analytics page shows impression and conversation graphs over time with a 30-day / 90-day toggle and an empty state for new characters
  4. An earnings breakdown per character is visible on the analytics page
  5. A character management list shows all uploaded characters with status, key stats, and edit/analytics navigation links
**Plans**: TBD

### Phase 6: Polish and Handoff
**Goal**: Real character images and video assets are inserted, dark theme and i18n are audited across every screen, and the mockup is agency-ready with no visual inconsistencies
**Depends on**: Phase 5
**Requirements**: FOUND-03
**Success Criteria** (what must be TRUE):
  1. Real character images appear in the browse grid, character profile, and chat pages instead of placeholder assets
  2. No `bg-white` or `bg-gray-50` classes appear on any page — every screen uses the established dark theme palette
  3. All Japanese strings are routed through `lib/i18n.ts` and no hardcoded Japanese text or `alert()` calls remain in components
  4. The full user flow (age gate → browse → profile → payment → chat) is walkable without dead ends or broken navigation
**Plans**: TBD

## Progress

**Execution Order:**
Phases execute in numeric order: 1 → 2 → 3 → 4 → 5 → 6

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Foundation | 0/? | Not started | - |
| 2. Chat Interaction | 0/? | Not started | - |
| 3. User Discovery Flow | 0/? | Not started | - |
| 4. Creator Upload | 0/? | Not started | - |
| 5. Creator Dashboard and Analytics | 0/? | Not started | - |
| 6. Polish and Handoff | 0/? | Not started | - |
