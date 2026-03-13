# Sekai Chat

## What This Is

A frontend mockup/prototype for a C2C NSFW webapp where illustrators upload certified IP anime 2D characters and users interact with AI-powered characters (moving, talking) with OnlyFans-style monetization. This project is the visual reference that a dev agency will use to build the real application — no actual backend or functionality, just pixel-perfect UI flows.

## Core Value

A complete, polished frontend mockup that a dev agency can reference to build the exact look and feel of the Sekai Chat platform — covering both creator and user experiences end-to-end.

## Current Milestone: v1.1 Iguchi Feedback v2

**Goal:** 井口v2フィードバックに基づくUXリファクタリング — LP削除、常時CTA追加、デモ用オートフィルログイン、キャラ詳細ページ廃止とチャットページ統合

**Target features:**
- LP的なページの削除（外部CMS管理のためアプリ内不要）
- 常時表示の「キャラを作成」CTAボタン（IG/Twitterの「+」相当）
- ダミーアカウント情報によるオートフィルログイン（デモ閲覧用）
- キャラ詳細ページ廃止 → チャットページ下部に情報統合

## Requirements

### Validated

**v1.0 (shipped):**
- [x] Responsive layouts, real character images, age gate
- [x] Character browse grid with social signals, tags, filtering
- [x] Center-aligned novel game chat layout with voice-style text
- [x] Creator dashboard with KPI, publish status, upload flow
- [x] MyPage integration with creator tools
- [x] Mock auth with login guard

### Active

**v1.1 Iguchi Feedback v2:**
- [ ] LP削除 — 外部CMS管理のためアプリ内のLP的要素を削除
- [ ] 常時表示「キャラを作成」CTAボタン — 全ページで常にアクセス可能
- [ ] ダミーアカウントオートフィルログイン — デモで誰でもログイン後を確認可能
- [ ] 収益内訳棒グラフ化 — 分析ページの収益をトータルではなく日別カテゴリ別棒グラフに変更
- [ ] キャラ詳細ページ廃止 → チャットページ下部に情報統合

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
- Three rounds of stakeholder feedback integrated (Iguchi, Komine, Hashimoto) — see `.planning/feedback/`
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

---
*Last updated: 2026-03-13 after v1.1 milestone start (Iguchi v2 feedback)*
