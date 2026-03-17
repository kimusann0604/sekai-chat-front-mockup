# Roadmap: Sekai Chat

## Overview

Build a complete frontend mockup of Sekai Chat -- a C2C NSFW anime character interaction platform -- that a dev agency can use as authoritative visual reference. Starting from an existing Next.js + Tailwind scaffold, seven phases deliver: a dark-themed foundation with age gate, the marketplace landing page with C2C identity, the character browse grid with social signals, the character profile and payment gate, the center-aligned novel game chat experience, the creator dashboard with publish status workflow, and the creator upload flow with analytics. All 51 v1 requirements (revised with 3 stakeholder feedbacks) are covered. Phase 8 applies UX feedback to refactor the top page, integrate creator tools into MyPage, fix image assets, and polish UI quality.

## Milestones

- &#x2705; **v1.0 MVP** - Phases 1-8 (shipped 2026-03-12)
- &#x2705; **v1.1 Feedback v2** - Phases 9-12 (shipped 2026-03-13)
- &#x2705; **v1.2 Hashimoto Feedback v3** - Phases 13-16.2 (shipped 2026-03-17)
- &#x1F6A7; **v1.3 ランキング・履歴・検索強化・プロフィール拡張** - Phases 19-23 (in progress)

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

Decimal phases appear between their surrounding integers in numeric order.

<details>
<summary>v1.0 MVP (Phases 1-8) - SHIPPED 2026-03-12</summary>

- [x] **Phase 1: Foundation** - Responsive layouts, real character assets, and age gate (dark theme removed per user decision)
- [x] **Phase 2: Landing Page** - Marketplace identity, global navigation, login screen, and user-focused entry
- [x] **Phase 3: Character Browse** - Character card grid with social signals, tags, creator info, and filtering (completed 2026-03-11)
- [x] **Phase 4: Character Profile and Payment** - Character detail page, pricing tiers, and click-through payment gate (completed 2026-03-12)
- [x] **Phase 5: Chat Experience** - Center-aligned novel game layout, voice-style text, social features, and toggleable log (completed 2026-03-12)
- [ ] **Phase 6: Creator Dashboard and Management** - KPI overview, per-character stats, publish status workflow, and character list management
- [ ] **Phase 7: Creator Upload and Analytics** - Multi-image upload with guideline consent, character settings, and per-character analytics
- [x] **Phase 8: UX Refactoring** - User-first top page, MyPage creator integration, image fixes, UI quality polish (completed 2026-03-12)

</details>

<details>
<summary>v1.1 Feedback v2 (Phases 9-12) - SHIPPED 2026-03-13</summary>

- [x] **Phase 9: Iguchi Feedback v2** - LP削除、常時CTA、オートフィルログイン、キャラ詳細→チャット統合、収益棒グラフ化
- [x] **Phase 10: Komine Feedback v2** - クリエイタースタジオ独立化・認証ポップアップ (completed 2026-03-13)
- [x] **Phase 11: Hashimoto Feedback v2** - テキスト検索、プレイ済み/更新タグ、カード価格バッジ移動、即チャット導線、課金ポップアップ、キャラ情報画面、お気に入り強調、ショップ導線 (completed 2026-03-13)
- [x] **Phase 12: UX Review v2 (Saitou)** - TOPページにジャンル分けタブ、最近のチャットセクション追加、マイページ名称変更 (completed 2026-03-13)

</details>

<details>
<summary>v1.2 Hashimoto Feedback v3 (Phases 13-16.2) - SHIPPED 2026-03-17</summary>

- [x] **Phase 13: Layout Foundation** - AppShell + LeftSidebar + GlobalNav utility bar + auth-gated FAB (completed 2026-03-16)
- [x] **Phase 14: Search Consolidation** - Unified search bar in GlobalNav + nuqs URL state + genre-to-tag migration (completed 2026-03-16)
- [x] **Phase 15: Homepage Simplification** - Ad banner carousel + card cleanup + default sort + recent chats removal (completed 2026-03-16)
- [x] **Phase 16: Chat Immersion** - Header removal + skeleton floating buttons + collapsible intro + comment toggle (completed 2026-03-17)
- [x] **Phase 16.1: Komine v3 Feedback** - キャラカード状態バッジ、ショップ法的表記・決済注意事項 (completed 2026-03-17) (INSERTED)
- [x] **Phase 16.2: YouTube風UI改修** - 検索サジェスト、TagChipBar横スクロール化、マイページ整理 (completed 2026-03-17) (INSERTED)
- [ ] ~~**Phase 17: New Pages**~~ - Superseded by v1.3 (requirements carried forward to Phases 19-23)
- [ ] ~~**Phase 18: Polish & Integration**~~ - Superseded by v1.3 (QA will be handled within each v1.3 phase)

