# Roadmap: Sekai Chat

## Overview

Build a complete frontend mockup of Sekai Chat -- a C2C NSFW anime character interaction platform -- that a dev agency can use as authoritative visual reference. Starting from an existing Next.js + Tailwind scaffold, seven phases deliver: a dark-themed foundation with age gate, the marketplace landing page with C2C identity, the character browse grid with social signals, the character profile and payment gate, the center-aligned novel game chat experience, the creator dashboard with publish status workflow, and the creator upload flow with analytics. All 51 v1 requirements (revised with 3 stakeholder feedbacks) are covered. Phase 8 applies UX feedback to refactor the top page, integrate creator tools into MyPage, fix image assets, and polish UI quality.

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

Decimal phases appear between their surrounding integers in numeric order.

- [x] **Phase 1: Foundation** - Responsive layouts, real character assets, and age gate (dark theme removed per user decision)
- [x] **Phase 2: Landing Page** - Marketplace identity, global navigation, login screen, and user-focused entry
- [x] **Phase 3: Character Browse** - Character card grid with social signals, tags, creator info, and filtering (completed 2026-03-11)
- [x] **Phase 4: Character Profile and Payment** - Character detail page, pricing tiers, and click-through payment gate (completed 2026-03-12)
- [x] **Phase 5: Chat Experience** - Center-aligned novel game layout, voice-style text, social features, and toggleable log (completed 2026-03-12)
- [ ] **Phase 6: Creator Dashboard and Management** - KPI overview, per-character stats, publish status workflow, and character list management
- [ ] **Phase 7: Creator Upload and Analytics** - Multi-image upload with guideline consent, character settings, and per-character analytics
- [x] **Phase 8: UX Refactoring** - User-first top page, MyPage creator integration, image fixes, UI quality polish (completed 2026-03-12)
- [x] **Phase 9: Iguchi Feedback v2** - LP削除、常時CTA、オートフィルログイン、キャラ詳細→チャット統合、収益棒グラフ化
- [x] **Phase 10: Komine Feedback v2** - クリエイタースタジオ独立化・認証ポップアップ (completed 2026-03-13)
- [x] **Phase 11: Hashimoto Feedback v2** - テキスト検索、プレイ済み/更新タグ、カード価格バッジ移動、即チャット導線、課金ポップアップ、キャラ情報画面、お気に入り強調、ショップ導線 (completed 2026-03-13)

## Phase Details

### Phase 1: Foundation
**Goal**: Every screen in the app renders with a consistent dark theme, adapts to desktop and mobile viewports, uses real character images, and blocks underage access
**Depends on**: Nothing (first phase)
**Requirements**: FOUND-01, FOUND-02, FOUND-03, FOUND-04
**Success Criteria** (what must be TRUE):
  1. All pages use dark backgrounds and light text consistent with OnlyFans/Pornhub aesthetic -- no white or light-gray surfaces visible
  2. Any page viewed on mobile (375px) and desktop (1440px) renders without horizontal scroll or broken layout
  3. Real character images appear in at least one placeholder screen (not stock photos or gray boxes)
  4. First-time visitor sees an age verification gate before any content loads
**Plans**: 2 plans

Plans:
- [x] 01-01-PLAN.md -- Age gate, mobile bottom tab bar, responsive layout containers, and real character image assets
- [~] 01-02-PLAN.md -- (removed per user decision -- dark theme not needed, keeping light theme)

### Phase 2: Landing Page
**Goal**: A visitor arriving at the root URL immediately understands this is a creator-powered character marketplace, can navigate to browse or login, and sees social proof
**Depends on**: Phase 1
**Requirements**: TOP-01, TOP-02, TOP-03, TOP-04, TOP-05, TOP-06, TOP-07
**Success Criteria** (what must be TRUE):
  1. Global nav bar shows User-facing links before Creator links, includes a Shop link, and appears on all pages
  2. Hero section communicates C2C marketplace identity with creator-powered messaging and social proof numbers
  3. Creator section includes a monetization teaser link inviting creators to earn
  4. Login/account creation screen is accessible from the nav and presents a user-focused entry (not a creator signup form)
  5. Default entry point lands users on character browsing, with creator tools tucked into a MyPage area
**Plans**: 2 plans

Plans:
- [x] 02-01-PLAN.md -- Global navigation bar, marketplace hero with social proof, featured characters, and creator monetization teaser
- [x] 02-02-PLAN.md -- Login/account creation screen with login/signup toggle and social login placeholders

