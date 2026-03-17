# Phase 19: Ranking Page - Context

**Gathered:** 2026-03-17
**Status:** Ready for planning

<domain>
## Phase Boundary

ランキング専用ページ（/ranking）を新設。クリエイター/キャラクタータブ切替、TOP1-3フィーチャーカード、TOP4-20コンパクトリスト、週間/月間期間切替、カテゴリフィルターを提供する。LeftSidebarの「ランキング」リンクから遷移。

</domain>

<decisions>
## Implementation Decisions

### TOP1-3フィーチャーカードレイアウト
- デスクトップ: 横並び3カード（chub.ai/Pixivランキング風）
- モバイル: 縦積み表示（3枚が縦に並ぶ、スクロールで全部見える）
- カード情報: リッチ表示（サムネイル大きめ + ランクバッジ + 名前 + クリエイター名 + 統計（ビュー数・いいね・チャット数））
- ランクバッジ: ゴールド/シルバー/ブロンズ王冠アイコン（1位金・2位銀・3位銅、ゲーム的で競争感あり）

### TOP4-20リスト表示
- コンパクト横並び行フォーマット（YouTubeランキング風: 順位番号 + 小サムネ + 名前 + クリエイター + 統計）
- 一度に20件全表示（モックなのでページネーション不要）
- キャラクターリスト行: サムネ + 名前 + クリエイター名 + viewCount/likeCount
- クリエイターリスト行: アバター + 名前 + キャラ数 + フォロワー数
- キャラクタークリック → /user/chat/[id]、クリエイタークリック → /c/[slug]（Phase 20で実装、暫定リンク）

### タブ・フィルター切替UI
- クリエイター/キャラクターのセグメントタブをページ上部に配置（YouTubeチャンネルタブ風）
- 週間/月間の期間切替はピル型トグル（選択中がハイライト、TagChipBarと似たパターン）
- カテゴリフィルターはTagChipBarコンポーネントを再利用（横スクロールチップ）
- タイトル+タブ+フィルターがスティッキーヘッダー（リストだけスクロール）
- 全状態（tab, period, tag）をURLクエリパラメータに反映（nuqsで実装、ブックマーク・共有可能）

### ページ全体構成
- 参考デザイン: chub.aiランキング（AIキャラクタープラットフォームのランキング、シンプルなリスト中心）
- 既存テーマに合わせる（白基調+グラデーションアクセント、特別な配色なし）
- モックデータ: 既存Characterデータのviewcount/likeCountでソート。クリエイターランキングはcreatorNameで集約

### Claude's Discretion
- TOP1-3カードの具体的なサイズ・余白・影
- ランクバッジの具体的なアイコンデザイン（王冠の詳細）
- リスト行のホバーエフェクト
- スティッキーヘッダーの境界線デザイン
- モバイルでのフィルター配置の最適化
- 空状態（データなし時）の表示
- ローディングスケルトンのデザイン

</decisions>

<specifics>
## Specific Ideas

- PROJECT.mdにchub.ai参考と記載あり — AIキャラクタープラットフォームのランキングUIを参考に
- 既存アプリのパターン（TagChipBar横スクロール、nuqs URL状態管理）を統一的に再利用
- LeftSidebarの「ランキング」リンク（現在href="#"）を/rankingに更新

</specifics>

<code_context>
## Existing Code Insights

### Reusable Assets
- **TagChipBar**: 横スクロールチップUIをカテゴリフィルターとして再利用可能
- **FeaturedCarousel**: showRankingプロップとランクバッジロジックが既存（参考になるが、カルーセルではなくスタティック表示にする）
- **CharacterCard**: キャラクター情報表示パターンの参考（直接再利用はしないが、formatCountなどのユーティリティ関数を共有可能）
- **nuqs**: URL状態管理ライブラリが既にPhase 14で導入済み
- **lucide-react Trophy**: LeftSidebarで既にインポート済みのランキングアイコン

### Established Patterns
- **データフェッチ**: useEffect + useState + api.someMethod() パターン
- **i18n**: t関数をprops経由で渡す
- **URL状態**: nuqsでクエリパラメータを管理（Phase 14で確立）
- **コンポーネント設計**: 'use client' + default export + Props interface

### Integration Points
- **LeftSidebar**: ranking項目のhrefを'#'から'/ranking'に変更
- **src/app/ranking/page.tsx**: 新規ページファイル作成
- **src/lib/api.ts**: ランキングデータ取得メソッド追加（既存Characterデータをソート）
- **src/lib/i18n.tsx**: ランキングページ用翻訳キー追加

</code_context>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope

</deferred>

---

*Phase: 19-ranking-page*
*Context gathered: 2026-03-17*
