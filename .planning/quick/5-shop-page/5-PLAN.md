---
phase: quick-5
plan: 5
type: execute
wave: 1
depends_on: []
files_modified:
  - src/app/shop/page.tsx
  - src/lib/i18n.ts
  - src/components/GlobalNav.tsx
  - src/components/MobileTabBar.tsx
autonomous: true
requirements: [SHOP-PAGE]

must_haves:
  truths:
    - "Shop page renders 3 subscription tiers (Free/Premium/VIP) with correct pricing"
    - "Monthly/yearly toggle switches displayed prices with 20% OFF for yearly"
    - "4 gift items display with correct prices (100/300/500/1000 yen)"
    - "5 fan ranks display in order (niwaka -> fan -> oshi -> gachiKoi -> eienNoAi)"
    - "GlobalNav and MobileTabBar Shop links navigate to /shop"
    - "npx next build succeeds"
  artifacts:
    - path: "src/app/shop/page.tsx"
      provides: "Shop page with subscriptions, gifts, fan ranks"
      min_lines: 200
    - path: "src/lib/i18n.ts"
      provides: "shop.* i18n keys in ja and en"
      contains: "shop:"
  key_links:
    - from: "src/app/shop/page.tsx"
      to: "src/lib/i18n.ts"
      via: "useI18n t() calls with shop.* keys"
      pattern: "t\\('shop\\."
    - from: "src/components/GlobalNav.tsx"
      to: "/shop"
      via: "navLinks array href"
      pattern: "href.*shop"
    - from: "src/components/MobileTabBar.tsx"
      to: "/shop"
      via: "tabs array href"
      pattern: "href.*shop"
---

<objective>
Verify and validate the already-implemented Shop page (/shop) covering subscription plans, gift items, and fan ranks. The code already exists -- this plan confirms it matches the specification, all i18n keys resolve correctly, navigation links work, and the build passes.

Purpose: Ensure the shop page mockup is complete and correct before shipping.
Output: Verified shop page passing build with all features intact.
</objective>

<execution_context>
@.planning/quick/5-shop-page/5-PLAN.md
</execution_context>

<context>
@src/app/shop/page.tsx
@src/lib/i18n.ts
@src/components/GlobalNav.tsx
@src/components/MobileTabBar.tsx

<interfaces>
<!-- Already implemented -- executor verifies these exist and are correct -->

From src/app/shop/page.tsx:
- ShopPage component (default export, 'use client')
- PlanCard sub-component (free/premium/vip variants)
- giftItems array: 4 items (bouquet/cake/crown/diamond)
- fanRanks array: 5 ranks (niwaka/fan/oshi/gachiKoi/eienNoAi)
- Monthly/yearly billing toggle with state
- Auth gate via useAuth + AuthModal

From src/lib/i18n.ts:
- shop.title, shop.subtitle
- shop.subscription.* (title, monthly, yearly, discount, subscribe, free/premium/vip with name/price/yearlyPrice/features)
- shop.gifts.* (title, subtitle, send, bouquet/cake/crown/diamond)
- shop.fanRank.* (title, subtitle, currentRank, nextRank, conversations, niwaka/fan/oshi/gachiKoi/eienNoAi)

From src/components/GlobalNav.tsx:
- navLinks includes { key: 'shop', href: '/shop', labelKey: 'nav.shop' }

From src/components/MobileTabBar.tsx:
- tabs includes { key: 'shop', href: '/shop', labelKey: 'nav.shop' }
</interfaces>
</context>

<tasks>

<task type="auto">
  <name>Task 1: Verify shop page implementation against specification</name>
  <files>src/app/shop/page.tsx, src/lib/i18n.ts</files>
  <action>
Verify the existing implementation matches the specification. Check each requirement:

1. **Subscription plans (3 tiers):**
   - Free: 0 yen (monthly and yearly both 0 yen)
   - Premium: 980/month, 9,400/year (20% off 11,760)
   - VIP: 1,980/month, 19,000/year (20% off 23,760)
   - Monthly/yearly toggle switches prices
   - Premium has "Most Popular" badge

2. **Gift items (4 items):**
   - Bouquet 100 yen, Cake 300 yen, Crown 500 yen, Diamond 1,000 yen
   - Each has emoji, name, price, and "send" button

3. **Fan ranks (5 levels):**
   - niwaka (10+), fan (50+), oshi (100+), gachiKoi (500+), eienNoAi (1,000+)
   - Progress bar shows current rank and distance to next rank

4. **i18n keys:** Confirm all shop.* keys exist in BOTH ja and en objects in i18n.ts. No missing keys.

5. **Navigation:** Confirm GlobalNav navLinks and MobileTabBar tabs both include shop entry pointing to /shop.

If any gaps are found, fix them in place. Expected: everything already matches -- no changes needed.
  </action>
  <verify>
    <automated>cd /Users/kimurahotaka/Documents/sekai-chat-front-mockup && grep -c "shop\." src/lib/i18n.ts | head -1 && grep -c "t('shop\." src/app/shop/page.tsx | head -1 && grep "href.*shop" src/components/GlobalNav.tsx src/components/MobileTabBar.tsx</automated>
  </verify>
  <done>All shop page features match specification. Subscription tiers (Free/Premium/VIP), gift items (4), fan ranks (5), i18n keys (ja+en), and navigation links all verified correct.</done>
</task>

<task type="auto">
  <name>Task 2: Build verification</name>
  <files>src/app/shop/page.tsx</files>
  <action>
Run `npx next build` to confirm the shop page compiles without errors. The shop route should appear in the build output as a valid page route. If the build fails, diagnose and fix any TypeScript or import errors in shop/page.tsx or related files.
  </action>
  <verify>
    <automated>cd /Users/kimurahotaka/Documents/sekai-chat-front-mockup && npx next build 2>&1 | tail -30</automated>
  </verify>
  <done>npx next build succeeds with exit code 0. /shop route appears in build output.</done>
</task>

</tasks>

<verification>
- `npx next build` passes
- Shop page at /shop renders subscription plans (3), gifts (4), fan ranks (5)
- Monthly/yearly toggle switches pricing display
- All shop.* i18n keys resolve in both ja and en
- GlobalNav and MobileTabBar both link to /shop
</verification>

<success_criteria>
- Build succeeds with no errors
- Shop page implementation matches specification exactly
- No missing i18n keys in either language
- Navigation to /shop works from both desktop nav and mobile tab bar
</success_criteria>

<output>
After completion, create `.planning/quick/5-shop-page/5-SUMMARY.md`
</output>