### Phase 3: Character Browse
**Goal**: Users can discover characters through a rich card grid that shows creator identity, social engagement signals, and supports filtering
**Depends on**: Phase 2
**Requirements**: BROWSE-01, BROWSE-02, BROWSE-03, BROWSE-04, BROWSE-05, BROWSE-06, BROWSE-07, BROWSE-08, BROWSE-09
**Success Criteria** (what must be TRUE):
  1. Character grid displays cards with thumbnail, name, tagline, price indicator, creator name, attribute tags, and play/view count
  2. Each card shows like count and comment count, with comment preview accessible on interaction
  3. Cards display IP certification badge for verified creators and support creator-customizable thumbnails
  4. User can filter and sort the grid by tags, price, or popularity
**Plans**: 2 plans

Plans:
- [x] 03-01-PLAN.md -- Extend Character data model with social fields and rebuild CharacterCard with rich browse signals
- [x] 03-02-PLAN.md -- Browse page filter/sort controls with tag chips, price filter, and sort dropdown

### Phase 4: Character Profile and Payment
**Goal**: Users can view a character's full detail page, understand pricing options, and click through a mock payment to unlock access
**Depends on**: Phase 3
**Requirements**: PROFILE-01, PROFILE-02, PROFILE-03, PAY-01, PAY-02
**Success Criteria** (what must be TRUE):
  1. Character detail page shows images, personality summary, tags, and all profile information
  2. Pricing tiers are visible (free preview vs paid tiers) with a clear CTA to proceed
  3. Payment gate page shows character preview, price, and unlock button
  4. Clicking through mock payment transitions the user into the chat screen as if payment succeeded
**Plans**: 2 plans

Plans:
- [x] 04-01-PLAN.md -- Character profile detail page with hero image, personality, tags, pricing tiers, and CTA to payment
- [x] 04-02-PLAN.md -- Payment gate page with mock payment flow and redirect to chat

### Phase 5: Chat Experience
**Goal**: Users interact with a character in a center-aligned novel game style layout with the character as visual centerpiece, voice-style dialogue, and social engagement features
**Depends on**: Phase 4
**Requirements**: CHAT-01, CHAT-02, CHAT-03, CHAT-04, CHAT-05, CHAT-06, CHAT-07, CHAT-08
**Success Criteria** (what must be TRUE):
  1. Desktop chat shows character visual centered with text input positioned below the character area (not a sidebar layout)
  2. Mobile chat shows character area at top with input below in a compact layout
  3. Character dialogue appears as voice-style text at the bottom of the character area, and a toggleable chat log can be shown or hidden
  4. Chat header provides character profile modal, favorite/bookmark button, shop link (cart icon), and like/comment access
**Plans**: 2 plans

Plans:
- [x] 05-01-PLAN.md -- Center-aligned novel game chat layout with voice-style text overlay and toggleable chat log
- [x] 05-02-PLAN.md -- Chat header social features: profile modal, favorite, shop link, like/comment

### Phase 6: Creator Dashboard and Management
**Goal**: Creators can see their portfolio performance at a glance, manage publish status for each character, and navigate to edit or analyze any character
**Depends on**: Phase 1
**Requirements**: DASH-01, DASH-02, DASH-03, DASH-04, DASH-05, DASH-06, DASH-07, MGMT-01, MGMT-02
**Success Criteria** (what must be TRUE):
  1. Dashboard top shows KPI summary (total revenue, active fans, total conversations) with OnlyFans/Pornhub creator page aesthetics
  2. Per-character cards display impression and conversation count graphs with publish status (draft/public/limited-public) and toggle
  3. Each character card shows "Chat test" as primary button and "Edit" as secondary, with navigation to analytics
  4. Character list supports sort, filter, and search, and shows all uploaded characters with key stats and publish status
**Plans**: 2 plans

Plans:
- [x] 06-01-PLAN.md -- Dark-themed KPI dashboard with aggregate stats, per-character mini bar charts, publish status toggles, and Chat Test/Edit button ordering
- [ ] 06-02-PLAN.md -- Sort/filter/search controls for character list and analytics navigation links

### Phase 7: Creator Upload and Analytics
**Goal**: Creators can upload new characters through an image-first flow with guideline consent, configure all settings with required tags, and view per-character performance analytics
**Depends on**: Phase 6
**Requirements**: UPLOAD-01, UPLOAD-02, UPLOAD-03, UPLOAD-04, UPLOAD-05, UPLOAD-06, UPLOAD-07, ANALYTICS-01, ANALYTICS-02
**Success Criteria** (what must be TRUE):
  1. Upload flow begins with guideline consent popup/checkbox before any fields appear
  2. Image upload area is positioned at top with multi-slot grid, drag-and-drop zone, thumbnail previews, and add-more button making multi-file upload immediately obvious
  3. Character creation form includes name, personality/backstory, enhanced settings, required tags field, and pricing tier selection
  4. Per-character analytics page shows impression and conversation graphs over time plus earnings breakdown
**Plans**: 2 plans

