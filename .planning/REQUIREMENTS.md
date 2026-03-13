# Requirements: Sekai Chat

**Defined:** 2026-03-10
**Revised:** 2026-03-10 (integrated feedback from Iguchi, Komine, Hashimoto)
**Core Value:** A complete, polished frontend mockup that a dev agency can reference to build the exact look and feel of the Sekai Chat platform

## v1 Requirements

Requirements for the MVP frontend mockup. Each maps to roadmap phases.

### Foundation

- [ ] **FOUND-01**: App uses dark theme across all screens (OnlyFans/Pornhub-style dark backgrounds)
- [x] **FOUND-02**: All screens are responsive with both desktop and mobile layouts
- [x] **FOUND-03**: Real character images and video screenshots inserted into mockup
- [x] **FOUND-04**: Age gate screen shown on first visit

### Landing Page

- [x] **TOP-01**: User -> Creator nav order in global navigation (users are primary audience)
- [x] **TOP-02**: Hero section includes C2C marketplace messaging ("creator-powered platform")
- [x] **TOP-03**: Social proof numbers displayed (registered characters, active users, etc.)
- [x] **TOP-04**: Shop/store link in global navigation bar
- [x] **TOP-05**: Creator monetization teaser link on creator section
- [x] **TOP-06**: Login/account creation screen mockup
- [x] **TOP-07**: User-focused entry point (character browsing first, creator tools in MyPage area)

### User - Browse

- [x] **BROWSE-01**: User can view character card grid with thumbnail, name, tagline, and price indicator
- [x] **BROWSE-02**: User can filter/sort characters by tags, price, or popularity
- [x] **BROWSE-03**: Character cards display IP certification badge for verified creators
- [x] **BROWSE-04**: Creator name displayed on character cards
- [x] **BROWSE-05**: Attribute tags displayed on character cards
- [x] **BROWSE-06**: Play/view count displayed on character cards
- [x] **BROWSE-07**: Like count displayed on character cards
- [x] **BROWSE-08**: Comment count/preview accessible on characters
- [x] **BROWSE-09**: Creator-customizable thumbnail on character cards

### User - Character Profile

- [x] **PROFILE-01**: User can view character detail page with images, personality summary, and tags
- [x] **PROFILE-02**: User can see character pricing tiers (free preview vs paid access)
- [x] **PROFILE-03**: User can click CTA to proceed to payment gate

### User - Payment

- [x] **PAY-01**: User sees payment gate page before accessing chat (character preview + price + unlock button)
- [x] **PAY-02**: User can click through mock payment and proceed to chat as if paid

### User - Chat

- [x] **CHAT-01**: Center-aligned layout with character visual as centerpiece, text input positioned below character area
- [x] **CHAT-02**: Mobile chat: character area top, input below, compact layout
- [x] **CHAT-03**: Voice playback style text display at bottom of character area (character "speaks")
- [x] **CHAT-04**: Toggleable chat log (show/hide button, not always visible)
- [x] **CHAT-05**: Character profile modal/link from chat header with tags displayed
- [x] **CHAT-06**: Favorite/bookmark button in chat header
- [x] **CHAT-07**: Shop link (subtle cart icon) in chat interface
- [x] **CHAT-08**: Like/comment on character accessible from chat screen

### Creator - Dashboard

- [x] **DASH-01**: Dashboard home with overview of all characters and aggregate stats
- [x] **DASH-02**: Per-character KPI cards with impression and conversation count graphs
- [x] **DASH-03**: Dashboard design references OnlyFans/Pornhub creator page aesthetics
- [x] **DASH-04**: KPI summary stats (total revenue, active fans, total conversations) at top of dashboard
- [x] **DASH-05**: Publish status per character: draft / public / limited-public with toggle
- [x] **DASH-06**: Button order: "Chat test" (primary) -> "Edit" (secondary) per character
- [x] **DASH-07**: Sort/filter/search controls for character list

