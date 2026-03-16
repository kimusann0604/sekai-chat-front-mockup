# Sekai Chat

## What This Is

A frontend mockup/prototype for a C2C NSFW webapp where illustrators upload certified IP anime 2D characters and users interact with AI-powered characters (moving, talking) with OnlyFans-style monetization. This project is the visual reference that a dev agency will use to build the real application — no actual backend or functionality, just pixel-perfect UI flows.

## Core Value

A complete, polished frontend mockup that a dev agency can reference to build the exact look and feel of the Sekai Chat platform — covering both creator and user experiences end-to-end.

## Current Milestone: v1.2 Hashimoto Feedback v3

**Goal:** 橋本v3フィードバックに基づく大規模UI/UX改修 — トップページ左サイドメニュー化・検索バー統合・チャット没入感強化・プロフィール充実化・クリエイターページ新設

**Target features:**
- トップページ: 検索バー上部配置（YouTube式）、統合検索（キャラ+クリエイター+タグ）
- トップページ: 左サイドメニュー追加（お気に入り・履歴・ランキング）
- トップページ: ランキング専用ページ移動、広告バナー枠、ジャンル→タグ化
- トップページ: キャラカード簡素化（自由テキスト削除）、最近更新優先表示
- トップページ: 未ログイン時のFAB非表示
- チャット: ヘッダー非表示、ボタンスケルトンデザイン化
- チャット: キャラ紹介初期折りたたみ、コメント下部移動、切り替え式表示
- プロフィール: 包括的情報画面（基本情報〜購入履歴）
- クリエイターページ新設（FANZA/同人サークルページ参考）
- クリエイターお気に入り登録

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

### Active

**v1.2 Hashimoto Feedback v3:**
- [ ] 検索バー上部配置・統合検索（キャラ+クリエイター+タグ）
- [ ] 左サイドメニュー（お気に入り・履歴・ランキング）
- [ ] ランキング専用ページ
- [ ] 広告バナー枠（自動スライド）
- [ ] ジャンルタブ廃止→タグ化
- [ ] 「最近のチャット」左メニューへ格納
- [ ] キャラカード自由テキスト削除
- [ ] 最近更新キャラ優先表示
- [ ] 未ログイン時FAB非表示
- [ ] チャットヘッダー非表示
- [ ] チャットボタンスケルトンデザイン化
- [ ] キャラ紹介初期折りたたみ
- [ ] コメント下部移動・キャラ紹介と切り替え式
- [ ] プロフィール画面充実化
- [ ] クリエイターお気に入り登録
- [ ] クリエイターページ新設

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

---
*Last updated: 2026-03-16 after v1.2 milestone start (Hashimoto v3 feedback)*
