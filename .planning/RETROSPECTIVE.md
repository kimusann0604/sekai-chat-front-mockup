# Retrospective

## Milestone: v1.3 — ランキング・履歴・検索強化・プロフィール拡張

**Shipped:** 2026-03-17
**Phases:** 5 | **Plans:** 9

### What Was Built
- Ranking page with featured cards, list, tabs, period/category filters (nuqs URL state)
- Public creator page /c/[slug] with FANZA layout, follow system, sidebar integration
- YouTube-style history page with horizontal scroll, time grouping, show-all toggle
- Saved search bookmarks, search refinement UI, SkeletonButton unification
- 8-tab profile page (settings + activity history) with full i18n
- Service points + loyalty points display with earn/spend history

### What Worked
- Phase decomposition: splitting profile into Foundation (22) + Activity (23) kept each phase focused
- Reusable hooks: useScrollArrows extracted from TagChipBar, reused in HorizontalScrollRow
- SkeletonButton abstraction: unified 7 chat buttons into one shared component
- localStorage + custom event pattern: lightweight cross-component sync without global state
- nuqs URL state: consistent bookmarkable state across ranking and search pages

### What Was Inefficient
- Phases 17/18 from v1.2 were superseded — planning could have been deferred
- Summary frontmatter `one_liner` field not populated, requiring manual accomplishment extraction

### Patterns Established
- FANZA-style creator page layout (banner → avatar overlap → bio → stats → grid)
- Activity tab pattern: mock data array → filter state → filtered list rendering
- Points balance card pattern: gradient badge + large number + unit suffix
- Filter pill UI pattern: dark active / light inactive toggle

### Key Lessons
- localStorage + custom events is sufficient for cross-component sync in mockups
- Placing points above tabs (not inside a tab) ensures visibility without navigation
- myProfile namespace avoids i18n collisions with existing character profile keys

---

## Cross-Milestone Trends

| Milestone | Phases | Plans | Timeline | Net LOC |
|-----------|--------|-------|----------|---------|
| v1.0 MVP | 8 | 19 | 2 days | ~8,000 |
| v1.1 Feedback v2 | 4 | 12 | 1 day | ~2,000 |
| v1.2 Hashimoto v3 | 6 | 11 | 2 days | ~2,500 |
| v1.3 Ranking+ | 5 | 9 | 1 day | ~2,800 |

**Velocity trend:** Plans per phase decreasing (2.4 → 3.0 → 1.8 → 1.8) as phases become more focused.
**Quality trend:** All v1.3 phases passed verification on first attempt. No re-verifications needed.
