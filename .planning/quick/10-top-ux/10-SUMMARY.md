---
phase: quick-10
plan: 10
subsystem: top-page-ux
tags: [search, genre-tabs, tag-filter, ux, i18n]
dependency_graph:
  requires: []
  provides: [search-mode-toggle, expanded-genre-tabs, collapsible-tags]
  affects: [top-page]
tech_stack:
  added: []
  patterns: [radio-toggle, expand-collapse, collapsible-section]
key_files:
  created: []
  modified:
    - src/lib/i18n.ts
    - src/app/page.tsx
decisions:
  - Search mode radio uses name/tag toggle with dynamic placeholder
  - Genre tabs show first 5 with expand button; expanded shows all 11 with flex-wrap
  - Tag filter chips hidden by default behind toggle with active count badge
metrics:
  duration: 3 min
  completed: "2026-03-13T12:56:36Z"
---

# Quick Task 10: TOP Page UX Improvements Summary

Search radio toggle for name/tag mode, genre tabs expanded from 5 to 11 with collapse toggle, tag filter chips made collapsible with active count badge.

## What Was Done

### Task 1: i18n Keys (9b125a5)
- Added 6 new genre keys in ja/en: idol, tsundere, healing, devilish, action, mature
- Added genre showMore/showLess toggle labels in ja/en
- Added search radio labels (searchByName, searchByTag, searchTagPlaceholder) in ja/en
- Added tag section toggle labels (showTags, hideTags) in ja/en

### Task 2: UI Implementation (335ec7b)
- Expanded GENRE_TABS constant from 5 to 11 genre categories with tag mappings
- Added SearchMode type and state (name/tag radio toggle below search input)
- Updated filteredCharacters useMemo to branch on searchMode (name searches name/tagline/creator, tag searches tags only)
- Search placeholder changes dynamically based on selected mode
- Genre tabs section now uses flex-wrap with expand/collapse toggle showing first 5 by default
- Tag filter chips hidden by default behind "タグで絞り込む" toggle button
- Active tag count badge (teal circle) shown on toggle when tags are selected but section collapsed

## Deviations from Plan

None - plan executed exactly as written.

## Commits

| Task | Commit | Description |
|------|--------|-------------|
| 1 | 9b125a5 | feat(quick-10): add i18n keys for expanded genres, search radio, and tag toggle |
| 2 | 335ec7b | feat(quick-10): search radio toggle, expanded genre tabs, collapsible tag filter |

## Self-Check: PASSED
