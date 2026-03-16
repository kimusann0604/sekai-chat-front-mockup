---
phase: 13
slug: layout-foundation
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-03-16
---

# Phase 13 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | None (frontend mockup — visual/manual testing primary) |
| **Config file** | none |
| **Quick run command** | `npm run build` |
| **Full suite command** | `npm run build && npm run lint` |
| **Estimated runtime** | ~30 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npm run build`
- **After every plan wave:** Run `npm run build && npm run lint`
- **Before `/gsd:verify-work`:** Full suite must be green
- **Max feedback latency:** 30 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 13-01-01 | 01 | 1 | NAV-01 | manual | Visual inspection at 1440px | N/A | ⬜ pending |
| 13-01-02 | 01 | 1 | NAV-02 | manual | Visual inspection at 375px | N/A | ⬜ pending |
| 13-01-03 | 01 | 1 | NAV-03 | manual | Visual inspection | N/A | ⬜ pending |
| 13-01-04 | 01 | 1 | NAV-04 | manual | Visual inspection | N/A | ⬜ pending |
| 13-01-05 | 01 | 1 | NAV-05 | manual | Visual inspection at 375px | N/A | ⬜ pending |
| 13-02-01a | 02 | 2 | NAV-06 | manual | Toggle mock auth, check FAB | N/A | ⬜ pending |
| 13-02-01b | 02 | 2 | TOP-01 | manual | Check homepage has no Recent Chats | N/A | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [x] `npm run build` — serves as automated quality gate (catches type errors, missing imports)

*No test framework install needed — this is a frontend mockup with visual/manual testing as primary validation.*

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Desktop sidebar visible, collapses to icon rail | NAV-01 | Visual/layout behavior | Open at 1440px, verify sidebar with nav links, click collapse toggle, verify icon-only rail |
| Mobile hamburger opens drawer | NAV-02 | Touch/responsive behavior | Open at 375px, tap hamburger, verify drawer slides in with backdrop |
| Sidebar has 6 nav links | NAV-03 | Content verification | Check sidebar contains: Home, Favorites, History, Ranking, Shop, Creator Studio |
| GlobalNav shows only logo + search + avatar | NAV-04 | Layout verification | Verify no nav links in top bar, only logo/search/avatar remain |
| MobileTabBar unchanged, drawer coexists | NAV-05 | Z-index/overlay behavior | Open drawer on mobile, verify tab bar still visible underneath |
| FAB hidden when not logged in | NAV-06 | Auth-gated UI | Toggle mock auth off, verify FAB disappears |
| Recent Chats in sidebar, not homepage | TOP-01 | Content relocation | Check homepage body has no Recent Chats; check sidebar shows recent chats |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 30s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
