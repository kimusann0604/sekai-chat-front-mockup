---
phase: 21
slug: history-search-enhancement
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-03-17
---

# Phase 21 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | None installed (frontend mockup project) |
| **Config file** | None |
| **Quick run command** | `npx next build` |
| **Full suite command** | `npx next build` |
| **Estimated runtime** | ~30 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npx next build`
- **After every plan wave:** Run `npx next build` + manual visual verification
- **Before `/gsd:verify-work`:** Full build must pass + all 6 requirements verified visually
- **Max feedback latency:** 30 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 21-01-01 | 01 | 1 | HIST-01 | manual-only | Visual: navigate to /history, verify horizontal scroll sections | N/A | ⬜ pending |
| 21-01-02 | 01 | 1 | HIST-02 | manual-only | Visual: click "show all" button, verify grid view toggle | N/A | ⬜ pending |
| 21-01-03 | 01 | 1 | HIST-03 | manual-only | Visual: hover scroll area on desktop, verify arrow appearance | N/A | ⬜ pending |
| 21-02-01 | 02 | 1 | SRCH-05 | manual-only | Visual: search on home page, verify refinement filters visible | N/A | ⬜ pending |
| 21-02-02 | 02 | 1 | SRCH-06 | manual-only | Visual: save search, verify in dropdown | N/A | ⬜ pending |
| 21-03-01 | 03 | 1 | CHAT-05 | manual-only | Visual: open /user/chat/1, verify button consistency | N/A | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

*Existing infrastructure covers all phase requirements.* This is a frontend mockup project with no test framework by design. Validation is visual and build-based.

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| History page horizontal scroll card rows | HIST-01 | UI layout, visual scroll behavior | Navigate to /history, verify YouTube-style horizontal scroll rows grouped by time period |
| Show all button toggles grid view | HIST-02 | DOM layout toggle, visual verification | Click "show all" on a section, verify grid layout appears |
| Left/right navigation arrows on hover | HIST-03 | Desktop hover interaction | Hover over scroll area on desktop viewport, verify arrow buttons appear |
| Search refinement filters preserve query | SRCH-05 | URL state interaction, visual verification | Search on home page, apply filters, verify query preserved in URL |
| Save search as bookmark, access saved | SRCH-06 | localStorage + UI interaction | Save a search, reload, verify saved search appears in dropdown |
| All chat buttons use unified skeleton design | CHAT-05 | Visual consistency check | Open /user/chat/1, compare all floating button styles |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 30s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
