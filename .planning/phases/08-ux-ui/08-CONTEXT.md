# Phase 8: UXリファクタリング - Context

**Gathered:** 2026-03-12
**Status:** Ready for planning

<domain>
## Phase Boundary

Feedback 4の4つの課題に対応するUXリファクタリング。トップページをキャラクター一覧中心にユーザーファースト化、マイページにクリエイター機能を統合、壊れた画像パスを蒼井セイラアセットで修正、全ページのUI品質を向上させる。新機能の追加ではなく、既存画面の再構成と品質改善。

</domain>

<decisions>
## Implementation Decisions

### トップページのユーザーファースト化
- / (トップページ) をキャラクター一覧画面に変更。現在の /user のブラウズ機能を / に統合
- /user ルートは削除（/ に統合されるため不要）
- ヒーローセクションはコンパクトバナーに縮小（「クリエイターが作ったキャラと会話しよう」的メッセージ）、その下にキャラクターグリッド
- ソーシャルプルーフ（1,200+キャラクターなど）は削除
- ログインフォームはヒーローから削除済み（/login に分離済み）
- GlobalNav: 「ホーム」(/) と「マイページ」(/mypage) の2リンクにシンプル化。「キャラクター」「ショップ」リンクは削除
- MobileTabBar: 「ホーム」(/) と「マイページ」(/mypage) の2タブにシンプル化。「ブラウズ」タブは削除

### マイページとクリエイター機能の統合
- マイページにタブ切り替えUIを導入: 「プロフィール」タブと「マイキャラ」タブの2タブ
- 「プロフィール」タブ: 現在のマイページ内容（ユーザー情報、お気に入り、ログアウト）
- 「マイキャラ」タブ: 現在の /creator ダッシュボード内容を統合
  - タブ上部にKPIサマリー（収益・ファン・会話数）
  - その下にキャラクター一覧（カード形式、ステータス管理、Chat Test/Edit ボタン）
  - キャラクター作成ボタン
- /creator ルート構成（/creator/upload, /creator/edit/[id], /creator/analytics/[id] など）の扱いはClaude判断。マイページからの統合感が実現できればOK

### 画像アセットの修正
- 全ページで蒼井セイラPNG画像に統一（sample1.gif, sample2.gif への参照を置換）
- 表情バリエーション（nomal, smile, angry, sad, embarrassed, grin, toroke）を使ってキャラクター間の差別化
- 素体（裸）版の画像は使用しない — 着衣版のみ
- 画像パス: /characters/1-1.蒼井-セイラ-nomal.png 形式

### UI品質向上
- 全ページ均等に品質を向上させる（特定ページ優先ではない）
- 現在のデザインテイスト維持（teal+pinkグラデーション、ライトテーマ）
- 具体的な改善ポイント（スペーシング統一、フォント統一、インタラクション、ホバー効果など）はClaude判断
- 開発会社に渡すリファレンスとしてのプロ品質を確保

### Claude's Discretion
- /creator ルートを /mypage 配下に移動するか現状維持するかの判断
- UI品質向上の具体的な改善項目の優先順位
- キャラクター画像の表情割り当て（どのキャラにどの表情を使うか）
- スペーシング・フォント・色の統一における具体的な修正内容
- フィルター/ソート機能のトップページ（/）への移行方法

</decisions>

<code_context>
## Existing Code Insights

### Reusable Assets
- `CharacterCard.tsx`: デュアルモード（creator/user）カード — ブラウズグリッドで使用中
- `GlobalNav.tsx`: 現在3リンク（キャラクター、ショップ、マイページ）→ 2リンクに変更
- `MobileTabBar.tsx`: 現在3タブ（ホーム、ブラウズ、マイページ）→ 2タブに変更
- `AuthForm.tsx`: ログインフォーム — /login で使用中、トップページからは削除
- `/src/app/user/page.tsx`: ブラウズ画面 — フィルター/ソート機能含む。このコードを / に移行
- `/src/app/creator/page.tsx`: ダッシュボード — KPI+キャラカード。マイページのマイキャラタブに統合
- `/src/app/mypage/page.tsx`: マイページ — タブUIを追加して拡張

### Established Patterns
- `'use client'` on all interactive components
- `useI18n` hook for all text — 新しいi18nキーが必要
- teal+pink グラデーション (`gradient-text`, `btn-gradient`)
- `card` CSS class for container styling
- Framer Motion (^11.0.0) — available for tab transition animations

### Integration Points
- `src/lib/i18n.ts`: GlobalNav, MobileTabBar, MyPage の新しい翻訳キー追加
- `src/lib/api.ts`: キャラクターデータ取得 — 画像パス更新が必要
- `src/app/layout.tsx`: GlobalNav がここでレンダリングされている
- `public/characters/`: 蒼井セイラ PNG 画像（7ポーズ × 着衣/素体）

</code_context>

<specifics>
## Specific Ideas

- フィードバック4の原文: 「基本的にはユーザー視点でキャラクターを選択する画面であるべき」
- フィードバック4の原文: 「アカウント作成した人が閲覧できるマイページ的なページを用意して、そこでキャラクターを作れるという形が好ましい」
- マイページのクリエイター統合は「別ページに飛ぶ」ではなく「マイページの中にある」感覚が重要
- UI品質は開発会社がリファレンスとして使えるプロダクション品質を目指す

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope

</deferred>

---

*Phase: 08-ux-ui*
*Context gathered: 2026-03-12*
