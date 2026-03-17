# Requirements: Sekai Chat

**Defined:** 2026-03-16
**Core Value:** A complete, polished frontend mockup that a dev agency can reference to build the exact look and feel of the Sekai Chat platform

## v1.2 Requirements (Shipped)

### Layout & Navigation

- [x] **NAV-01**: ユーザーがデスクトップで左サイドメニューを表示でき、アイコンレールに折りたたみ可能
- [x] **NAV-02**: ユーザーがモバイルでハンバーガーメニューからサイドメニューをドロワーとして開ける
- [x] **NAV-03**: サイドメニューに「ホーム」「お気に入り」「履歴」「ランキング」「ショップ」「クリエイタースタジオ」の導線がある
- [x] **NAV-04**: GlobalNavがユーティリティバー化され、ロゴ+検索バー+ユーザーアバターのみ表示
- [x] **NAV-05**: MobileTabBarはそのまま維持し、サイドメニューはドロワーオーバーレイとして共存
- [x] **NAV-06**: 未ログインユーザーにはキャラ作成FABが表示されない

### Search

- [x] **SRCH-01**: 検索バーがページ上部（GlobalNav内）に目立つ位置に配置されている
- [x] **SRCH-02**: 1つの検索バーからキャラクター・クリエイター・タグを統合検索できる
- [x] **SRCH-03**: 検索条件がURLクエリパラメータに反映され、ブックマーク・共有可能
- [x] **SRCH-04**: ジャンルタブが廃止され、タグチップが主要フィルタメカニズムとして機能する

### Top Page

- [x] **TOP-01**: 「最近のチャット」セクションがトップページから削除され、サイドメニューに格納
- [x] **TOP-02**: FeaturedCarouselが広告バナーカルーセルに置き換わり、自動スライド+ドットインジケーター付き
- [x] **TOP-03**: キャラカードからタグライン（自由テキスト）が削除され、サムネイル中心の表示
- [x] **TOP-04**: デフォルトのキャラ表示順が「最近更新順」に変更

### Chat Immersion

- [x] **CHAT-01**: チャットページでヘッダーが非表示になり、没入感が向上
- [x] **CHAT-02**: いいね・お気に入り・プロフィール・戻る等のアクションがチャット空間上にスケルトンデザインのフローティングボタンとして配置
- [x] **CHAT-03**: キャラクター紹介セクションが初期状態で折りたたまれ、ボタンクリックで展開
- [x] **CHAT-04**: コメントセクションがチャット下部に移動し、キャラ紹介と切り替え式（同時表示不可、どちらも非表示可）

## v1.3 Requirements

Requirements for v1.3: ランキング・履歴・検索強化・プロフィール拡張

### Profile（プロフィール）

- [x] **PROF-01**: プロフィールページがタブ型レイアウトで再設計され、情報が整理されている
- [x] **PROF-02**: 基本情報セクション（ユーザーネーム、アバター、表示名）が編集可能形式で表示
- [x] **PROF-03**: ログイン情報セクション（メール、パスワード変更、ソーシャルリンク）がある
- [x] **PROF-04**: クレジットカードセクション（登録カード一覧、追加ボタン）がある
- [x] **PROF-05**: クリエイター設定セクション（入金銀行情報、クリエイター表示名）がクリエイターのみに表示
- [x] **PROF-06**: サービス利用状況セクション（サブスク状態、次回請求日、利用制限）がある
- [x] **PROF-07**: チャット履歴セクション（全チャットセッション一覧、検索可能）がある
- [x] **PROF-08**: コメント履歴セクション（投稿したコメント一覧）がある
- [x] **PROF-09**: 購入履歴セクション（全取引一覧、タイプ別フィルタ）がある
- [x] **PROF-10**: サービスポイント残高がプロフィールに表示される
- [x] **PROF-11**: ロイヤリティポイント（Tポイント的）残高と履歴がプロフィールに表示される

### Ranking（ランキング）

- [x] **RANK-01**: ランキング専用ページ（/ranking）が存在し、フルランキングリストが表示される
- [x] **RANK-02**: サイドメニューからランキングページにアクセスできる
- [x] **RANK-03**: TOP1-3がフィーチャー大カードで表示され、TOP4-20がリスト表示される
- [x] **RANK-04**: 週間/月間トップの期間切替ができる
- [x] **RANK-05**: クリエイター/キャラクタータブで切替ができる
- [x] **RANK-06**: カテゴリ別フィルター切替ができる

### Creator Page（クリエイターページ）