Plans:
- [ ] 07-01-PLAN.md -- Rebuild upload flow with guideline consent, multi-image grid, required tags, and pricing tier selection
- [ ] 07-02-PLAN.md -- Per-character analytics page with impression/conversation time-series graphs and earnings breakdown

### Phase 8: UXリファクタリング - ユーザーファースト化、マイページ統合、画像修正、UI品質改善

**Goal:** Top page becomes a character-browse-first experience, creator tools are integrated into MyPage as a tab, all broken image references are fixed, and UI quality is polished across all pages to dev-agency-reference standard
**Depends on:** Phase 7
**Requirements**: UX-01, UX-02, UX-03, UX-04
**Success Criteria** (what must be TRUE):
  1. Visiting / shows a character browse grid with filter/sort controls and a compact banner -- not the old hero+auth landing page
  2. MyPage has two tabs: Profile (user info, favorites) and My Characters (KPI, character management, create button)
  3. All image references use real Seira PNG paths, no broken sample GIF references remain
  4. Navigation is simplified to 2 links/tabs (Home, MyPage) across GlobalNav and MobileTabBar
  5. All pages have consistent spacing, typography, hover states, and professional polish
**Plans:** 3/3 plans complete

Plans:
- [x] 08-01-PLAN.md -- Top page user-first redesign, navigation simplification, image fixes, and i18n updates
- [ ] 08-02-PLAN.md -- MyPage tab integration with creator dashboard (Profile + My Characters tabs)
- [ ] 08-03-PLAN.md -- UI quality polish across all pages (CSS enhancements, component refinements, visual verification)

### Phase 9: Iguchi Feedback v2

**Goal:** 井口v2フィードバック5項目を実装 — LP削除、常時表示CTAボタン、デモ用オートフィルログイン、キャラ詳細→チャット統合、収益棒グラフ化
**Depends on:** Phase 8
**Requirements**: IGU-01, IGU-02, IGU-03, IGU-04, IGU-05
**Success Criteria** (what must be TRUE):
  1. トップページ(/)にLP的なバナー・ヒーロー要素が存在しない — キャラブラウズグリッドのみ表示
  2. 全ページで「キャラを作成」FABボタンが常に表示され、タップでクリエイターフォームに遷移できる
  3. ログインフォームに「デモアカウントで入る」ボタンがあり、ワンクリックでメール・パスワードが入力されログイン可能
  4. /user/character/[id]ルートが削除され、チャットページ下部スクロールでキャラ情報（プロフィール、タグ、価格）が閲覧可能
  5. 分析ページの収益セクションがトータル数値ではなく日別カテゴリ別棒グラフで表示される
**Plans**: 5 plans

Plans:
- [x] 09-01-PLAN.md -- LP的バナー要素をトップページから削除、ブラウズグリッドのみ表示
- [x] 09-02-PLAN.md -- 常時表示「キャラを作成」FABボタンをレイアウトに追加
- [x] 09-03-PLAN.md -- デモアカウントオートフィルボタンをログインフォームに追加
- [ ] 09-04-PLAN.md -- キャラ詳細ページ廃止、チャットページ下部に情報統合、カードリンク更新
- [ ] 09-05-PLAN.md -- 分析ページ収益セクションを日別カテゴリ別棒グラフに変更

## Progress

**Execution Order:**
Phases execute in numeric order: 1 -> 2 -> 3 -> 4 -> 5 -> 6 -> 7 -> 8 -> 9 -> 10 -> 11 -> 12

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Foundation | 2/2 | Complete | 2026-03-11 |
| 2. Landing Page | 2/2 | Complete | 2026-03-12 |
| 3. Character Browse | 2/2 | Complete | 2026-03-11 |
| 4. Character Profile and Payment | 2/2 | Complete | 2026-03-12 |
| 5. Chat Experience | 2/2 | Complete | 2026-03-12 |
| 6. Creator Dashboard and Management | 2/2 | Complete | 2026-03-12 |
| 7. Creator Upload and Analytics | 2/2 | Complete | 2026-03-12 |
| 8. UX Refactoring | 3/3 | Complete | 2026-03-12 |
| 9. Iguchi Feedback v2 | 5/5 | Complete | 2026-03-13 |
| 10. Komine Feedback v2 | 2/2 | Complete    | 2026-03-13 |
| 11. Hashimoto Feedback v2 | 3/3 | Complete    | 2026-03-13 |
| 12. UX Review v2 (Saitou) | 2/2 | Complete   | 2026-03-13 |

### Phase 10: Komine Feedback v2 - クリエイタースタジオ独立化・認証ポップアップ

