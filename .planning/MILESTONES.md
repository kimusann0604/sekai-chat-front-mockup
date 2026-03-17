# Milestones

## v1.3 ランキング・履歴・検索強化・プロフィール拡張 (Shipped: 2026-03-17)

**Phases completed:** 5 phases (19-23), 9 plans, 17 task commits
**Timeline:** 2026-03-17 (~2.5 hours)
**Files:** 33 files changed, +3,248 / -416 lines
**Total codebase:** 13,294 lines TypeScript

**Key accomplishments:**
- Ranking page with TOP 1-3 featured cards, TOP 4-20 list, creator/character tabs, period toggle, and category filters (all URL-bookmarkable via nuqs)
- Public creator profile page at /c/[slug] with FANZA-style layout, clickable "by CreatorName" links across 6 surfaces, follow system with sidebar integration
- YouTube-style /history page with time-grouped horizontal scroll rows, reusable useScrollArrows hook
- Saved search bookmarks with localStorage persistence, SkeletonButton unifying all chat floating buttons
- Tabbed MyPage redesign with 8 tabs (Basic Info, Login, Payment, Creator Settings, Service Usage, Chat History, Comments, Purchase History)
- Points system with service points + loyalty points displayed above tab bar with earn/spend history

**Tech debt accepted:**
- ChatHistoryTab session rows show cursor-pointer but lack navigation to /user/chat/[id]

---

