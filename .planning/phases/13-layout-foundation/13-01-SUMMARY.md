---
phase: 13-layout-foundation
plan: 01
subsystem: ui
tags: [sidebar, navigation, layout, lucide-react, appshell, drawer]

# Dependency graph
requires: []
provides:
  - AppShell layout wrapper with sidebar + content area
  - LeftSidebar with 6 nav items, desktop collapse, mobile drawer
  - Refactored GlobalNav as utility bar (logo + search + avatar)
  - Sidebar i18n keys (ja/en)
affects: [14-chat-page-redesign, 15-search-tag-filter, 16-creator-page, 17-profile-mypage, 18-polish-responsive]

# Tech tracking
tech-stack:
  added: [lucide-react]
  patterns: [AppShell layout wrapper, sidebar-first navigation, mobile drawer overlay]

key-files:
  created:
    - src/components/AppShell.tsx
    - src/components/LeftSidebar.tsx
  modified:
    - src/components/GlobalNav.tsx
    - src/app/layout.tsx
    - src/lib/i18n.tsx

key-decisions:
  - "GlobalNav prop made optional initially then required after full refactor to allow incremental build verification"
  - "LeftSidebar uses z-30 on desktop, z-40 backdrop + z-50 panel on mobile to coexist with MobileTabBar (z-40)"
  - "Search bar placeholder uses readOnly input for Phase 14 to activate later"

patterns-established:
  - "AppShell pattern: layout.tsx wraps children in AppShell, which manages sidebar and GlobalNav internally"
  - "Sidebar state management: useState in AppShell with prop-drilling to LeftSidebar and GlobalNav"
  - "Mobile drawer pattern: backdrop overlay + slide panel + body scroll lock"

requirements-completed: [NAV-01, NAV-02, NAV-03, NAV-04, NAV-05]

# Metrics
duration: 6min
completed: 2026-03-16
---

# Phase 13 Plan 01: Layout Foundation Summary

**AppShell sidebar-first layout with 6-item left nav (desktop collapsible rail + mobile drawer), GlobalNav refactored to utility bar with search placeholder**

## Performance

- **Duration:** 6 min
- **Started:** 2026-03-16T08:18:48Z
- **Completed:** 2026-03-16T08:24:57Z
- **Tasks:** 2
- **Files modified:** 6

## Accomplishments
- Created AppShell layout wrapper that manages sidebar collapse state and mobile drawer state
- Built LeftSidebar with 6 navigation items (Home, Favorites, History, Ranking, Shop, Creator Studio) using lucide-react icons, desktop collapsible sidebar (w-64/w-16), and mobile drawer overlay with body scroll lock
- Refactored GlobalNav from navigation bar to utility bar (hamburger + logo + search placeholder + avatar/auth)
- Wired AppShell into layout.tsx as root layout wrapper, keeping MobileTabBar and CreateCharacterFAB as independent overlays

## Task Commits

Each task was committed atomically:

1. **Task 1: Install lucide-react and create AppShell + LeftSidebar components** - `6126ff2` (feat)
2. **Task 2: Refactor GlobalNav to utility bar and wire AppShell into layout.tsx** - `2163072` (feat)

## Files Created/Modified
- `src/components/AppShell.tsx` - Layout wrapper with sidebar state management, renders GlobalNav + LeftSidebar + main content
- `src/components/LeftSidebar.tsx` - Collapsible sidebar with 6 nav items, desktop collapse toggle, mobile drawer overlay, recent chats section from localStorage
- `src/components/GlobalNav.tsx` - Refactored to utility bar: hamburger button (mobile), logo, search placeholder, auth state, language switcher
- `src/app/layout.tsx` - Uses AppShell wrapper instead of direct GlobalNav import; removed body padding classes
- `src/lib/i18n.tsx` - Added sidebar i18n keys (favorites, history, ranking, collapse, expand) in both ja and en
- `package.json` - Added lucide-react dependency

## Decisions Made
- GlobalNav `onHamburgerClick` prop was initially made optional (`?`) in Task 1 to allow the build to pass before the full refactor in Task 2, then made required in the final version
- LeftSidebar desktop uses `z-30` to sit below GlobalNav (`z-50`); mobile drawer uses `z-40` backdrop + `z-50` panel to properly layer with MobileTabBar (`z-40`)
- Search bar placeholder is a readOnly input -- Phase 14/15 will make it functional
- Recent chats section loads from `localStorage('sekai_recent_chats')` -- limited to 5 items with character avatar display

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 3 - Blocking] Added GlobalNav onHamburgerClick prop in Task 1**
- **Found during:** Task 1 (AppShell creation)
- **Issue:** AppShell passes `onHamburgerClick` to GlobalNav but GlobalNav didn't accept props yet (Task 2 responsibility). Build failed.
- **Fix:** Added minimal `interface GlobalNavProps { onHamburgerClick?: () => void }` to GlobalNav in Task 1 so the build passes.
- **Files modified:** src/components/GlobalNav.tsx
- **Verification:** `npm run build` passed after adding the prop
- **Committed in:** 6126ff2 (Task 1 commit)

---

**Total deviations:** 1 auto-fixed (1 blocking)
**Impact on plan:** Necessary to unblock Task 1 build verification. No scope creep -- Task 2 completed the full refactor.

## Issues Encountered
None

## User Setup Required
None - no external service configuration required.

## Next Phase Readiness
- AppShell layout foundation is complete and ready for all subsequent phases (14-18)
- Phase 14 (chat page redesign) can use the sidebar + content area spatial model
- Phase 15 (search/tag filter) can activate the search bar placeholder in GlobalNav
- MobileTabBar coexists with sidebar drawer at different z-levels as designed

## Self-Check: PASSED

All 6 files verified present. Both task commits (6126ff2, 2163072) found in git log. `npm run build` exits 0.

---
*Phase: 13-layout-foundation*
*Completed: 2026-03-16*
