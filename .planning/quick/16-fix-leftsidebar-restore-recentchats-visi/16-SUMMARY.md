---
phase: quick-16
plan: 01
subsystem: left-sidebar
tags: [fix, layout, scroll, sidebar]
dependency_graph:
  requires: []
  provides: [scrollable-desktop-sidebar]
  affects: [LeftSidebar]
tech_stack:
  added: []
  patterns: [flex-1-overflow-y-auto-scroll-container]
key_files:
  modified:
    - src/components/LeftSidebar.tsx
decisions:
  - Minimal wrapper div approach -- only add flex-1 overflow-y-auto, no structural changes
metrics:
  duration: 38s
  completed: "2026-03-17T11:04:00Z"
---

# Quick Task 16: Fix LeftSidebar - Restore RecentChats Visibility

**One-liner:** Added scrollable wrapper to desktop sidebar so NavItems + RecentChatsSection are accessible when content exceeds viewport height.

## What Changed

The MyPage section (header + 5 sub-items) added in Phase 16.2 pushed RecentChatsSection below the viewport on the desktop sidebar. The sidebar had no scroll mechanism, making those items permanently clipped.

### Fix Applied

Wrapped `<NavItems>` and `<RecentChatsSection>` inside a `<div className="flex-1 overflow-y-auto">` container within the desktop `<aside>` element. This allows the content area to scroll vertically when it exceeds the available height, while the collapse toggle button remains fixed at the top.

**Before:**
```
<aside> (fixed, top-16 to bottom-0)
  <div> (collapse toggle)
  <NavItems />           -- fills space
  <RecentChatsSection /> -- clipped below viewport
</aside>
```

**After:**
```
<aside> (fixed, top-16 to bottom-0)
  <div> (collapse toggle)
  <div class="flex-1 overflow-y-auto">  -- NEW scrollable wrapper
    <NavItems />
    <RecentChatsSection />  -- now reachable by scrolling
  </div>
</aside>
```

The mobile drawer was already correctly structured with `flex-1 overflow-y-auto` (line 248) and was not modified.

## Task Commits

| Task | Description | Commit | Files |
|------|-------------|--------|-------|
| 1 | Add scrollable wrapper to desktop sidebar | a5b71e8 | src/components/LeftSidebar.tsx |

## Deviations from Plan

None - plan executed exactly as written.

## Verification

- TypeScript compilation: PASSED (no errors for LeftSidebar.tsx)
- Desktop sidebar content wrapped in `flex-1 overflow-y-auto` div
- Mobile drawer untouched
- All icon imports preserved (including PlaySquare from lucide-react)

## Self-Check: PASSED

- FOUND: src/components/LeftSidebar.tsx
- FOUND: 16-SUMMARY.md
- FOUND: commit a5b71e8