### Creator - Upload

- [x] **UPLOAD-01**: Creator can upload multiple character images/sketches via a multi-slot grid UI
- [x] **UPLOAD-02**: Upload UI makes multi-file obvious (drag-and-drop zone, thumbnails, add-more button)
- [x] **UPLOAD-03**: Creator can fill character profile: name, personality/backstory, enhanced settings
- [x] **UPLOAD-04**: Creator can set pricing (subscription tier or per-access price)
- [x] **UPLOAD-05**: Image upload positioned at top (mobile: top row, desktop: 2-column left layout)
- [x] **UPLOAD-06**: Guideline consent popup/checkbox before character creation begins
- [x] **UPLOAD-07**: Tags field (required) for search, filter, and ranking purposes

### Creator - Analytics

- [x] **ANALYTICS-01**: Creator can view per-character analytics with impression and conversation graphs over time
- [x] **ANALYTICS-02**: Creator can see earnings breakdown per character

### Creator - Management

- [x] **MGMT-01**: Creator can view list of all uploaded characters with publish status and key stats
- [x] **MGMT-02**: Creator can navigate to edit or view analytics for each character

### UX Refactoring

- [x] **UX-01**: Top page (/) shows character browse grid with filter/sort controls, not the old hero+auth landing page
- [x] **UX-02**: MyPage has two tabs: Profile (user info, favorites) and My Characters (KPI, character management)
- [x] **UX-03**: All image references use real Seira PNG paths, no broken sample GIF references
- [x] **UX-04**: Navigation simplified to 2 links/tabs (Home, MyPage) across GlobalNav and MobileTabBar

## v1.1 Requirements (Iguchi Feedback v2)

Requirements for the Iguchi v2 feedback milestone.

### UX Restructuring

- [x] **IGU-01**: LP的なページの削除 — 外部CMS管理のためアプリ内のLP的要素（ヒーロー、マーケティングバナー）を削除
- [x] **IGU-02**: 常時表示「キャラを作成」CTAボタン — IG/Twitterの「+」のように全ページで常にアクセス可能なFABボタン
- [x] **IGU-03**: ダミーアカウントオートフィルログイン — ログインフォームにデモアカウント情報をワンクリックで入力可能にする
- [x] **IGU-04**: キャラ詳細ページ廃止 → チャットページ下部に情報統合 — /user/character/[id]を削除し、チャットページ内で全情報を閲覧可能に
- [x] **IGU-05**: 収益内訳棒グラフ化 — 分析ページの収益をトータル表示から日別カテゴリ別棒グラフに変更

## v1.2 Requirements (Komine Feedback v2)

Requirements for the Komine v2 feedback milestone.

### Creator Studio Independence & Auth Popups

- [x] **KOM-01**: クリエイタースタジオ独立化 — マイページ内のクリエイター機能を独立した「クリエイタースタジオ」ページとして分離し、マイページはプロフィール・お気に入りのみ。GlobalNav・MobileTabBarにクリエイタースタジオ導線を追加
- [x] **KOM-02**: 認証ポップアップ（クリエイタースタジオ） — 未ログイン時にクリエイタースタジオ進入でログイン/登録モーダルを表示（ページリダイレクトではない）
- [x] **KOM-03**: 認証ポップアップ（重要アクション） — 会話継続・お気に入り追加・購入アクション時にログインポップアップを表示。TOPページ・ブラウズ・チャット初回体験はログイン不要

## v1.3 Requirements (Hashimoto Feedback v2)

Requirements for the Hashimoto v2 feedback milestone.

### Browse & Card Enhancements

- [x] **HASH-01**: テキスト検索 — タグ検索に加えてテキスト検索を追加。FANZA的な検索後絞り込み機能
- [x] **HASH-02**: プレイ済み/更新タグ — 過去にプレイしたキャラに「プレイ済み」タグ、更新されたキャラに「更新」タグを表示
- [x] **HASH-03**: 価格バッジ位置変更 — 無料/有料バッジを左上に移動（最重要情報）、IP公認はサムネイル下部の情報エリアに移動

