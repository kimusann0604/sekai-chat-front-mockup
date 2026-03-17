# Sekai Chat

## What This Is

A frontend mockup/prototype for a C2C NSFW webapp where illustrators upload certified IP anime 2D characters and users interact with AI-powered characters (moving, talking) with OnlyFans-style monetization. This project is the visual reference that a dev agency will use to build the real application — no actual backend or functionality, just pixel-perfect UI flows.

## Core Value

A complete, polished frontend mockup that a dev agency can reference to build the exact look and feel of the Sekai Chat platform — covering both creator and user experiences end-to-end.

## Current Milestone: v1.3 ランキング・履歴・検索強化・プロフィール拡張

**Goal:** ランキングページ新設、履歴ページYouTube風表示、検索条件URL保存、プロフィール拡張（コメント/購入履歴、ポイントシステム）

**Target features:**
- ランキングページ: クリエイター/キャラクター切替タブ、週間/月間トップ、TOP1-3大カード＋TOP4-20リスト、フィルター切替
- 履歴ページ: YouTube風横スクロールカード表示、すべて表示ボタン、左右ナビ
- 検索強化: 検索結果からの追加絞り込み、検索条件のURL保存（お気に入り登録的）
- チャットボタン: スケルトンデザイン統一
- プロフィール拡張: コメント履歴、購入履歴、サービスポイント残高、ロイヤリティポイント（Tポイント的）

## Requirements

### Validated

**v1.0 (shipped):**
- [x] Responsive layouts, real character images, age gate
- [x] Character browse grid with social signals, tags, filtering
- [x] Center-aligned novel game chat layout with voice-style text
- [x] Creator dashboard with KPI, publish status, upload flow
- [x] MyPage integration with creator tools
- [x] Mock auth with login guard

**v1.1 (shipped):**
- [x] LP削除、常時CTA、オートフィルログイン
- [x] キャラ詳細→チャット統合、収益棒グラフ化
- [x] クリエイタースタジオ独立化・認証ポップアップ
- [x] テキスト検索、プレイ済み/更新タグ、即チャット導線、課金ポップアップ
- [x] キャラ情報画面、お気に入り強調、ショップ導線
- [x] ジャンルタブ、最近のチャット、マイページ名称変更

**v1.2 (shipped):**
- [x] 左サイドメニュー（YouTube/FANZA/candy.ai風）
- [x] 統合検索バー上部配置・検索サジェスト
- [x] ジャンルタブ廃止→タグ化（TagChipBar横スクロール）
- [x] 広告バナーカルーセル
- [x] チャットヘッダー非表示・スケルトンボタン・BottomPanel切替
- [x] キャラカード簡素化（自由テキスト削除・最近更新優先）
- [x] 未ログイン時FAB非表示
- [x] キャラカードYouTube風ステータスバッジ

### Active

**v1.3 ランキング・履歴・検索強化・プロフィール拡張:**
- [ ] ランキングページ（クリエイター/キャラクタータブ切替）
- [ ] ランキングTOP1-3フィーチャーカード＋TOP4-20リスト
- [ ] ランキング週間/月間トップ・フィルター切替
- [ ] 履歴ページ（YouTube風横スクロール）
- [ ] 検索結果からの追加絞り込み機能
- [ ] 検索条件のURL保存（お気に入り登録）
- [ ] チャットボタンスケルトンデザイン統一
- [ ] プロフィール：コメント履歴タブ
- [ ] プロフィール：購入履歴タブ
- [ ] プロフィール：サービスポイント残高表示
- [ ] プロフィール：ロイヤリティポイント表示

### Out of Scope

- Backend/API — This is a frontend-only mockup
- Real AI integration — No actual AI chat functionality
- Real payment processing — Mock payment flow only
- User authentication — No real auth, just UI screens
- Database/storage — No data persistence needed

## Context

- Existing Next.js + Tailwind CSS project (brownfield)
- Design references: OnlyFans (creator dashboard, monetization flow), Pornhub (creator page layout), Character.AI (chat interaction feel)
- Mixed aesthetic: adult platform dark theme layout + modern AI chat interaction feel
- Four rounds of stakeholder feedback integrated (Iguchi, Komine, Hashimoto v1-v2, Hashimoto v3) — see `.planning/feedback/`
- Hashimoto v3: YouTube/FANZA/candy.ai参考の左メニュー化、検索中心設計、チャット没入感、プロフィール充実化
- Komine: C2C marketplace identity must be visible (shop nav, social proof, User→Creator order, monetization teaser)
- Komine: Center-aligned chat layout (novel game style) to reduce eye movement, voice-style text
- Hashimoto: User-focused entry, login/account screen, attribute tags, likes/comments, creator name on cards
- Hashimoto: Chat input below character, toggleable log, publish status 3-tier
- Character display: center-aligned with character as visual centerpiece, input below
- Multi-image upload: UI must make it immediately obvious that multiple images/sketches can be uploaded

## Constraints

- **Tech stack**: Next.js + Tailwind CSS (existing project)
- **Scope**: Frontend mockup only — no real functionality
- **Purpose**: Dev agency reference — must be production-quality visual fidelity
- **Responsive**: Desktop and mobile layouts both critical

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Frontend-only mockup | Dev agency needs visual reference, not working prototype | — Pending |
| OnlyFans + Pornhub + Character.AI hybrid design | Mix of adult platform layout with AI chat interaction feel | — Pending |
| Center-aligned chat layout | Novel game style — input below character, reduces L-R eye movement (revised from eroge sidebar per Komine/Hashimoto feedback) | — Pending |
| Click-through payment mock | Shows payment UI, user clicks pay and proceeds to chat | — Pending |

| Left sidebar menu | YouTube/FANZA/candy.ai pattern — お気に入り・履歴・ランキングを格納 | — Pending |
| Unified search bar | キャラ+クリエイター+タグ統合検索、テキスト中心 | — Pending |
| Chat header removal | 没入感向上、ボタンはチャット空間上にスケルトンデザイン | — Pending |
| Genre → Tag | ジャンルタブ廃止、タグに統合（hashimoto v3） | — Pending |

| Ranking page (chub.ai reference) | クリエイター/キャラクタータブ切替、TOP1-3大カード＋リスト、フィルター | — Pending |
| Search URL bookmarking | 検索条件をURLに保存し、お気に入り登録的に使える | — Pending |
| Points system | サービスポイント＋ロイヤリティポイント（Tポイント的） | — Pending |

---
*Last updated: 2026-03-17 after v1.3 milestone start*
