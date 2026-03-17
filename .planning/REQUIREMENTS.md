# Requirements: Sekai Chat v1.2 -- Hashimoto Feedback v3

**Defined:** 2026-03-16
**Core Value:** A complete, polished frontend mockup that a dev agency can reference to build the exact look and feel of the Sekai Chat platform

## v1.2 Requirements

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
| PROF-01 | Phase 17 | Pending |
| PROF-02 | Phase 17 | Pending |
| PROF-03 | Phase 17 | Pending |
| PROF-04 | Phase 17 | Pending |
| PROF-05 | Phase 17 | Pending |
| PROF-06 | Phase 17 | Pending |
| PROF-07 | Phase 17 | Pending |
| PROF-08 | Phase 17 | Pending |
| PROF-09 | Phase 17 | Pending |
| CRTR-01 | Phase 17 | Pending |
| CRTR-02 | Phase 17 | Pending |
| CRTR-03 | Phase 17 | Pending |
| CRTR-04 | Phase 17 | Pending |
| CRTR-05 | Phase 17 | Pending |
| RANK-01 | Phase 17 | Pending |
| RANK-02 | Phase 17 | Pending |

**Coverage:** 34 total | Mapped: 34 | Unmapped: 0

---
*Requirements defined: 2026-03-16*
*Traceability updated: 2026-03-16*