</details>

### v1.3 ランキング・履歴・検索強化・プロフィール拡張 (In Progress)

- [x] **Phase 19: Ranking Page** - ランキング専用ページ: TOP1-3フィーチャーカード、TOP4-20リスト、期間/カテゴリ切替 (completed 2026-03-17)
- [x] **Phase 20: Creator Page** - 公開クリエイターページ: プロフィール、キャラグリッド、フォロー機能、カードからのリンク (completed 2026-03-17)
- [x] **Phase 21: History & Search Enhancement** - 履歴YouTube風UI、検索追加フィルター、検索条件保存、チャットボタン統一 (completed 2026-03-17)
- [x] **Phase 22: Profile Foundation** - プロフィールタブレイアウト、基本情報/ログイン/カード/クリエイター設定/サービス利用 (completed 2026-03-17)
- [x] **Phase 23: Profile Activity & Points** - チャット/コメント/購入履歴タブ、サービスポイント、ロイヤリティポイント (completed 2026-03-17)

## Phase Details

<details>
<summary>v1.2 Phase Details (Phases 13-16.2) - SHIPPED</summary>

### Phase 13: Layout Foundation
**Goal**: The application renders within a new spatial model where a left sidebar provides primary navigation on desktop, a hamburger drawer provides it on mobile, and the top bar serves only as a utility bar (logo + search + avatar)
**Depends on**: Phase 12
**Requirements**: NAV-01, NAV-02, NAV-03, NAV-04, NAV-05, NAV-06, TOP-01
**Success Criteria** (what must be TRUE):
  1. On desktop, a left sidebar is visible with links to Home, Favorites, History, Ranking, Shop, and Creator Studio -- and can collapse to an icon rail
  2. On mobile, tapping a hamburger icon opens the sidebar as a drawer overlay, while the bottom tab bar remains unchanged
  3. The top GlobalNav shows only logo, search bar placeholder, and user avatar -- all former nav links have moved to the sidebar
  4. "Recent Chats" section no longer appears on the homepage body; it is accessible from the sidebar
  5. The character creation FAB is hidden when the user is not logged in
**Plans:** 2/2 plans complete
Plans:
- [x] 13-01-PLAN.md -- AppShell + LeftSidebar + GlobalNav utility bar refactor
- [x] 13-02-PLAN.md -- Homepage Recent Chats removal + FAB auth gate

### Phase 14: Search Consolidation
**Goal**: Users can discover characters, creators, and tags from a single prominent search bar with URL-bookmarkable state, and tag chips replace the old genre tabs as the primary filter mechanism
**Depends on**: Phase 13
**Requirements**: SRCH-01, SRCH-02, SRCH-03, SRCH-04
**Success Criteria** (what must be TRUE):
  1. A prominent search bar is embedded in the GlobalNav utility bar at the top of every page
  2. Typing in the search bar returns results across characters, creators, and tags in a unified dropdown
  3. Active search/filter conditions are reflected in the URL query parameters and can be bookmarked or shared
  4. Genre tabs no longer exist; tag chips serve as the primary filtering mechanism on the browse page
**Plans:** 2/2 plans complete
Plans:
- [x] 14-01-PLAN.md -- nuqs setup + GlobalNav search activation + SearchDropdown
- [x] 14-02-PLAN.md -- TagChipBar + genre tab removal + homepage URL state wiring

### Phase 15: Homepage Simplification
**Goal**: The homepage content area is streamlined with an ad banner carousel, simplified character cards, and recently-updated characters as the default sort order
**Depends on**: Phase 14
**Requirements**: TOP-02, TOP-03, TOP-04
**Success Criteria** (what must be TRUE):
  1. The FeaturedCarousel is replaced by an ad banner carousel with auto-slide and dot indicators
  2. Character cards no longer display a tagline/free-text description -- thumbnails are the visual focus
  3. The default character display order is "recently updated" rather than popularity or manual curation
