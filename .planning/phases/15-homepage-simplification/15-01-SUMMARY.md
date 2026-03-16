---
phase: 15-homepage-simplification
plan: 01
subsystem: ui
tags: [carousel, sort, i18n, tailwind, react]

# Dependency graph
requires:
  - phase: 14-search-consolidation
    provides: URL-synced search state via nuqs (useSearchState hook), TagChipBar
provides:
  - AdBannerCarousel component with auto-slide, pause-on-hover, dot indicators
  - 'recent' (updatedAt descending) as default sort option
  - Tagline removed from CharacterCard user mode
  - adBanner i18n keys for ja/en
  - Staggered mock updatedAt for visible sort differences
affects: [16-chat-page, 17-creator-public-page]

# Tech tracking
tech-stack:
  added: []
  patterns: [ad-banner-carousel-pattern, recent-sort-default]

key-files:
  created:
    - src/components/AdBannerCarousel.tsx
  modified:
    - src/hooks/useSearchState.ts
    - src/lib/i18n.tsx
    - src/lib/api.ts
    - src/app/page.tsx
    - src/components/CharacterCard.tsx

key-decisions:
  - "Default sort changed from 'popular' to 'recent' (updatedAt descending) per Hashimoto feedback"
  - "AdBannerCarousel uses i18n keys (not hardcoded text) for all banner content"
  - "FeaturedCarousel.tsx left in codebase (not deleted) for reference/future use"
  - "Tagline removed only from user-mode card rendering; Character interface and mock data preserved"

patterns-established:
  - "Ad banner carousel: auto-slide 5s interval, pause-on-hover, dot indicators, gradient slides"
  - "Sort default 'recent': hasActiveFilters and handleClearFilters both reference 'recent' as baseline"

requirements-completed: [TOP-02, TOP-03, TOP-04]

# Metrics
duration: 4min
completed: 2026-03-16
---

# Phase 15 Plan 01: Homepage Simplification Summary

**Ad banner carousel replaces FeaturedCarousel, character cards without tagline, default sort by recently updated (updatedAt descending)**

## Performance

- **Duration:** 4 min
- **Started:** 2026-03-16T09:47:25Z
- **Completed:** 2026-03-16T09:51:12Z
- **Tasks:** 2
- **Files modified:** 6

## Accomplishments
- AdBannerCarousel with 3 gradient banners, auto-slide every 5s, pause-on-hover, clickable dot indicators
- Default sort changed to "recently updated" with staggered mock data for visible ordering differences
- Character cards now show only thumbnail + name + tags (no tagline text) for cleaner visual focus

## Task Commits

Each task was committed atomically:

1. **Task 1: Create AdBannerCarousel + update search state, i18n, and mock data** - `e5cccfc` (feat)
2. **Task 2: Wire homepage -- swap carousel, add sort logic, remove tagline from cards** - `46d538a` (feat)

## Files Created/Modified
- `src/components/AdBannerCarousel.tsx` - New ad banner carousel with auto-slide, pause, dot indicators
- `src/hooks/useSearchState.ts` - Added 'recent' sort option as first/default
- `src/lib/i18n.tsx` - Added sortRecent and adBanner i18n keys for ja/en
- `src/lib/api.ts` - Staggered updatedAt values across 6 characters (0-5 days offset)
- `src/app/page.tsx` - Replaced FeaturedCarousel with AdBannerCarousel, added 'recent' sort logic, updated hasActiveFilters
- `src/components/CharacterCard.tsx` - Removed tagline from user-mode card rendering

## Decisions Made
- Default sort changed from 'popular' to 'recent' (updatedAt descending) per Hashimoto feedback
- AdBannerCarousel uses i18n keys for all banner content to support ja/en locales
- FeaturedCarousel.tsx intentionally left in codebase (not deleted) -- can be cleaned up later or reused
- Tagline removed only from user-mode rendering; Character interface and mock data preserved for detail/chat pages

## Deviations from Plan

None - plan executed exactly as written.

## Issues Encountered
None

## User Setup Required
None - no external service configuration required.

## Next Phase Readiness
- Homepage simplification complete
- Ready for Phase 16 (chat page redesign) or subsequent phases
- AdBannerCarousel can be extended with real banner data when backend is available

## Self-Check: PASSED

- FOUND: src/components/AdBannerCarousel.tsx
- FOUND: .planning/phases/15-homepage-simplification/15-01-SUMMARY.md
- FOUND: e5cccfc (Task 1 commit)
- FOUND: 46d538a (Task 2 commit)

---
*Phase: 15-homepage-simplification*
*Completed: 2026-03-16*
