---
phase: 16
slug: chat-immersion
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-03-17
---

# Phase 16 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | TypeScript compiler (tsc) + Next.js build |
| **Config file** | tsconfig.json |
| **Quick run command** | `npx tsc --noEmit` |
| **Full suite command** | `npm run build` |
| **Estimated runtime** | ~15 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npx tsc --noEmit`
- **After every plan wave:** Run `npm run build`
- **Before `/gsd:verify-work`:** Full suite must be green
- **Max feedback latency:** 15 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 16-01-01 | 01 | 1 | CHAT-01 | smoke | `npx tsc --noEmit` | N/A | ⬜ pending |
| 16-01-02 | 01 | 1 | CHAT-02 | smoke | `npx tsc --noEmit` | N/A | ⬜ pending |
| 16-01-03 | 01 | 1 | CHAT-03 | smoke | `npx tsc --noEmit` | N/A | ⬜ pending |
| 16-01-04 | 01 | 1 | CHAT-04 | smoke | `npx tsc --noEmit` | N/A | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

*Existing infrastructure covers all phase requirements.*

No testing framework needed — this is a UI-only refactoring phase. TypeScript compilation and Next.js build are sufficient automated checks.

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| No opaque header bar on chat page | CHAT-01 | Visual layout verification | Navigate to chat page, verify no header bar visible, full viewport used for chat |
| Floating translucent skeleton-style buttons | CHAT-02 | Visual styling verification | Verify buttons are translucent with blur effect, positioned over chat area |
| Character intro collapsed by default | CHAT-03 | Visual state verification | Navigate to chat, verify intro is hidden; tap info button, verify it expands |
| Comments toggle mutually exclusive with intro | CHAT-04 | Interaction verification | Open intro panel, tap comments button, verify intro closes and comments open |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 15s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