**Plans:** 1/1 plans complete
Plans:
- [x] 15-01-PLAN.md -- AdBannerCarousel + tagline removal + default sort change to recently updated

### Phase 16: Chat Immersion
**Goal**: The chat page delivers maximum immersion by removing the opaque header, relocating actions to floating skeleton-style buttons, and providing collapsible character info and comments as a toggle below the chat
**Depends on**: Phase 13
**Requirements**: CHAT-01, CHAT-02, CHAT-03, CHAT-04
**Success Criteria** (what must be TRUE):
  1. The chat page has no opaque header bar -- the full viewport is dedicated to the chat experience
  2. Actions (back, profile, favorite, like, comment, shop) appear as translucent floating skeleton-style buttons overlaid on the chat area
  3. Character introduction is collapsed by default; tapping a button expands it below the chat viewport
  4. Comments section appears below the chat and is toggled mutually exclusively with character intro (only one visible at a time, both can be hidden)
**Plans:** 2/2 plans complete
Plans:
- [x] 16-01-PLAN.md -- Shell hiding + header removal + floating skeleton-style action buttons
- [x] 16-02-PLAN.md -- Collapsible character intro panel + comments bottom panel + mutual exclusion toggle

### Phase 16.1: Komine v3 Feedback (INSERTED)
**Goal:** Character cards express played/updated status via compact thumbnail overlay badges instead of text rows, and the shop page provides comprehensive gift merit explanations, legal notice links, and payment disclaimers per Japanese e-commerce standards
**Requirements**: KV3-01, KV3-02, KV3-03, KV3-04
**Depends on:** Phase 16
**Success Criteria** (what must be TRUE):
  1. Character cards show played/updated status as small pill badges overlaid on the thumbnail, not as a separate icon row below tags
  2. The shop page gift section includes a merit summary explaining what support gifts can do (relationship, reactions, fan rank)
  3. The GiftModal confirm step shows benefit descriptions before payment notices
  4. A comprehensive payment disclaimer section appears on the shop page with all Komine-specified items (minors, refunds, expiry, auto-renewal, etc.)
  5. The legal footer on the shop page has enhanced visibility with heading and underlined links
**Plans:** 2/2 plans complete
Plans:
- [x] 16.1-01-PLAN.md -- Character card status badges (thumbnail overlay)
- [x] 16.1-02-PLAN.md -- Shop gift merit + payment disclaimers + legal footer enhancement

### Phase 16.2: YouTube風UI改修 (INSERTED)
**Goal:** The search bar shows YouTube-style focus suggestions (recent searches + trending), the TagChipBar renders as a YouTube-style horizontal scroll bar with "All" button and scroll arrows, and MyPage is cleaned up with redundant sections removed
**Requirements**: YT-01, YT-02, YT-03, YT-04, YT-05, YT-06, YT-07
**Depends on:** Phase 16
**Success Criteria** (what must be TRUE):
  1. Focusing the empty search bar opens a dropdown with "Recent Searches" (localStorage-backed) and "Trending Searches" sections
  2. Search history items can be individually deleted or cleared all at once, and persist across page refreshes
  3. TagChipBar displays as a horizontal scroll bar with "All" reset button on the left and scroll arrows on desktop
  4. Selected tags show dark background, unselected show light background (YouTube-style pill colors)
  5. TagChipBar is integrated into the sticky filter bar below GlobalNav as a unified container
  6. MyPage has no "Recent Chats" section and the Creator Studio link is a simple text link
  7. MyPage has no redundant sticky header (AppShell provides GlobalNav)
**Plans:** 2/2 plans complete
Plans:
- [x] 16.2-01-PLAN.md -- Search focus-state enhancement (useSearchHistory hook + SearchDropdown two-mode + GlobalNav wiring)
- [x] 16.2-02-PLAN.md -- TagChipBar YouTube-style rewrite + homepage sticky integration + MyPage cleanup

### Phase 17: New Pages (Superseded by v1.3)
**Goal**: ~~Users can access a comprehensive tabbed profile page, browse a public creator page with character grid and follow functionality, and view full rankings on a dedicated page~~
**Status**: Superseded -- requirements carried forward to v1.3 Phases 19-23 with finer granularity
**Requirements**: ~~PROF-01~09, CRTR-01~05, RANK-01~02~~ (reassigned)