### Navigation & Flow

- [x] **HASH-04**: 即チャット導線 — カードサムネイルクリックで即チャットに遷移、有料の場合はチャット内でアンロック
- [x] **HASH-05**: 課金ポップアップ — 有料コンテンツ到達時にページ遷移ではなくポップアップで課金要求。複数アンロックティア対応
- [x] **HASH-06**: キャラクター情報画面 — サムネイル下部情報エリアクリックでキャラ情報画面へ遷移。YouTube概要欄的な自由テキスト、外部リンク、他キャラリンク、事前アンロック
- [x] **HASH-07**: お気に入り強調 — お気に入り登録キャラを強調表示。お気に入り一覧からキャラ選択可能
- [x] **HASH-08**: ショップ導線 — トップページからショップに遷移できる導線を追加（サブスク登録含む、内容は別途検討）

## v1.4 Requirements (Saitou Feedback v2)

Requirements for the Saitou v2 UX review feedback milestone.

### TOP Page UX Enhancements

- [x] **SAITOU-01**: ジャンル分けタブ — TOPページにLATCH式ジャンルタブ(おすすめ/学園/恋愛/クール/ファンタジー)を追加。PC最大10件・SP最大4件表示
- [x] **SAITOU-02**: 最近のチャットセクション — TOPページに再訪UX向上のための「最近のチャット」セクション追加。キャラアイコン・名前・最終メッセージ・更新時間表示。localStorage永続化
- [x] **SAITOU-03**: マイページ名称変更 — ナビゲーション・マイページヘッダーの「マイページ」を「プロフィール」に変更（日英対応）

## v2 Requirements

Deferred to future release. Tracked but not in current roadmap.

### Enhanced Interaction

- **INTERACT-01**: Character animation state changes on each message (micro-interactions)
- **INTERACT-02**: AI-powered streaming text responses in chat
- **INTERACT-03**: Voice interaction with characters

### Social

- **SOCIAL-01**: User following/timeline feed
- **SOCIAL-02**: Creator-to-user messaging

### AI Assistance

- **AI-01**: AI auto-generate buttons for character personality/backstory settings
- **AI-02**: AI-assisted profile completion suggestions

### Engagement

- **ENGAGE-01**: Relationship/intimacy level visualization in chat
- **ENGAGE-02**: Character ranking system on browse page

### Admin

- **ADMIN-01**: Content moderation queue
- **ADMIN-02**: Creator payout/tax settings

## Out of Scope

| Feature | Reason |
|---------|--------|
| Working AI chat responses | Frontend mockup only -- no real AI integration |
| Real payment processing | Mock payment flow only -- no Stripe/card forms |
| Real user authentication | No real auth needed -- login screen is mockup only |
| Admin panel / moderation | Not relevant to visual reference for core product |
| Creator live streaming | Separate major feature set, outside MVP |
| Notification system | Secondary feature, adds noise to mockup |
| Content piracy protection | Backend concern, not a mockup screen |
| Social feed / following timeline | Social network complexity outside core product |
| AI auto-generate for character settings | Deferred to v2 per Komine feedback |
| Relationship/intimacy visualization | Deferred to v2 per Komine feedback |

## Traceability

Which phases cover which requirements. Updated during roadmap creation.

