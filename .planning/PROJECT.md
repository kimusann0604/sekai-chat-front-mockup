# Sekai Chat

## What This Is

A frontend mockup/prototype for a C2C NSFW webapp where illustrators upload certified IP anime 2D characters and users interact with AI-powered characters (moving, talking) with OnlyFans-style monetization. This project is the visual reference that a dev agency will use to build the real application — no actual backend or functionality, just pixel-perfect UI flows.

## Core Value

A complete, polished frontend mockup that a dev agency can reference to build the exact look and feel of the Sekai Chat platform — covering both creator and user experiences end-to-end.

## Current State

**Latest shipped:** v1.3 (2026-03-17)
**Codebase:** 13,294 lines TypeScript (Next.js + Tailwind CSS)
**Total phases shipped:** 23 phases across 4 milestones

All major UI flows are complete: homepage browse, character profiles, chat experience, creator dashboard, ranking, history, search, and profile/account management.

## Requirements

### Validated

**v1.0 (shipped 2026-03-12):**
- ✓ Responsive layouts, real character images, age gate — v1.0
- ✓ Character browse grid with social signals, tags, filtering — v1.0
- ✓ Center-aligned novel game chat layout with voice-style text — v1.0
- ✓ Creator dashboard with KPI, publish status, upload flow — v1.0
- ✓ MyPage integration with creator tools — v1.0
- ✓ Mock auth with login guard — v1.0

**v1.1 (shipped 2026-03-13):**
- ✓ LP削除、常時CTA、オートフィルログイン — v1.1
- ✓ キャラ詳細→チャット統合、収益棒グラフ化 — v1.1
- ✓ クリエイタースタジオ独立化・認証ポップアップ — v1.1
- ✓ テキスト検索、プレイ済み/更新タグ、即チャット導線、課金ポップアップ — v1.1
- ✓ キャラ情報画面、お気に入り強調、ショップ導線 — v1.1
- ✓ ジャンルタブ、最近のチャット、マイページ名称変更 — v1.1

**v1.2 (shipped 2026-03-17):**
- ✓ 左サイドメニュー（YouTube/FANZA/candy.ai風） — v1.2
- ✓ 統合検索バー上部配置・検索サジェスト — v1.2
- ✓ ジャンルタブ廃止→タグ化（TagChipBar横スクロール） — v1.2
- ✓ 広告バナーカルーセル — v1.2
- ✓ チャットヘッダー非表示・スケルトンボタン・BottomPanel切替 — v1.2
- ✓ キャラカード簡素化（自由テキスト削除・最近更新優先） — v1.2
- ✓ 未ログイン時FAB非表示 — v1.2
- ✓ キャラカードYouTube風ステータスバッジ — v1.2

**v1.3 (shipped 2026-03-17):**
- ✓ ランキングページ（クリエイター/キャラクタータブ切替、TOP1-3フィーチャー＋TOP4-20リスト、期間/カテゴリフィルター） — v1.3
- ✓ 公開クリエイターページ /c/[slug]（FANZA風、フォロー機能、サイドバー連携） — v1.3
- ✓ 履歴ページ（YouTube風横スクロール、すべて表示、左右ナビ矢印） — v1.3
- ✓ 検索結果からの追加絞り込み＋検索条件URL保存 — v1.3
- ✓ チャットボタンスケルトンデザイン統一（SkeletonButton） — v1.3
- ✓ プロフィール8タブ化（基本情報、ログイン、カード、クリエイター設定、利用状況、チャット履歴、コメント、購入履歴） — v1.3
- ✓ サービスポイント＋ロイヤリティポイント表示（プロフィール上部） — v1.3

### Active

(No active requirements — planning next milestone)

### Out of Scope

- Backend/API — This is a frontend-only mockup
- Real AI integration — No actual AI chat functionality
- Real payment processing — Mock payment flow only
- User authentication — No real auth, just UI screens
- Database/storage — No data persistence needed
- ファンランクシステム — 設計議論が未完了（v2+）
- タグ・ソートの詳細化 — もっと固まってから（v2+）

## Context

- Existing Next.js + Tailwind CSS project (brownfield, 13,294 LOC)
- Design references: OnlyFans (creator dashboard, monetization flow), Pornhub (creator page layout), Character.AI (chat interaction feel), YouTube/FANZA/candy.ai (sidebar, search, history)
- Mixed aesthetic: adult platform dark theme layout + modern AI chat interaction feel
- Four rounds of stakeholder feedback integrated (Iguchi, Komine, Hashimoto v1-v3) — see `.planning/feedback/`
- Hashimoto v3: YouTube/FANZA/candy.ai参考の左メニュー化、検索中心設計、チャット没入感、プロフィール充実化
- Komine: C2C marketplace identity must be visible (shop nav, social proof, User→Creator order, monetization teaser)
- Character display: center-aligned with character as visual centerpiece, input below (novel game style)

## Constraints

- **Tech stack**: Next.js + Tailwind CSS (existing project)
- **Scope**: Frontend mockup only — no real functionality
- **Purpose**: Dev agency reference — must be production-quality visual fidelity
- **Responsive**: Desktop and mobile layouts both critical

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Frontend-only mockup | Dev agency needs visual reference, not working prototype | ✓ Good |
| OnlyFans + Pornhub + Character.AI hybrid design | Mix of adult platform layout with AI chat interaction feel | ✓ Good |
| Center-aligned chat layout | Novel game style — input below character, reduces L-R eye movement | ✓ Good |
| Click-through payment mock | Shows payment UI, user clicks pay and proceeds to chat | ✓ Good |
| Left sidebar menu | YouTube/FANZA/candy.ai pattern — お気に入り・履歴・ランキングを格納 | ✓ Good |
| Unified search bar | キャラ+クリエイター+タグ統合検索、テキスト中心 | ✓ Good |
| Chat header removal | 没入感向上、ボタンはチャット空間上にスケルトンデザイン | ✓ Good |
| Genre → Tag | ジャンルタブ廃止、タグに統合（hashimoto v3） | ✓ Good |
| Ranking page (chub.ai reference) | クリエイター/キャラクタータブ切替、TOP1-3大カード＋リスト、フィルター | ✓ Good |
| Search URL bookmarking | 検索条件をURLに保存し、お気に入り登録的に使える | ✓ Good |
| Points system | サービスポイント＋ロイヤリティポイント（Tポイント的） | ✓ Good |
| FANZA-style creator page | /c/[slug] with banner, avatar overlap, bio, stats, character grid | ✓ Good |
| localStorage follow system | Custom event sekai_follow_update for cross-component sync without global state | ✓ Good |
| myProfile i18n namespace | Avoid collision with existing character profile namespace | ✓ Good |
| Tabbed MyPage (8 tabs) | Settings + activity history separated into focused tabs | ✓ Good |

---
*Last updated: 2026-03-18 after v1.3 milestone completion*
