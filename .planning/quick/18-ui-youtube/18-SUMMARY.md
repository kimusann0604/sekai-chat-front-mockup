---
phase: quick-18
plan: 01
subsystem: mypage-ui
tags: [youtube-style, tabs, mypage, ui-restructure]
dependency_graph:
  requires: [profile-tabs, points-section, i18n]
  provides: [content-tabs, settings-list, two-section-layout]
  affects: [mypage]
tech_stack:
  added: []
  patterns: [pill-tabs, accordion-navigation, two-section-layout]
key_files:
  created:
    - src/components/profile/ContentTabs.tsx
    - src/components/profile/SettingsList.tsx
  modified:
    - src/app/mypage/page.tsx
    - src/components/profile/ProfileTabs.tsx
    - src/lib/i18n.tsx
decisions:
  - Content tabs default to chatHistory (content-first UX)
  - ProfileTabs kept as legacy file rather than deleted
  - Settings accordion collapsed by default to focus on content
metrics:
  duration: 3m 11s
  completed: "2026-03-18T00:57:00Z"
---

# Quick Task 18: YouTube-Style MyPage Tab Restructure Summary

YouTube-style two-section MyPage layout: pill tabs for content (History/Favorites/Liked) with collapsible accordion for account settings below.

## What Was Done

### Task 1: Create ContentTabs and SettingsList components
**Commit:** `feb4b10`

- Created `ContentTabs.tsx` with 3 pill-style tabs (chatHistory, favorites, liked), each with inline SVG icons (clock, star, heart). Active state uses dark filled pill (`bg-gray-900 text-white`), inactive uses light gray (`bg-gray-100 text-gray-600`).
- Created `SettingsList.tsx` with collapsible accordion containing 7 settings items (basic, login, payment, creator, usage, comments, purchases). Each item has an icon, teal highlight for active state, and a right chevron. Section header has gear icon and rotatable chevron for expand/collapse.
- Added `myProfile.settings.title` i18n key in both ja ("Account Settings") and en ("Account Settings").

### Task 2: Restructure MyPage layout
**Commit:** `9013263`

- Replaced `ProfileTabs` import with `ContentTabs` and `SettingsList` in MyPage.
- Changed default `activeTab` from `'basic'` to `'chatHistory'` (content-first).
- Added `activeSettingsTab` state (initially null) for independent settings navigation.
- Layout order: Profile Header > PointsSection > ContentTabs > Content Area > SettingsList > Account Footer.
- Content area conditionally shows either content tab view or settings tab view based on `activeSettingsTab`.
- Selecting a content tab auto-closes any open settings tab.
- Creator toggle handler updated to close creator settings when toggling off.
- Added legacy comment to `ProfileTabs.tsx`.

## Deviations from Plan

None - plan executed exactly as written.

## Verification

- `npx tsc --noEmit` passes with no errors
- `npx next build` succeeds with all routes building correctly
- MyPage `/mypage` renders with chatHistory as default view
- Content tabs styled as dark pills (YouTube-style)
- Settings section collapsible with accordion behavior
- All 10 original tab contents remain accessible

## Self-Check: PASSED

All 5 files verified present. Both commits (feb4b10, 9013263) confirmed in git log.
