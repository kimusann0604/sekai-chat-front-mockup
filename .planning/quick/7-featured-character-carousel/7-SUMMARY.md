---
phase: quick-7
plan: 01
subsystem: browse-ui
tags: [carousel, featured, scroll-snap, i18n]
dependency_graph:
  requires: [characters-api, i18n-system, browse-page]
  provides: [featured-carousel]
  affects: [top-page-layout]
tech_stack:
  added: []
  patterns: [css-scroll-snap, requestAnimationFrame-debounce]
key_files:
  created:
    - src/components/FeaturedCarousel.tsx
  modified:
    - src/app/page.tsx
    - src/lib/i18n.ts
decisions:
  - Duplicated formatCount helper into FeaturedCarousel for self-containment (same pattern as CharacterCard)
  - Used CSS scroll-snap with native scrollbar hiding (no library) for lightweight horizontal navigation
  - Used global <style> tag for webkit-scrollbar hiding instead of styled-jsx to ensure client component compatibility
metrics:
  duration: 2min
  completed: 2026-03-13
---

# Quick Task 7: Featured Character Carousel Summary

CSS scroll-snap carousel displaying top 5 characters by viewCount above the browse grid on the top page, with dot indicators, desktop arrow buttons, and mobile touch swipe.

## Completed Tasks

| # | Task | Commit | Files |
|---|------|--------|-------|
| 1 | Create FeaturedCarousel component and add i18n keys | d08501a | src/components/FeaturedCarousel.tsx, src/lib/i18n.ts |
| 2 | Integrate carousel into top page above browse grid | 068a78e | src/app/page.tsx |

## What Was Built

### FeaturedCarousel Component (src/components/FeaturedCarousel.tsx)
- Horizontal scrolling carousel with CSS `scroll-snap-type: x mandatory`
- Large landscape cards (`aspect-[4/3]`) with responsive widths: 85vw mobile, 60vw tablet, 45vw desktop
- Full-bleed character images with bottom gradient overlay
- Top-left gradient "Featured"/"おすすめ" label on each card
- Bottom text overlay: character name, tagline, view count with eye icon
- Dot indicators below carousel tracking active index via scroll events
- Desktop-only arrow buttons (left/right) with conditional visibility at edges
- Touch swipe on mobile via native scroll behavior
- No auto-play (user-initiated only)
- `requestAnimationFrame` debounced scroll tracking for performance

### Top Page Integration (src/app/page.tsx)
- `featuredCharacters` useMemo sorts characters by viewCount descending, slices top 5
- Carousel rendered above result count and search input inside max-w-7xl container
- Only shows when not loading and featured characters exist
- No changes to existing filter/sort/grid logic

### i18n Keys (src/lib/i18n.ts)
- `browse.featured`: "おすすめ" (ja) / "Featured" (en)
- `browse.featuredViews`: "再生" (ja) / "views" (en)

## Deviations from Plan

None - plan executed exactly as written.

## Verification

- `npx tsc --noEmit` passes with no errors
- FeaturedCarousel.tsx: 165 lines (exceeds 80 line minimum)
- FeaturedCarousel imported and rendered in page.tsx
- i18n keys added for both ja and en locales
- All character cards link to `/user/chat/{id}`

## Self-Check: PASSED

All files exist, all commits verified, all content patterns found. FeaturedCarousel.tsx is 189 lines.
