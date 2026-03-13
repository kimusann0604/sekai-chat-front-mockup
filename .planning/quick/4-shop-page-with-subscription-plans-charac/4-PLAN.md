---
phase: quick-4
plan: 1
type: execute
wave: 1
depends_on: []
files_modified:
  - src/lib/i18n.ts
  - src/app/shop/page.tsx
autonomous: true
requirements: [SHOP-PAGE, SHOP-SUBS, SHOP-GIFTS, SHOP-FANRANK]

must_haves:
  truths:
    - "GlobalNav and MobileTabBar shop links navigate to /shop and render the shop page"
    - "User sees 3 subscription tiers with monthly/yearly toggle and 20% annual discount"
    - "User sees 4 gift items with prices they can send to characters"
    - "User sees fan rank progression from newbie to eternal love with progress bar"
    - "Subscribe and gift buttons trigger AuthModal when not logged in"
  artifacts:
    - path: "src/app/shop/page.tsx"
      provides: "Complete shop page with subscriptions, gifts, fan rank"
      min_lines: 150
    - path: "src/lib/i18n.ts"
      provides: "shop.* namespace for ja/en translations"
      contains: "shop:"
  key_links:
    - from: "src/components/GlobalNav.tsx"
      to: "src/app/shop/page.tsx"
      via: "Next.js file-based routing /shop"
      pattern: "href.*shop"
    - from: "src/app/shop/page.tsx"
      to: "src/components/AuthModal.tsx"
      via: "import and conditional render"
      pattern: "AuthModal"
---

<objective>
Create the shop page at /shop with subscription plans, character gift items, and fan rank progression system.

Purpose: Resolve the 404 at /shop (linked from GlobalNav + MobileTabBar since Phase 11). Provide the subscription/monetization and "infinite love" mockup structure that stakeholders requested.
Output: Fully styled shop page with 4 sections (header, subscriptions, gifts, fan rank) and bilingual i18n support.
</objective>

<execution_context>
@/Users/kimurahotaka/.claude/get-shit-done/workflows/execute-plan.md
@/Users/kimurahotaka/.claude/get-shit-done/templates/summary.md
</execution_context>

<context>
@.planning/STATE.md
@src/lib/i18n.ts
@src/lib/auth.tsx
@src/components/AuthModal.tsx

<interfaces>
From src/lib/i18n.ts:
```typescript
export type Locale = 'ja' | 'en';
export function useI18n(): { locale: Locale; setLocale: (l: Locale) => void; toggleLocale: () => void; t: (key: string) => string };
```

From src/lib/auth.tsx:
```typescript
export function useAuth(): { isLoggedIn: boolean; user: AuthUser | null; login: () => void; logout: () => void };
```

From src/components/AuthModal.tsx:
```typescript
interface AuthModalProps { isOpen: boolean; onClose: () => void; onLoginSuccess: () => void; }
export default function AuthModal({ isOpen, onClose, onLoginSuccess }: AuthModalProps): JSX.Element;
```

i18n structure: ja translations end at line 346 (`}`), en translations end at line 685 (`}`).
- ja: Insert `shop: { ... }` block before `common:` (line 342) -- after `fab` block ending at line 341
- en: Insert `shop: { ... }` block before `common:` (line 681) -- after `fab` block ending at line 680
</interfaces>
</context>

<tasks>

<task type="auto">
  <name>Task 1: Add shop i18n keys to both ja and en translations</name>
  <files>src/lib/i18n.ts</files>
  <action>
Add `shop` namespace to BOTH ja (insert before `common:` at ~line 342) and en (insert before `common:` at ~line 681) translation objects.

