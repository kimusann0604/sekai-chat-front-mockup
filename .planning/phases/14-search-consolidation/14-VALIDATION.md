---
phase: 14
slug: search-consolidation
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-03-16
---

# Phase 14 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | None — frontend mockup project, no test framework |
| **Config file** | none |
| **Quick run command** | `npm run dev` (visual inspection) |
| **Full suite command** | `npm run dev` (full page walkthrough) |
| **Estimated runtime** | ~5 seconds (dev server startup) |

---

## Sampling Rate

- **After every task commit:** Run `npm run dev` and visually verify changes
- **After every plan wave:** Full page walkthrough at `/` and `/creator` routes
- **Before `/gsd:verify-work`:** Full visual walkthrough must confirm all 4 SRCH requirements
- **Max feedback latency:** 5 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 14-01-01 | 01 | 1 | SRCH-01 | manual | Visual: search bar visible in GlobalNav | N/A | ⬜ pending |
| 14-01-02 | 01 | 1 | SRCH-03 | manual | Navigate to `/?q=test` and verify URL state | N/A | ⬜ pending |
| 14-02-01 | 02 | 1 | SRCH-02 | manual | Type in search bar, verify grouped dropdown | N/A | ⬜ pending |
| 14-03-01 | 03 | 2 | SRCH-04 | manual | Verify genre tabs removed, tag chips work | N/A | ⬜ pending |
| 14-03-02 | 03 | 2 | SRCH-03 | manual | Click tag chip, verify URL updates with `?tags=` | N/A | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

*Existing infrastructure covers all phase requirements — no test framework needed for mockup project.*

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Search bar prominent on all pages | SRCH-01 | Visual/layout verification | Navigate `/`, `/creator` — search bar visible in GlobalNav |
| Grouped search results dropdown | SRCH-02 | Interactive UI behavior | Type query, verify characters/creators/tags sections |
| URL reflects search state | SRCH-03 | URL + state sync verification | Search, check URL params; paste URL, verify state restores |
| Genre tabs removed, tag chips work | SRCH-04 | Visual + interaction verification | Confirm no genre tabs on browse page; click tag chips, verify filtering |

---

## Validation Sign-Off

- [ ] All tasks have manual verify instructions
- [ ] Sampling continuity: visual inspection per task commit
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 5s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