- [x] **CRTR-01**: 公開クリエイターページ（/c/[slug]）が存在し、FANZA/同人サークルページ的構成
- [x] **CRTR-02**: クリエイターページにアバター、バナー、名前、自己紹介、フォロワー数、フォローボタンがある
- [x] **CRTR-03**: クリエイターページにそのクリエイターの全キャラクターがグリッド表示される
- [x] **CRTR-04**: キャラカードの「by クリエイター名」がクリエイターページへのリンクになる
- [x] **CRTR-05**: ユーザーがクリエイターをフォロー登録でき、サイドメニューに表示される

### Search（検索強化）

- [x] **SRCH-05**: 検索結果画面で追加の絞り込みフィルターを適用できる
- [x] **SRCH-06**: 検索条件をURLに保存し、ブックマーク/お気に入り的に再利用できる

### History（履歴）

- [x] **HIST-01**: 履歴ページがYouTube風の横スクロールカード形式で表示される
- [x] **HIST-02**: 各セクションに「すべて表示」ボタンがある
- [x] **HIST-03**: 横スクロールに左右ナビゲーション矢印がある

### Chat（チャット改善）

- [x] **CHAT-05**: チャット画面のスケルトンボタンデザインが全ボタンで統一されている

## v2+ Requirements (Deferred)

- **TAG-01**: タグ・ソートの詳細化（Hashimoto: もっと固まってから）
- **FANRANK-01**: ファンランクシステム設計（Hashimoto: 設計議論後）
- **CONV-01**: ユーザー→クリエイター誘導フロー（Hashimoto: 別途議論）

## Out of Scope

| Feature | Reason |
|---------|--------|
| Backend/API | フロントエンドモックアップのみ |
| Real AI/payment/auth | モックのみ |
| Scrolling tagline text | カード自体からタグライン削除で解決 |
| Dark mode | 今回のスコープ外 |
| ファンランクシステム | 設計議論が未完了（v2+） |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| NAV-01 | Phase 13 | Complete |
| NAV-02 | Phase 13 | Complete |
| NAV-03 | Phase 13 | Complete |
| NAV-04 | Phase 13 | Complete |
| NAV-05 | Phase 13 | Complete |
| NAV-06 | Phase 13 | Complete |
| SRCH-01 | Phase 14 | Complete |
| SRCH-02 | Phase 14 | Complete |
| SRCH-03 | Phase 14 | Complete |
| SRCH-04 | Phase 14 | Complete |
| TOP-01 | Phase 13 | Complete |
| TOP-02 | Phase 15 | Complete |
| TOP-03 | Phase 15 | Complete |
| TOP-04 | Phase 15 | Complete |
| CHAT-01 | Phase 16 | Complete |
| CHAT-02 | Phase 16 | Complete |
| CHAT-03 | Phase 16 | Complete |
| CHAT-04 | Phase 16 | Complete |
| RANK-01 | Phase 19 | Complete |
| RANK-02 | Phase 19 | Complete |
| RANK-03 | Phase 19 | Complete |
| RANK-04 | Phase 19 | Complete |
| RANK-05 | Phase 19 | Complete |
| RANK-06 | Phase 19 | Complete |
| CRTR-01 | Phase 20 | Complete |
| CRTR-02 | Phase 20 | Complete |
| CRTR-03 | Phase 20 | Complete |
| CRTR-04 | Phase 20 | Complete |
| CRTR-05 | Phase 20 | Complete |
| HIST-01 | Phase 21 | Complete |
| HIST-02 | Phase 21 | Complete |
| HIST-03 | Phase 21 | Complete |
| SRCH-05 | Phase 21 | Complete |
| SRCH-06 | Phase 21 | Complete |
| CHAT-05 | Phase 21 | Complete |
| PROF-01 | Phase 22 | Complete |
| PROF-02 | Phase 22 | Complete |
| PROF-03 | Phase 22 | Complete |
| PROF-04 | Phase 22 | Complete |
| PROF-05 | Phase 22 | Complete |
| PROF-06 | Phase 22 | Complete |
| PROF-07 | Phase 23 | Complete |
| PROF-08 | Phase 23 | Complete |
| PROF-09 | Phase 23 | Complete |
| PROF-10 | Phase 23 | Complete |
| PROF-11 | Phase 23 | Complete |

**Coverage:**
- v1.2 requirements: 18 total (Complete)
- v1.3 requirements: 28 total
- Mapped to phases: 28/28
- Unmapped: 0

---
*Requirements defined: 2026-03-16*
*v1.3 requirements added: 2026-03-17*
*v1.3 traceability mapped: 2026-03-17*
*Last updated: 2026-03-17 after v1.3 roadmap creation*
