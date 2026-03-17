---
phase: 21-history-search-enhancement
plan: 01
subsystem: ui
tags: [react, horizontal-scroll, history, youtube-style, hooks]

# Dependency graph
requires:
  - phase: 16.2-youtube-ui
    provides: YouTube-style card layout patterns and TagChipBar with scroll arrows
provides:
  - Reusable useScrollArrows hook extracted from TagChipBar
  - HorizontalScrollRow component for any horizontal scroll with arrow navigation
  - HistorySection component with horizontal scroll / grid toggle
  - /history page route with time-grouped chat sessions
  - getChatHistory() mock data API method
  - history.* i18n translations (ja/en)
affects: [22-profile-foundation, 23-profile-activity-points]

# Tech tracking
tech-stack:
  added: []
  patterns: [hook-extraction, horizontal-scroll-reuse, time-grouped-sections]

key-files:
  created:
    - src/hooks/useScrollArrows.ts
    - src/components/HorizontalScrollRow.tsx
    - src/components/HistorySection.tsx
    - src/app/history/page.tsx
  modified:
    - src/components/TagChipBar.tsx
    - src/lib/api.ts
    - src/lib/i18n.tsx
    - src/components/LeftSidebar.tsx

key-decisions:
  - "Extracted useScrollArrows as reusable hook rather than duplicating scroll logic"
  - "HistorySection uses HistoryCard sub-component with aspect-video thumbnail ratio"
  - "Added isActive handler for history route to highlight sidebar nav"

patterns-established:
  - "Hook extraction: shared UI logic (scroll arrows) extracted to src/hooks/ for cross-component reuse"
  - "HorizontalScrollRow: reusable container for any YouTube-style horizontal scroll with arrow nav"

requirements-completed: [HIST-01, HIST-02, HIST-03]

# Metrics
duration: 5min
completed: 2026-03-17
---

# Phase 21 Plan 01: History & Search Enhancement Summary

**YouTube-style /history page with time-grouped horizontal scroll rows, extracted useScrollArrows hook, and sidebar navigation integration**

## Performance

- **Duration:** 5 min
- **Started:** 2026-03-17T13:23:26Z
- **Completed:** 2026-03-17T13:28:27Z
- **Tasks:** 2
- **Files modified:** 8

## Accomplishments
- Extracted useScrollArrows hook from TagChipBar into a reusable standalone hook
- Created HorizontalScrollRow and HistorySection components for YouTube-style horizontal scroll with show-all grid toggle
- Built /history page displaying chat sessions grouped by today, this week, and older
- Added getChatHistory() mock API with 10 items across varied timestamps
- Updated sidebar history links and active state highlighting

## Task Commits

Each task was committed atomically:

1. **Task 1: Extract useScrollArrows hook + create HorizontalScrollRow + HistorySection + mock data** - `6dc62c2` (feat)
2. **Task 2: Create /history page and update sidebar links** - `627e5e3` (feat)

## Files Created/Modified
- `src/hooks/useScrollArrows.ts` - Reusable scroll arrow visibility and scroll-by hook
- `src/components/HorizontalScrollRow.tsx` - Generic horizontal scroll container with left/right arrow buttons
- `src/components/HistorySection.tsx` - Time-grouped section with horizontal scroll / grid toggle and HistoryCard sub-component
- `src/app/history/page.tsx` - History page route with time-period grouping and loading/empty states
- `src/components/TagChipBar.tsx` - Updated to import useScrollArrows from extracted hook
- `src/lib/api.ts` - Added ChatHistoryItem interface and getChatHistory() mock data method
- `src/lib/i18n.tsx` - Added history.* translations for both ja and en
- `src/components/LeftSidebar.tsx` - Updated history links to /history and added isActive handler

## Decisions Made
- Extracted useScrollArrows as a standalone hook to enable reuse in HorizontalScrollRow and any future horizontal scroll components
- Used aspect-video (16:9) thumbnail ratio for history cards to match YouTube-style layout
- Added isActive handler for 'history' and 'mypage-history' keys to correctly highlight sidebar when on /history route

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 2 - Missing Critical] Added isActive handler for history route**
- **Found during:** Task 2 (Update sidebar links)
- **Issue:** LeftSidebar isActive function had no case for 'history' key, so sidebar link would never highlight when on /history
- **Fix:** Added `if (key === 'history' || key === 'mypage-history') return pathname.startsWith('/history');` to isActive
- **Files modified:** src/components/LeftSidebar.tsx
- **Verification:** Build passes, active state logic complete
- **Committed in:** 627e5e3 (Task 2 commit)

---

**Total deviations:** 1 auto-fixed (1 missing critical)
**Impact on plan:** Essential for correct sidebar highlighting. No scope creep.

## Issues Encountered
None

## User Setup Required
None - no external service configuration required.

## Next Phase Readiness
- History page foundation complete with horizontal scroll and grid toggle
- useScrollArrows hook and HorizontalScrollRow available for reuse in future phases
- Ready for Phase 21 Plan 02 (search enhancement) or Phase 22 (profile foundation)

## Self-Check: PASSED

All 4 created files verified. Both task commits (6dc62c2, 627e5e3) verified in git log.

---
*Phase: 21-history-search-enhancement*
*Completed: 2026-03-17*
