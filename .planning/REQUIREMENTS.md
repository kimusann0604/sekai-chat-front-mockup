# Requirements: Sekai Chat v1.2 — Hashimoto Feedback v3

**Defined:** 2026-03-16
**Core Value:** A complete, polished frontend mockup that a dev agency can reference to build the exact look and feel of the Sekai Chat platform

## v1.2 Requirements

### Layout & Navigation

- [ ] **NAV-01**: ユーザーがデスクトップで左サイドメニューを表示でき、アイコンレールに折りたたみ可能
- [ ] **NAV-02**: ユーザーがモバイルでハンバーガーメニューからサイドメニューをドロワーとして開ける
- [ ] **NAV-03**: サイドメニューに「ホーム」「お気に入り」「履歴」「ランキング」「ショップ」「クリエイタースタジオ」の導線がある
- [ ] **NAV-04**: GlobalNavがユーティリティバー化され、ロゴ+検索バー+ユーザーアバターのみ表示
- [ ] **NAV-05**: MobileTabBarはそのまま維持し、サイドメニューはドロワーオーバーレイとして共存
- [ ] **NAV-06**: 未ログインユーザーにはキャラ作成FABが表示されない

### Search

- [ ] **SRCH-01**: 検索バーがページ上部（GlobalNav内）に目立つ位置に配置されている
- [ ] **SRCH-02**: 1つの検索バーからキャラクター・クリエイター・タグを統合検索できる
- [ ] **SRCH-03**: 検索条件がURLクエリパラメータに反映され、ブックマーク・共有可能
- [ ] **SRCH-04**: ジャンルタブが廃止され、タグチップが主要フィルタメカニズムとして機能する

### Top Page

- [ ] **TOP-01**: 「最近のチャット」セクションがトップページから削除され、サイドメニューに格納
- [ ] **TOP-02**: FeaturedCarouselが広告バナーカルーセルに置き換わり、自動スライド+ドットインジケーター付き
- [ ] **TOP-03**: キャラカードからタグライン（自由テキスト）が削除され、サムネイル中心の表示
- [ ] **TOP-04**: デフォルトのキャラ表示順が「最近更新順」に変更

### Chat Immersion

- [ ] **CHAT-01**: チャットページでヘッダーが非表示になり、没入感が向上
- [ ] **CHAT-02**: いいね・お気に入り・プロフィール・戻る等のアクションがチャット空間上にスケルトンデザインのフローティングボタンとして配置
- [ ] **CHAT-03**: キャラクター紹介セクションが初期状態で折りたたまれ、ボタンクリックで展開
- [ ] **CHAT-04**: コメントセクションがチャット下部に移動し、キャラ紹介と切り替え式（同時表示不可、どちらも非表示可）

### Profile

- [ ] **PROF-01**: プロフィールページがタブ型レイアウトで再設計され、情報が整理されている
- [ ] **PROF-02**: 基本情報セクション（ユーザーネーム、アバター、表示名）が編集可能形式で表示
- [ ] **PROF-03**: ログイン情報セクション（メール、パスワード変更、ソーシャルリンク）がある
- [ ] **PROF-04**: クレジットカードセクション（登録カード一覧、追加ボタン）がある
- [ ] **PROF-05**: クリエイター設定セクション（入金銀行情報、クリエイター表示名）がクリエイターのみに表示
- [ ] **PROF-06**: サービス利用状況セクション（サブスク状態、次回請求日、利用制限）がある
- [ ] **PROF-07**: チャット履歴セクション（全チャットセッション一覧、検索可能）がある
- [ ] **PROF-08**: コメント履歴セクション（投稿したコメント一覧）がある
- [ ] **PROF-09**: 購入履歴セクション（全取引一覧、タイプ別フィルタ）がある

### Creator Page

- [ ] **CRTR-01**: ユーザーが閲覧できる公開クリエイターページ（/c/[slug]）が存在し、FANZA/同人のサークルページ的な構成
- [ ] **CRTR-02**: クリエイターページにアバター、バナー、名前、自己紹介、フォロワー数、フォローボタンがある
- [ ] **CRTR-03**: クリエイターページにそのクリエイターの全キャラクターがグリッド表示される
- [ ] **CRTR-04**: キャラカードの「by クリエイター名」がクリエイターページへのリンクになる
- [ ] **CRTR-05**: ユーザーがクリエイターをお気に入り（フォロー）登録でき、サイドメニューに表示される

### Ranking

- [ ] **RANK-01**: ランキング専用ページ（/ranking）が存在し、フルランキングリストが表示される
- [ ] **RANK-02**: サイドメニューからランキングページにアクセスできる

## v2+ Requirements (Deferred)

- **TAG-01**: タグ・ソートの詳細化（Hashimoto: もっと固まってから）
- **FANRANK-01**: ファンランクシステム設計（Hashimoto: 設計議論後）
- **CONV-01**: ユーザー→クリエイター誘導フロー（Hashimoto: 別途議論）
- **POINT-01**: プラットフォーム内ポイントシステム

## Out of Scope

| Feature | Reason |
|---------|--------|
| Backend/API | フロントエンドモックアップのみ |
| Real AI/payment/auth | モックのみ |
| Scrolling tagline text | カード自体からタグライン削除で解決 |
| Dark mode | 今回のスコープ外 |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| NAV-01 | — | Pending |
| NAV-02 | — | Pending |
| NAV-03 | — | Pending |
| NAV-04 | — | Pending |
| NAV-05 | — | Pending |
| NAV-06 | — | Pending |
| SRCH-01 | — | Pending |
| SRCH-02 | — | Pending |
| SRCH-03 | — | Pending |
| SRCH-04 | — | Pending |
| TOP-01 | — | Pending |
| TOP-02 | — | Pending |
| TOP-03 | — | Pending |
| TOP-04 | — | Pending |
| CHAT-01 | — | Pending |
| CHAT-02 | — | Pending |
| CHAT-03 | — | Pending |
| CHAT-04 | — | Pending |
| PROF-01 | — | Pending |
| PROF-02 | — | Pending |
| PROF-03 | — | Pending |
| PROF-04 | — | Pending |
| PROF-05 | — | Pending |
| PROF-06 | — | Pending |
| PROF-07 | — | Pending |
| PROF-08 | — | Pending |
| PROF-09 | — | Pending |
| CRTR-01 | — | Pending |
| CRTR-02 | — | Pending |
| CRTR-03 | — | Pending |
| CRTR-04 | — | Pending |
| CRTR-05 | — | Pending |
| RANK-01 | — | Pending |
| RANK-02 | — | Pending |

**Coverage:** 34 total | Mapped: 0 | Unmapped: 34

---
*Requirements defined: 2026-03-16*
