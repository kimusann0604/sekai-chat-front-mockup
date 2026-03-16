---
phase: 15
slug: homepage-simplification
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-03-16
---

# Phase 15 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | None — frontend mockup project, no test framework installed |
| **Config file** | None |
| **Quick run command** | `npm run build` |
| **Full suite command** | `npm run build` + visual browser inspection |
| **Estimated runtime** | ~15 seconds (build) |

---

## Sampling Rate

- **After every task commit:** Run `npm run build` (ensures no TypeScript/build errors)
- **After every plan wave:** Visual inspection of homepage at mobile and desktop viewports
- **Before `/gsd:verify-work`:** Full build must pass + all manual checklist items verified
- **Max feedback latency:** 15 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 15-01-01 | 01 | 1 | TOP-02 | manual-only | Visual: ad banners render with auto-slide | N/A | ⬜ pending |
| 15-01-02 | 01 | 1 | TOP-02 | manual-only | Visual: dot indicators reflect current position | N/A | ⬜ pending |
| 15-02-01 | 02 | 1 | TOP-03 | manual-only | Visual: character cards show no tagline | N/A | ⬜ pending |
| 15-03-01 | 03 | 1 | TOP-04 | manual-only | Visual: default sort is recently updated | N/A | ⬜ pending |
| 15-03-02 | 03 | 1 | TOP-04 | build | `npm run build` | ✅ | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- Existing infrastructure covers all phase requirements.
- `npm run build` provides TypeScript type-checking.
- No test framework installation needed — this is a visual mockup project.

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Ad banners auto-advance every 4-5s | TOP-02 | Visual animation timing | Load homepage, observe banners cycle automatically |
| Dot indicators reflect current banner | TOP-02 | Visual state | Watch dots highlight as banners auto-advance |
| Clicking dots navigates to correct banner | TOP-02 | User interaction | Click each dot, verify correct banner shows |
| Character cards show no tagline | TOP-03 | Visual layout | Browse character grid, confirm no description text |
| Default sort is "recently updated" | TOP-04 | Data ordering | Load homepage fresh, verify card order matches updatedAt descending |
| Sort dropdown includes "Recently Updated" | TOP-04 | UI presence | Open sort dropdown, verify option exists |
| "Clear filters" resets to recent default | TOP-04 | State reset | Apply filters, clear, verify sort returns to recent |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 15s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