### Phase 18: Polish & Integration (Superseded by v1.3)
**Goal**: ~~All v1.2 features work cohesively across desktop and mobile viewports~~
**Status**: Superseded -- QA responsibilities distributed into each v1.3 phase's success criteria
**Requirements**: ~~cross-cutting QA~~ (no longer needed as separate phase)

</details>

### Phase 19: Ranking Page
**Goal**: Users can browse a dedicated ranking page that showcases top creators and characters with featured cards, list views, and flexible filtering by period and category
**Depends on**: Phase 16.2 (last shipped v1.2 phase)
**Requirements**: RANK-01, RANK-02, RANK-03, RANK-04, RANK-05, RANK-06
**Success Criteria** (what must be TRUE):
  1. A /ranking page exists and is accessible from the left sidebar "Ranking" link
  2. TOP 1-3 entries display as large featured cards with prominent visuals, rank badges, and key stats; TOP 4-20 display as a compact ranked list below
  3. Users can switch between "weekly" and "monthly" ranking periods, and the displayed rankings update accordingly
  4. Users can switch between "creator" and "character" tabs, each showing its own ranked list with appropriate card formats
  5. Users can apply category filters to narrow rankings within a specific genre/tag
**Plans:** 1/1 plans complete
Plans:
- [x] 19-01-PLAN.md -- Data layer + ranking page UI (featured cards, list, tabs, filters)

### Phase 20: Creator Page
**Goal**: Users can view a public creator profile page with bio, follower count, and a grid of all their characters, and can follow creators from anywhere in the app
**Depends on**: Phase 19
**Requirements**: CRTR-01, CRTR-02, CRTR-03, CRTR-04, CRTR-05
**Success Criteria** (what must be TRUE):
  1. A public creator page exists at /c/[slug] with a FANZA/circle-page-style layout showing avatar, banner image, creator name, self-introduction text, and follower count
  2. The creator page displays a grid of all characters by that creator, reusing the existing CharacterCard component
  3. A "Follow" button on the creator page toggles follow state, and followed creators appear in the left sidebar's dedicated section
  4. The "by CreatorName" text on character cards throughout the app is a clickable link that navigates to that creator's public page
**Plans:** 2/2 plans complete
Plans:
- [x] 20-01-PLAN.md -- Creator data model + /c/[slug] page with FANZA layout + character grid
- [x] 20-02-PLAN.md -- "by CreatorName" clickable links + follow system + sidebar integration

### Phase 21: History & Search Enhancement
**Goal**: Users can browse their chat history in a YouTube-style horizontal scroll layout, apply additional filters to search results, save search conditions for reuse, and see consistent skeleton-style chat buttons across all contexts
**Depends on**: Phase 19
**Requirements**: HIST-01, HIST-02, HIST-03, SRCH-05, SRCH-06, CHAT-05
**Success Criteria** (what must be TRUE):
  1. The history page displays chat sessions as YouTube-style horizontal scroll card rows, grouped by time period (today, this week, older)
  2. Each history section has a "show all" button that expands to a full grid view of that section's items
  3. Horizontal scroll rows have left/right navigation arrows that appear on desktop hover
  4. On the search results page, users can apply additional refinement filters (sort, price range, tags) without losing the original search query
  5. Users can save the current search URL as a named bookmark/favorite from within the search results, and access saved searches from a visible location
**Plans:** 2/2 plans complete
Plans:
- [x] 21-01-PLAN.md -- History page with YouTube-style horizontal scroll, time-period grouping, useScrollArrows extraction
- [x] 21-02-PLAN.md -- Search refinement enhancement, saved searches, SkeletonButton unification

### Phase 22: Profile Foundation
**Goal**: Users can access a redesigned profile page with a tabbed layout covering account settings, payment methods, creator-specific configuration, and service usage information
**Depends on**: Phase 20
**Requirements**: PROF-01, PROF-02, PROF-03, PROF-04, PROF-05, PROF-06
**Success Criteria** (what must be TRUE):
  1. The profile page uses a tabbed layout that organizes settings and information into clearly separated sections
  2. A "Basic Info" tab displays username, avatar, and display name in an editable form layout
  3. A "Login Info" tab shows email address, password change button, and linked social accounts
  4. A "Payment" tab displays registered credit cards in a list with an "add card" button
  5. A "Creator Settings" tab is visible only when the user has a creator account, showing bank account info and creator display name
  6. A "Service Usage" tab shows subscription status, next billing date, and usage limits