| Requirement | Phase | Status |
|-------------|-------|--------|
| FOUND-01 | Phase 1 | Pending |
| FOUND-02 | Phase 1 | Complete |
| FOUND-03 | Phase 1 | Complete |
| FOUND-04 | Phase 1 | Complete |
| TOP-01 | Phase 2 | Complete |
| TOP-02 | Phase 2 | Complete |
| TOP-03 | Phase 2 | Complete |
| TOP-04 | Phase 2 | Complete |
| TOP-05 | Phase 2 | Complete |
| TOP-06 | Phase 2 | Complete |
| TOP-07 | Phase 2 | Complete |
| BROWSE-01 | Phase 3 | Complete |
| BROWSE-02 | Phase 3 | Complete |
| BROWSE-03 | Phase 3 | Complete |
| BROWSE-04 | Phase 3 | Complete |
| BROWSE-05 | Phase 3 | Complete |
| BROWSE-06 | Phase 3 | Complete |
| BROWSE-07 | Phase 3 | Complete |
| BROWSE-08 | Phase 3 | Complete |
| BROWSE-09 | Phase 3 | Complete |
| PROFILE-01 | Phase 4 | Complete |
| PROFILE-02 | Phase 4 | Complete |
| PROFILE-03 | Phase 4 | Complete |
| PAY-01 | Phase 4 | Complete |
| PAY-02 | Phase 4 | Complete |
| CHAT-01 | Phase 5 | Complete |
| CHAT-02 | Phase 5 | Complete |
| CHAT-03 | Phase 5 | Complete |
| CHAT-04 | Phase 5 | Complete |
| CHAT-05 | Phase 5 | Complete |
| CHAT-06 | Phase 5 | Complete |
| CHAT-07 | Phase 5 | Complete |
| CHAT-08 | Phase 5 | Complete |
| DASH-01 | Phase 6 | Complete |
| DASH-02 | Phase 6 | Complete |
| DASH-03 | Phase 6 | Complete |
| DASH-04 | Phase 6 | Complete |
| DASH-05 | Phase 6 | Complete |
| DASH-06 | Phase 6 | Complete |
| DASH-07 | Phase 6 | Complete |
| MGMT-01 | Phase 6 | Complete |
| MGMT-02 | Phase 6 | Complete |
| UPLOAD-01 | Phase 7 | Complete |
| UPLOAD-02 | Phase 7 | Complete |
| UPLOAD-03 | Phase 7 | Complete |
| UPLOAD-04 | Phase 7 | Complete |
| UPLOAD-05 | Phase 7 | Complete |
| UPLOAD-06 | Phase 7 | Complete |
| UPLOAD-07 | Phase 7 | Complete |
| ANALYTICS-01 | Phase 7 | Complete |
| ANALYTICS-02 | Phase 7 | Complete |
| UX-01 | Phase 8 | Complete |
| UX-02 | Phase 8 | Complete |
| UX-03 | Phase 8 | Complete |
| UX-04 | Phase 8 | Complete |
| IGU-01 | Phase 9 | Complete |
| IGU-02 | Phase 9 | Complete |
| IGU-03 | Phase 9 | Complete |
| IGU-04 | Phase 9 | Complete |
| IGU-05 | Phase 9 | Complete |
| KOM-01 | Phase 10 | Complete |
| KOM-02 | Phase 10 | Complete |
| KOM-03 | Phase 10 | Complete |
| HASH-01 | Phase 11 | Complete |
| HASH-02 | Phase 11 | Complete |
| HASH-03 | Phase 11 | Complete |
| HASH-04 | Phase 11 | Complete |
| HASH-05 | Phase 11 | Complete |
| HASH-06 | Phase 11 | Complete |
| HASH-07 | Phase 11 | Complete |
| HASH-08 | Phase 11 | Complete |
| SAITOU-01 | Phase 12 | Complete |
| SAITOU-02 | Phase 12 | Complete |
| SAITOU-03 | Phase 12 | Complete |

**Coverage:**
- v1 requirements: 55 total (all complete)
- v1.1 requirements: 5 total (all complete)
- v1.2 requirements: 3 total (all complete)
- v1.3 requirements: 8 total (all complete)
- v1.4 requirements: 3 total (all complete)
- Mapped to phases: 74
- Unmapped: 0

---
*Requirements defined: 2026-03-10*
*Last updated: 2026-03-13 -- v1.4 Saitou Feedback v2 requirements added*