Keys to add in `shop`:
```
shop: {
  title: 'ショップ' / 'Shop',
  subtitle: 'サブスク登録・キャラ応援・ファンランク' / 'Subscriptions, Character Gifts & Fan Ranks',
  subscription: {
    title: 'サブスクリプション' / 'Subscription Plans',
    subtitle: 'あなたに合ったプランを選ぼう' / 'Choose the plan that fits you',
    monthly: '月額' / 'Monthly',
    yearly: '年額' / 'Yearly',
    discount: '20%OFF' / '20% OFF',
    subscribe: '登録する' / 'Subscribe',
    currentPlan: '現在のプラン' / 'Current Plan',
    popular: '一番人気' / 'Most Popular',
    free: {
      name: 'フリー' / 'Free',
      price: '¥0',
      features: ['基本会話（1日3回まで）', '広告あり'] / ['Basic chat (3/day)', 'With ads'],
    },
    premium: {
      name: 'プレミアム' / 'Premium',
      priceMonthly: '¥980',
      priceYearly: '¥9,400',
      perMonth: '/月' / '/mo',
      perYear: '/年' / '/yr',
      features: ['無制限会話', '音声再生', '広告なし', '限定表情'] / ['Unlimited chat', 'Voice playback', 'No ads', 'Exclusive expressions'],
    },
    vip: {
      name: 'VIP',
      priceMonthly: '¥1,980',
      priceYearly: '¥19,000',
      perMonth: '/月' / '/mo',
      perYear: '/年' / '/yr',
      features: ['全プレミアム特典', '限定キャラ早期アクセス', '優先サポート', 'VIPバッジ'] / ['All Premium benefits', 'Early access to exclusive characters', 'Priority support', 'VIP badge'],
    },
  },
  gifts: {
    title: 'キャラ応援ギフト' / 'Character Gift Shop',
    subtitle: '好きなキャラを選んでギフトを贈ろう' / 'Send gifts to show your love for characters',
    send: '贈る' / 'Send',
    bouquet: '花束' / 'Bouquet',
    cake: 'ケーキ' / 'Cake',
    crown: '王冠' / 'Crown',
    diamond: 'ダイヤモンド' / 'Diamond',
  },
  fanRank: {
    title: 'ファンランク' / 'Fan Rank',
    subtitle: '会話するほどランクアップ！キャラへの愛を証明しよう' / 'Rank up by chatting more! Prove your love for characters',
    currentRank: '現在のランク' / 'Current Rank',
    nextRank: '次のランク' / 'Next Rank',
    chatsNeeded: '回の会話が必要' / 'chats needed',
    ranks: {
      newbie: 'にわか' / 'Newbie',
      fan: 'ファン' / 'Fan',
      oshi: '推し' / 'Super Fan',
      gachiKoi: 'ガチ恋' / 'Devoted',
      eternalLove: '永遠の愛' / 'Eternal Love',
    },
  },
}
```

NOTE: The `features` arrays for subscription plans should be stored as individual keys (feature1, feature2, etc.) since the i18n `t()` function returns strings, not arrays. Use pattern: `shop.subscription.free.feature1`, `shop.subscription.free.feature2`, etc.
  </action>
  <verify>
    <automated>cd /Users/kimurahotaka/Documents/sekai-chat-front-mockup && npx next build 2>&1 | tail -5</automated>
  </verify>
  <done>All shop.* i18n keys exist in both ja and en objects. Build succeeds with no type errors.</done>
</task>

<task type="auto">
  <name>Task 2: Create shop page with subscriptions, gifts, and fan rank sections</name>
  <files>src/app/shop/page.tsx</files>
  <action>
Create `src/app/shop/page.tsx` following the established page pattern ('use client', useI18n, useAuth, max-w-4xl mx-auto px-4 py-8).

**Imports:**
- `'use client'` directive
- `useState` from react
- `useI18n` from `@/lib/i18n`
- `useAuth` from `@/lib/auth`
- `AuthModal` from `@/components/AuthModal`

**State:**
- `isYearly` boolean for subscription toggle (default false)
- `showAuthModal` boolean for auth gate

**Section 1: Page Header**
- h1 with `text-2xl font-bold` using `t('shop.title')`
- Subtitle paragraph with `text-gray-500` using `t('shop.subtitle')`

**Section 2: Subscription Plans**
- Section title h2 with `text-xl font-semibold`
- Monthly/Yearly toggle: `bg-gray-100 rounded-full p-1 inline-flex` with two buttons. Active button gets `bg-white rounded-full shadow-sm font-medium`. Yearly button shows discount badge `bg-teal-100 text-teal-700 text-xs px-1.5 py-0.5 rounded-full ml-1`
- 3-column grid on desktop, 1-col mobile: `grid grid-cols-1 md:grid-cols-3 gap-6`
- Each plan card: `border border-gray-200 rounded-xl p-6 relative` with flex-col
  - Free plan: standard border, show "currentPlan" badge as `bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full`
  - Premium plan: `border-2 border-teal-500 shadow-lg` with "Most Popular" absolute badge `bg-gradient-to-r from-teal-500 to-cyan-500 text-white text-xs px-3 py-1 rounded-full -top-3 left-1/2 -translate-x-1/2`
  - VIP plan: `border border-gray-200 rounded-xl p-6` with subtle gradient header `bg-gradient-to-r from-amber-50 to-yellow-50`