**Goal:** マイページ内のクリエイター機能を独立した「クリエイタースタジオ」として分離し、未ログイン時のクリエイタースタジオ進入・重要アクション時にログインポップアップを表示する
**Depends on:** Phase 9
**Requirements**: KOM-01, KOM-02, KOM-03
**Success Criteria** (what must be TRUE):
  1. /creatorがマイページとは独立したクリエイタースタジオとして機能し、KPI・キャラ管理・新規作成が可能
  2. マイページからクリエイター関連タブ(My Characters)が削除され、プロフィール・お気に入りのみ表示
  3. 未ログインで/creator進入時にログイン/登録モーダルが表示される（ページリダイレクトではない）
  4. TOPページ・ブラウズ・チャット初回体験はログイン不要で閲覧可能
  5. 会話継続・お気に入り追加・購入アクション時にログインポップアップが表示される
  6. GlobalNav・MobileTabBarに「クリエイタースタジオ」への導線がある
**Plans:** 2/2 plans complete

Plans:
- [ ] 10-01-PLAN.md -- クリエイタースタジオ独立化: AuthModal作成、MyPage簡素化、ナビ更新、FAB更新
- [ ] 10-02-PLAN.md -- 認証ポップアップ配線: クリエイタースタジオ進入ガード、チャットページアクションガード

### Phase 11: Hashimoto Feedback v2 - テキスト検索、プレイ済み/更新タグ、カード価格バッジ移動、即チャット導線、課金ポップアップ、キャラ情報画面、お気に入り強調、ショップ導線

**Goal:** 橋本v2フィードバック8項目を実装 — ブラウズにテキスト検索追加、プレイ済み/更新タグ表示、価格バッジ左上移動、即チャット導線、チャット内課金ポップアップ、YouTube概要欄的キャラ情報画面、お気に入り強調表示、ショップ導線追加
**Depends on:** Phase 10
**Requirements**: HASH-01, HASH-02, HASH-03, HASH-04, HASH-05, HASH-06, HASH-07, HASH-08
**Success Criteria** (what must be TRUE):
  1. ブラウズページにテキスト検索入力欄があり、名前・タグライン・クリエイター名で検索可能。既存のタグ・価格フィルタと併用して絞り込みが可能（FANZA的UX）
  2. プレイ済みキャラに「プレイ済み」バッジ、更新キャラに「更新あり」バッジがカードに表示される
  3. 価格バッジ（無料/有料）がカードサムネイル左上に表示され、IP公認バッジはサムネイル下部の情報エリアに移動
  4. カードのサムネイルクリックで即チャットに遷移、情報エリアクリックでキャラ情報画面に遷移
  5. 有料キャラのチャット画面でプレミアム機能バナーが表示され、クリックでアンロックポップアップが表示される（ページ遷移なし）
  6. /user/character/[id]にキャラ情報画面が存在し、YouTube概要欄的な自由テキスト、外部リンク、クリエイターの他キャラ、事前アンロックセクションがある
  7. お気に入り登録キャラにリングハイライトが表示される
  8. GlobalNav・MobileTabBarにショップ導線がある
**Plans:** 3/3 plans complete

Plans:
- [ ] 11-01-PLAN.md -- テキスト検索追加、カードバッジ位置変更（価格→左上、IP→情報エリア）、プレイ済み/更新タグ、お気に入りハイライト
- [ ] 11-02-PLAN.md -- キャラクター情報画面作成（YouTube概要欄的UI）、ショップ導線追加
- [ ] 11-03-PLAN.md -- カード分割クリック導線（サムネ→チャット、情報→情報画面）、チャット内課金ポップアップ

### Phase 12: UXレビューv2（齋藤フィードバック）反映 — TOPページにジャンル分けタブ、最近のチャットセクション追加、マイページ名称変更

**Goal:** 齋藤v2フィードバック3項目を実装 — TOPページにLATCH式ジャンル分けタブでキャラをカテゴリ別表示、最近のチャットセクションで再訪UX向上、マイページ名称を「プロフィール」に変更
**Depends on:** Phase 11
**Requirements**: SAITOU-01, SAITOU-02, SAITOU-03
**Success Criteria** (what must be TRUE):
  1. TOPページにジャンルタブ(おすすめ/学園/恋愛/クール/ファンタジー)が表示され、タブ切り替えでキャラがジャンル別に絞り込まれる
  2. 各ジャンルの表示数がPC最大10件・SP最大4件に制限される
  3. TOPページに「最近のチャット」セクションが表示され、キャラアイコン・名前・最終メッセージ・更新時間が表示される
  4. 最近のチャットデータがlocalStorageに保持され、ページリロード後も維持される
  5. ナビゲーション・マイページヘッダーの「マイページ」が「プロフィール」に変更されている
**Plans:** 2/2 plans complete

Plans:
- [x] 12-01-PLAN.md -- TOPページにジャンル分けタブ(LATCH式カテゴリ)と最近のチャットセクション追加
- [ ] 12-02-PLAN.md -- マイページ名称を「プロフィール」に変更（i18n・ナビ・ヘッダー更新）
