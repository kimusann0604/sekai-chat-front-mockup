---
phase: 11-hashimoto-feedback-v2
plan: 03
subsystem: ui
tags: [react, next.js, i18n, payment-popup, dual-link-card, character-card]

# Dependency graph
requires:
  - phase: 11-01
    provides: CharacterCard with price badge, played/updated badges, favorite glow, search filter
  - phase: 11-02
    provides: Character info page at /user/character/[id] with hero, description, pricing sections
provides:
  - Split CharacterCard click targets (thumbnail -> chat, info -> character info page)
  - In-chat payment unlock popup with tier-based and single-tier support
  - i18n keys for chat.unlockPopup namespace (ja/en)
affects: [character-browse, chat-experience, payment-flow]

# Tech tracking
tech-stack:
  added: []
  patterns: [inline-modal-component, dual-link-card, mock-payment-animation]

key-files:
  created: []
  modified:
    - src/components/CharacterCard.tsx
    - src/app/user/chat/[id]/page.tsx
    - src/lib/i18n.ts

key-decisions:
  - "Thumbnail area links to /user/chat/{id} for instant chat; info area links to /user/character/{id} for details"
  - "UnlockPopup is an inline component in chat page, not a separate file, for self-containment"
  - "Premium banner placed between header and ChatInterface for non-blocking visibility"

patterns-established:
  - "Dual-link card: separate Link components for different card zones within a single card wrapper"
  - "Inline unlock popup: modal overlay with mock 500ms payment animation and tier tracking via state"

requirements-completed: [HASH-04, HASH-05]

# Metrics
duration: 4min
completed: 2026-03-13
---

# Phase 11 Plan 03: Card Dual-Link & In-Chat Payment Popup Summary

**Split CharacterCard into thumbnail->chat and info->character-info dual-link targets, plus in-chat unlock popup with multi-tier payment support**

## Performance

- **Duration:** 4 min
- **Started:** 2026-03-13T06:45:14Z
- **Completed:** 2026-03-13T06:49:17Z
- **Tasks:** 2
- **Files modified:** 3

## Accomplishments
- CharacterCard thumbnail click navigates directly to chat; info area navigates to character info page
- In-chat payment popup with tier-based and single-tier unlock flows, dismissable for free preview
- Bilingual i18n keys for unlock popup UI (7 keys in ja/en)

## Task Commits

Each task was committed atomically:

1. **Task 1: Split CharacterCard click targets into dual-link layout** - `234df5e` (feat)
2. **Task 2: Add in-chat payment popup for paid content unlocking** - `e71b8de` (feat)

## Files Created/Modified
- `src/components/CharacterCard.tsx` - Split single wrapping Link into dual-link: thumbnail->chat, info area->character info page
- `src/app/user/chat/[id]/page.tsx` - Added premium banner for paid characters, inline UnlockPopup modal with tier/single unlock
- `src/lib/i18n.ts` - Added chat.unlockPopup.* keys (title, later, unlocking, unlocked, unlockAll, premiumBanner, price)

## Decisions Made
- Thumbnail area links to /user/chat/{id} for instant chat (Hashimoto's primary use case); info area links to /user/character/{id} for detail browsing
- UnlockPopup is inline in chat page file for self-containment (consistent with existing profile modal pattern)
- Premium banner placed between header and ChatInterface as non-blocking gradient strip with lock icon
- Mock payment uses 500ms setTimeout for unlock animation (consistent with existing project mock patterns)

## Deviations from Plan

None - plan executed exactly as written.

## Issues Encountered
None

## User Setup Required
None - no external service configuration required.

## Next Phase Readiness
- All 3 plans in Phase 11 (Hashimoto Feedback v2) are now complete
- Card dual-link, character info page, and payment popup provide the complete user flow Hashimoto requested
- No blockers for future work

## Self-Check: PASSED

All created/modified files verified on disk. All commit hashes found in git log.

---
*Phase: 11-hashimoto-feedback-v2*
*Completed: 2026-03-13*