**Plans:** 2/2 plans complete
Plans:
- [x] 22-01-PLAN.md -- Tab infrastructure + BasicInfoTab + LoginInfoTab + PaymentTab
- [x] 22-02-PLAN.md -- CreatorSettingsTab + ServiceUsageTab + wiring completion

### Phase 23: Profile Activity & Points
**Goal**: Users can review their activity history (chats, comments, purchases) and view their point balances (service points and loyalty points) from within the profile page
**Depends on**: Phase 22
**Requirements**: PROF-07, PROF-08, PROF-09, PROF-10, PROF-11
**Success Criteria** (what must be TRUE):
  1. A "Chat History" tab lists all past chat sessions with character name, last message preview, and date -- with a search/filter input
  2. A "Comments" tab lists all comments the user has posted, showing the target character, comment text, and date
  3. A "Purchase History" tab lists all transactions with date, item, amount, and type -- with a type filter (subscription, gift, point purchase)
  4. Service point balance is displayed prominently in the profile header or a dedicated section, showing current balance
  5. Loyalty point (T-point style) balance and recent earn/spend history are displayed in a dedicated section with clear labeling

**Plans:** 2/2 plans complete
Plans:
- [ ] 23-01-PLAN.md -- ChatHistoryTab + CommentsTab + PurchaseHistoryTab (activity history tabs)
- [ ] 23-02-PLAN.md -- PointsSection (service points + loyalty points with history)

## Progress

**Execution Order:**
Phases execute in numeric order: 1 -> 2 -> 3 -> 4 -> 5 -> 6 -> 7 -> 8 -> 9 -> 10 -> 11 -> 12 -> 13 -> 14 -> 15 -> 16 -> 16.1 -> 16.2 -> 19 -> 20 -> 21 -> 22 -> 23

| Phase | Milestone | Plans Complete | Status | Completed |
|-------|-----------|----------------|--------|-----------|
| 1. Foundation | v1.0 | 2/2 | Complete | 2026-03-11 |
| 2. Landing Page | v1.0 | 2/2 | Complete | 2026-03-12 |
| 3. Character Browse | v1.0 | 2/2 | Complete | 2026-03-11 |
| 4. Character Profile and Payment | v1.0 | 2/2 | Complete | 2026-03-12 |
| 5. Chat Experience | v1.0 | 2/2 | Complete | 2026-03-12 |
| 6. Creator Dashboard and Management | v1.0 | 2/2 | Complete | 2026-03-12 |
| 7. Creator Upload and Analytics | v1.0 | 2/2 | Complete | 2026-03-12 |
| 8. UX Refactoring | v1.0 | 3/3 | Complete | 2026-03-12 |
| 9. Iguchi Feedback v2 | v1.1 | 5/5 | Complete | 2026-03-13 |
| 10. Komine Feedback v2 | v1.1 | 2/2 | Complete | 2026-03-13 |
| 11. Hashimoto Feedback v2 | v1.1 | 3/3 | Complete | 2026-03-13 |
| 12. UX Review v2 (Saitou) | v1.1 | 2/2 | Complete | 2026-03-13 |
| 13. Layout Foundation | v1.2 | 2/2 | Complete | 2026-03-16 |
| 14. Search Consolidation | v1.2 | 2/2 | Complete | 2026-03-16 |
| 15. Homepage Simplification | v1.2 | 1/1 | Complete | 2026-03-16 |
| 16. Chat Immersion | v1.2 | 2/2 | Complete | 2026-03-17 |
| 16.1 Komine v3 Feedback | v1.2 | 2/2 | Complete | 2026-03-17 |
| 16.2 YouTube風UI改修 | v1.2 | 2/2 | Complete | 2026-03-17 |
| ~~17. New Pages~~ | v1.2 | - | Superseded by v1.3 | - |
| ~~18. Polish & Integration~~ | v1.2 | - | Superseded by v1.3 | - |
| 19. Ranking Page | v1.3 | 1/1 | Complete | 2026-03-17 |
| 20. Creator Page | v1.3 | 2/2 | Complete | 2026-03-17 |
| 21. History & Search Enhancement | v1.3 | 2/2 | Complete | 2026-03-17 |
| 22. Profile Foundation | v1.3 | 2/2 | Complete | 2026-03-17 |
| 23. Profile Activity & Points | 2/2 | Complete    | 2026-03-17 | - |