- Plan name, price (switches between monthly/yearly), feature list with checkmark SVGs
- Subscribe button: Free uses `bg-gray-100 text-gray-700`, Premium uses teal gradient `bg-gradient-to-r from-teal-500 to-cyan-500 text-white`, VIP uses `bg-gradient-to-r from-amber-500 to-yellow-500 text-white`
- Premium and VIP subscribe buttons: on click, check `isLoggedIn`. If false, `setShowAuthModal(true)`. If true, no-op (mockup).

**Section 3: Character Gift Shop**
- Section title + subtitle
- Grid: `grid grid-cols-2 md:grid-cols-4 gap-4`
- 4 gift cards, each with:
  - `border border-gray-200 rounded-xl p-4 text-center hover:shadow-md transition-shadow`
  - Emoji icon at 40px (bouquet: flower emoji, cake: cake emoji, crown: crown emoji, diamond: gem emoji) -- use actual text emoji characters for simplicity in mockup
  - Gift name from i18n
  - Price: bouquet=100, cake=300, crown=500, diamond=1000 (format as yen)
  - "Send" button: `bg-gradient-to-r from-teal-500 to-cyan-500 text-white text-sm rounded-lg px-4 py-2 w-full`
  - Send button: on click, check `isLoggedIn`. If false, `setShowAuthModal(true)`.

**Section 4: Fan Rank**
- Section title + subtitle
- Mock current rank display: Show "oshi" (3rd rank) as current with `text-teal-600 font-bold text-2xl` and rank icon
- Progress bar: `bg-gray-200 h-3 rounded-full overflow-hidden` with `bg-gradient-to-r from-teal-500 to-cyan-500 h-full rounded-full` at 65% width
- "247/500 chats" progress text
- 5-rank horizontal display (scrollable on mobile): `flex gap-4 overflow-x-auto pb-2`
  - Each rank: `flex-shrink-0 w-28 text-center p-3 rounded-xl`
  - Ranks below current: `bg-teal-50 border border-teal-200` with checkmark
  - Current rank: `bg-teal-100 border-2 border-teal-500 ring-2 ring-teal-300`
  - Ranks above current: `bg-gray-50 border border-gray-200 text-gray-400`
  - Show threshold under each rank (10, 50, 100, 500, 1000)
  - Rank icons as emoji: Newbie=seedling, Fan=star, Oshi=fire, GachiKoi=heart, Eternal=sparkles

**AuthModal:**
- Render `<AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} onLoginSuccess={() => setShowAuthModal(false)} />` at bottom of component, same pattern as chat page.

**Styling notes:**
- Use `space-y-12` between major sections for consistent spacing
- All section titles: `text-xl font-semibold mb-2`
- All section subtitles: `text-gray-500 mb-6`
  </action>
  <verify>
    <automated>cd /Users/kimurahotaka/Documents/sekai-chat-front-mockup && npx next build 2>&1 | tail -5</automated>
  </verify>
  <done>
- /shop renders with all 4 sections (header, subscriptions, gifts, fan rank)
- Monthly/yearly toggle switches prices
- Subscribe/send buttons show AuthModal when logged out
- Design matches existing teal gradient + card style
- Responsive: 1-col mobile, 3-col desktop for plans, 2/4-col for gifts
  </done>
</task>

</tasks>

<verification>
- `npx next build` succeeds with no errors
- Navigate to http://localhost:3333/shop -- page renders all 4 sections
- GlobalNav "Shop" link and MobileTabBar "Shop" tab both navigate to /shop
- Monthly/yearly toggle changes displayed prices with 20% discount on yearly
- Gift cards display 4 items with prices
- Fan rank shows 5 ranks with progress bar
- Subscribe/send buttons trigger AuthModal when not logged in
- Page is bilingual (toggle language in nav)
</verification>

<success_criteria>
Shop page exists at /shop with subscription plans (3 tiers, monthly/yearly toggle), character gift items (4 gifts with prices), and fan rank system (5 ranks with progress). AuthModal gates paid actions. All text is bilingual ja/en. Build passes.
</success_criteria>

<output>
After completion, create `.planning/quick/4-shop-page-with-subscription-plans-charac/4-SUMMARY.md`
</output>
