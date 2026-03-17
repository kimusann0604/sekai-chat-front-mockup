---
phase: 16-chat-immersion
plan: 01
subsystem: ui
tags: [next.js, tailwind, lucide-react, immersive-ui, floating-buttons, backdrop-blur]

# Dependency graph
requires:
  - phase: 13-navigation-overhaul
    provides: AppShell with GlobalNav + LeftSidebar conditional rendering pattern
provides:
  - Full-viewport immersive chat page with no shell chrome
  - Floating skeleton-style action buttons with translucent backdrop-blur design
  - Route-based AppShell hiding via isChatPage detection
  - MobileTabBar suppression on chat routes
affects: [16-02-bottom-panel, 17-creator-profiles]

# Tech tracking
tech-stack:
  added: []
  patterns: [route-based-shell-hiding, skeleton-style-floating-buttons, safe-area-inset-top]

key-files:
  created: []
  modified:
    - src/components/AppShell.tsx
    - src/components/MobileTabBar.tsx
    - src/components/ChatInterface.tsx
    - src/app/user/chat/[id]/page.tsx

key-decisions:
  - "AppShell early return for chat routes (no layout.tsx per research anti-pattern guidance)"
  - "bg-black/20 skeleton buttons for contrast on both light and dark character backgrounds"
  - "z-30 floating buttons layer below modals (z-50/z-60) for proper stacking"
  - "showInfoSection placeholder state added for Plan 02 bottom panel wiring"

patterns-established:
  - "Route-based shell hiding: isChatPage = pathname.startsWith('/user/chat/') with early return"
  - "Skeleton button class: bg-black/20 backdrop-blur-md border border-white/30 text-white rounded-full shadow-lg p-2.5"
  - "Safe area inset: style={{ top: 'calc(env(safe-area-inset-top, 0px) + 1rem)' }}"

requirements-completed: [CHAT-01, CHAT-02]

# Metrics
duration: 3min
completed: 2026-03-17
---

# Phase 16 Plan 01: Chat Immersion Summary

**Headerless immersive chat with 7 translucent floating skeleton-style action buttons overlaid on full-viewport chat area using lucide-react icons and backdrop-blur**

## Performance

- **Duration:** 3 min
- **Started:** 2026-03-17T07:34:52Z
- **Completed:** 2026-03-17T07:38:15Z
- **Tasks:** 2
- **Files modified:** 4

## Accomplishments
- AppShell renders bare `<main>` on /user/chat/* routes, hiding GlobalNav and LeftSidebar completely
- MobileTabBar suppressed on chat routes via early null return
- ChatInterface fills full viewport height (h-dvh) instead of calc-based height
- Opaque header bar completely removed from chat page
- 7 floating skeleton-style buttons: back (top-left), profile/favorite/like/comment/info/shop (top-right column)
- All buttons use translucent bg-black/20 + backdrop-blur-md + border-white/30 styling per Hashimoto feedback
- Heart and ThumbsUp icons show filled state when active with auth gating preserved

## Task Commits

Each task was committed atomically:

1. **Task 1: Hide AppShell and MobileTabBar on chat routes** - `092428c` (feat)
2. **Task 2: Remove header and add floating skeleton-style action buttons** - `2c3c574` (feat)

## Files Created/Modified
- `src/components/AppShell.tsx` - Added usePathname + isChatPage early return for bare main render
- `src/components/MobileTabBar.tsx` - Added chat route early return (null)
- `src/components/ChatInterface.tsx` - Changed height from calc-based to h-dvh
- `src/app/user/chat/[id]/page.tsx` - Removed header, added 7 floating skeleton buttons with lucide-react icons

## Decisions Made
- Used AppShell early return pattern instead of chat-specific layout.tsx (per research anti-pattern guidance)
- Chose bg-black/20 (not bg-white/20) for skeleton buttons -- provides contrast on both light and dark character backgrounds per research recommendation
- Set z-30 for floating buttons to stay below modals (z-50) and auth overlay (z-60)
- Added showInfoSection placeholder state for Plan 02 bottom panel integration
- Removed showOverflowMenu state entirely as mobile overflow menu is replaced by always-visible floating buttons

## Deviations from Plan

None - plan executed exactly as written.

## Issues Encountered
None

## User Setup Required
None - no external service configuration required.

## Next Phase Readiness
- Chat page is fully immersive with floating buttons ready
- Plan 02 (bottom panel) can wire showCommentSection and showInfoSection to collapsible bottom panels
- All modals (profile, auth, paywall, unlock) render correctly above floating buttons at z-50/z-60

## Self-Check: PASSED

All files verified present. Both task commits (092428c, 2c3c574) confirmed in git log.

---
*Phase: 16-chat-immersion*
*Completed: 2026-03-17*
