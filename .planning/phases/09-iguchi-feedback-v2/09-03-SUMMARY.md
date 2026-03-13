---
phase: 09-iguchi-feedback-v2
plan: 03
subsystem: ui
tags: [react, auth, demo, i18n, login]

# Dependency graph
requires:
  - phase: 08-ux-ui
    provides: AuthForm component with login/signup modes and mock auth system
provides:
  - Demo account autofill button on login form for one-click reviewer access
affects: []

# Tech tracking
tech-stack:
  added: []
  patterns:
    - Demo autofill button pattern (set state + trigger auth + redirect)

key-files:
  created: []
  modified:
    - src/components/AuthForm.tsx
    - src/lib/i18n.ts

key-decisions:
  - "Demo button uses handleDemoLogin that sets state and immediately triggers onLogin + redirect, bypassing form submission"
  - "Amber/warm styling (bg-amber-50, border-amber-300) to visually distinguish from teal form elements"
  - "Lightning bolt SVG icon to convey quick/instant login"

patterns-established:
  - "Demo autofill: set credentials in state, call onLogin callback, push to /mypage"

requirements-completed: [IGU-03]

# Metrics
duration: 1min
completed: 2026-03-13
---

# Phase 09 Plan 03: Demo Account Autofill Summary

**One-click demo login button on AuthForm with lightning bolt icon and amber styling for instant Vercel reviewer access**

## Performance

- **Duration:** 1 min
- **Started:** 2026-03-13T04:13:11Z
- **Completed:** 2026-03-13T04:14:18Z
- **Tasks:** 1
- **Files modified:** 2

## Accomplishments
- Added amber-styled "Demo Account" button above login form with lightning bolt icon
- handleDemoLogin fills demo credentials and immediately triggers auth + redirect to /mypage
- Button only visible in login mode, hidden in signup mode
- Added bilingual i18n keys (ja: "デモアカウントでログイン", en: "Log in with Demo Account")

## Task Commits

Each task was committed atomically:

1. **Task 1: Add demo account autofill button to AuthForm** - `8dcbc34` (feat)

## Files Created/Modified
- `src/components/AuthForm.tsx` - Added handleDemoLogin function and demo button JSX with amber styling
- `src/lib/i18n.ts` - Added login.demoButton keys for ja and en locales

## Decisions Made
- Demo button calls onLogin + router.push directly instead of submitting the form, since the form submission is unnecessary for a demo autofill flow
- Used amber color scheme (bg-amber-50, border-amber-300, text-amber-700) to visually distinguish from the teal-themed form elements
- Lightning bolt SVG icon (M13 10V3L4 14h7v7l9-11h-7z) communicates instant/quick access

## Deviations from Plan

None - plan executed exactly as written.

## Issues Encountered
None

## User Setup Required
None - no external service configuration required.

## Next Phase Readiness
- Demo login button complete, ready for Vercel deployment
- Next plan (09-04) can proceed independently

## Self-Check: PASSED

- All files exist (AuthForm.tsx, i18n.ts, 09-03-SUMMARY.md)
- Commit 8dcbc34 verified in git log
- handleDemoLogin function present in AuthForm.tsx
- demoButton i18n keys present in i18n.ts

---
*Phase: 09-iguchi-feedback-v2*
*Completed: 2026-03-13*
