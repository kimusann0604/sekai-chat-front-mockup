---
phase: quick-8
plan: 1
subsystem: top-page
tags: [browse-characters, avatar-row, horizontal-scroll, i18n]
dependency_graph:
  requires: []
  provides: [browse-characters-section]
  affects: [top-page]
tech_stack:
  added: []
  patterns: [useRef-scroll, circular-avatar-row, dark-section-card]
key_files:
  created: []
  modified:
    - src/app/page.tsx
    - src/lib/i18n.ts
decisions:
  - "Scroll button positioned absolutely at right edge of scroll container for consistent visibility"
  - "All characters shown (unfiltered) for maximum discovery"
  - "Section uses dark bg-gray-900 card design matching screenshot reference"
metrics:
  duration: 2 min
  completed: "2026-03-13T12:29:34Z"
---

# Quick Task 8: Browse Characters Avatar Row Summary

Dark-background "Browse Characters" section with circular avatar thumbnails in a horizontal scroll row, placed between FeaturedCarousel and Recent Chats on the TOP page.

## Changes Made

### Task 1: Add i18n keys and Browse Characters section

**i18n (src/lib/i18n.ts):**
- Added `browseCharacters.title` and `browseCharacters.subtitle` keys in both ja and en locales
- Placed after `recentChats` namespace

**Page (src/app/page.tsx):**
- Added `useRef` to React imports
- Created `browseScrollRef` for scroll container
- New dark-background section (`bg-gray-900 rounded-xl`) between FeaturedCarousel and Recent Chats
- Circular character avatars (`w-14 h-14 rounded-full`) in horizontal scroll row
- Each avatar wrapped in `Link` to `/user/chat/${character.id}`
- Right scroll arrow button (`w-8 h-8 rounded-full bg-white/90`) scrolls 200px smoothly
- Section renders only when `!loading && characters.length > 0`

**Commit:** 054c800

## Deviations from Plan

None - plan executed exactly as written.

## Verification

- `npx next build` completes without errors
- `browseCharacters` i18n keys exist in both ja and en
- Character avatars linked to `/user/chat/[id]`
- Scroll button functional with smooth behavior
- Section positioned between FeaturedCarousel and Recent Chats in JSX

## Self-Check: PASSED
