---
phase: quick-6
plan: 01
type: execute
wave: 1
depends_on: []
files_modified:
  - src/lib/subscription.tsx
  - src/lib/auth.tsx
  - src/app/shop/page.tsx
  - src/app/user/chat/[id]/page.tsx
  - src/components/ChatInterface.tsx
  - src/lib/i18n.ts
  - src/app/layout.tsx
autonomous: true
requirements: [SUB-01, SUB-02, SUB-03]
must_haves:
  truths:
    - "Shop page subscribe button triggers mock registration for logged-in users, changing button to 'Current Plan'"
    - "Shop page subscribe button shows AuthModal for non-logged-in users"
    - "Paid character chat shows paywall popup after 3 AI replies when user is on free plan"
    - "Premium/VIP subscribers can chat with paid characters without message limit"
    - "Free characters have no message limit regardless of subscription plan"
    - "Message count persists in localStorage across sessions"
    - "Subscription state persists in localStorage and is accessible globally via React Context"
  artifacts:
    - path: "src/lib/subscription.tsx"
      provides: "SubscriptionContext with plan state, localStorage persistence, subscribe/unsubscribe actions"
      exports: ["SubscriptionProvider", "useSubscription"]
    - path: "src/app/shop/page.tsx"
      provides: "Subscribe button that toggles between 'Subscribe' and 'Current Plan' based on subscription state"
    - path: "src/components/ChatInterface.tsx"
      provides: "Message count tracking with paywall callback when limit reached on paid characters"
    - path: "src/app/user/chat/[id]/page.tsx"
      provides: "Paywall popup with dark overlay, character image, price, and purchase button"
  key_links:
    - from: "src/lib/subscription.tsx"
      to: "localStorage"
      via: "useEffect hydration on mount"
      pattern: "localStorage\\.getItem.*mockSubscription"
    - from: "src/app/shop/page.tsx"
      to: "src/lib/subscription.tsx"
      via: "useSubscription hook"
      pattern: "useSubscription"
    - from: "src/components/ChatInterface.tsx"
      to: "localStorage"
      via: "message count per character stored in localStorage"
      pattern: "localStorage.*chatCount"
    - from: "src/app/user/chat/[id]/page.tsx"
      to: "src/lib/subscription.tsx"
      via: "useSubscription to check plan level"
      pattern: "useSubscription.*plan"
---

<objective>
Implement subscription registration flow and paid character chat message limits.

Purpose: Make the shop subscription buttons functional (mock registration with state persistence) and enforce a 3-message limit on paid character chats for free-plan users, showing a paywall popup when the limit is reached.

Output: Working subscription flow on shop page + message-gated paywall on paid character chats.
</objective>

<execution_context>
@.planning/STATE.md
</execution_context>

<context>
@src/lib/auth.tsx (AuthContext pattern to follow for SubscriptionContext)
@src/app/shop/page.tsx (current shop page with subscribe buttons)
@src/app/user/chat/[id]/page.tsx (chat page with existing unlock popup)
@src/components/ChatInterface.tsx (chat message handling)
@src/lib/api.ts (Character type with priceType field)
@src/lib/i18n.ts (i18n keys to add)

<interfaces>
From src/lib/auth.tsx:
```typescript
interface AuthContextType {
  isLoggedIn: boolean;
  user: AuthUser | null;
  login: () => void;
  logout: () => void;
}
// Pattern: createContext + Provider + useAuth hook + localStorage persistence + hydration guard
```

From src/lib/api.ts:
```typescript
export interface Character {
  id: number;
  name: string;
  priceType?: 'free' | 'paid';
  price?: number;
  imageUrl: string;
  // ... other fields
}
```

From src/components/ChatInterface.tsx:
```typescript
interface ChatInterfaceProps {
  character: Character;
  locale: Locale;
  onToggleLocale: () => void;
  t: (key: string) => string;
}
// handleSend() adds user message, then setTimeout 500ms adds character response
```

From src/app/shop/page.tsx:
```typescript
// PlanCard component receives: name, price, features, badge?, buttonLabel, onSubscribe, variant
// handleSubscribe: if !isLoggedIn -> showAuthModal, else -> (currently empty comment)
```
</interfaces>
</context>

<tasks>

<task type="auto">
  <name>Task 1: Create SubscriptionContext and wire shop page subscribe flow</name>
  <files>src/lib/subscription.tsx, src/app/layout.tsx, src/app/shop/page.tsx, src/lib/i18n.ts</files>
  <action>
1. Create `src/lib/subscription.tsx` following the exact same pattern as `src/lib/auth.tsx`:
   - Define `SubscriptionPlan` type: `'free' | 'premium' | 'vip'`
   - Define `SubscriptionContextType`: `{ plan: SubscriptionPlan; subscribe: (plan: SubscriptionPlan) => void; unsubscribe: () => void; isPremiumOrAbove: boolean; }`
   - `SubscriptionProvider`: reads `localStorage.getItem('mockSubscription')` on mount (default: `'free'`), sets `hydrated` flag same as AuthProvider pattern. `subscribe` writes to localStorage, `unsubscribe` resets to `'free'`. Compute `isPremiumOrAbove` as `plan === 'premium' || plan === 'vip'`.
   - Export `useSubscription` hook.

2. Wrap `SubscriptionProvider` around children in `src/app/layout.tsx`, inside `AuthProvider` (same nesting level).

3. Update `src/app/shop/page.tsx`:
   - Import `useSubscription` from `@/lib/subscription`.
   - Replace `handleSubscribe` with a function that takes `planVariant: 'free' | 'premium' | 'vip'`:
     - If not logged in -> show AuthModal (existing behavior).
     - If already subscribed to that plan -> do nothing (it's the current plan).
     - Otherwise -> call `subscribe(planVariant)`.
   - Update `PlanCard` to accept optional `isCurrent: boolean` prop.
   - When `isCurrent` is true, the button shows `t('shop.subscription.currentPlan')` text with a muted green style (`bg-teal-100 text-teal-700 cursor-default`) and is non-clickable.
   - Pass `isCurrent={subscription.plan === variant}` to each PlanCard.
   - Pass the specific variant to `onSubscribe` per card: `() => handleSubscribe('free')`, `() => handleSubscribe('premium')`, `() => handleSubscribe('vip')`.

4. Add i18n keys (both ja and en already have `shop.subscription.currentPlan` defined - verify and keep):
   - ja: `subscription.paywall.title`: '会話回数の上限に達しました'
   - ja: `subscription.paywall.description`: 'プレミアム以上のプランに登録すると、無制限で会話できます'
   - ja: `subscription.paywall.upgradeButton`: 'プランをアップグレード'
   - ja: `subscription.paywall.characterPurchase`: 'このキャラを購入'
   - ja: `subscription.paywall.orSeparator`: 'または'
   - en: `subscription.paywall.title`: 'Message limit reached'
   - en: `subscription.paywall.description`: 'Subscribe to Premium or higher for unlimited conversations'
   - en: `subscription.paywall.upgradeButton`: 'Upgrade Plan'
   - en: `subscription.paywall.characterPurchase`: 'Purchase this character'
   - en: `subscription.paywall.orSeparator`: 'or'
  </action>
  <verify>
    <automated>cd /Users/kimurahotaka/Documents/sekai-chat-front-mockup && npx next build 2>&1 | tail -5</automated>
  </verify>
  <done>SubscriptionProvider exists and wraps app. Shop page subscribe buttons show "Current Plan" for active plan and trigger mock registration for other plans. i18n keys added for paywall.</done>
</task>

<task type="auto">
  <name>Task 2: Add message limit and paywall popup to paid character chat</name>
  <files>src/components/ChatInterface.tsx, src/app/user/chat/[id]/page.tsx</files>
  <action>
1. Update `src/components/ChatInterface.tsx`:
   - Add optional prop `onMessageLimitReached?: () => void` to `ChatInterfaceProps`.
   - Track AI reply count in state: count character-role messages (excluding the initial greeting with id '0').
   - In `handleSend`, after the character response is added (inside the setTimeout callback, after `setMessages`), check: if `onMessageLimitReached` is defined AND the new total character replies (excluding greeting) >= 3, call `onMessageLimitReached()`.
   - When `onMessageLimitReached` has been triggered (track with a ref `limitReachedRef`), disable the input and send button. Show a subtle overlay text on the input area: "Message limit reached" in muted gray.

2. Update `src/app/user/chat/[id]/page.tsx`:
   - Import `useSubscription` from `@/lib/subscription`.
   - Add state: `const [showPaywall, setShowPaywall] = useState(false)`.
   - Determine if message limit applies: `const hasMessageLimit = character.priceType === 'paid' && !subscription.isPremiumOrAbove`.
   - Check localStorage for existing count on mount: key `chatCount_${id}`. If count >= 3 and `hasMessageLimit`, set `showPaywall(true)` immediately (returning user who already hit limit).
   - Pass `onMessageLimitReached` to `ChatInterface` ONLY when `hasMessageLimit` is true. The callback: increments count in localStorage (`chatCount_${id}`), then if count >= 3 calls `setShowPaywall(true)`.
   - Actually, simpler approach: track message count via localStorage. In ChatInterface's `onMessageLimitReached` callback (from chat page), write the count and show paywall.
   - Build paywall popup (rendered when `showPaywall` is true):
     - Dark overlay: `fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center`
     - Card: `bg-white rounded-2xl max-w-sm w-full mx-4 overflow-hidden shadow-2xl`
     - Top section: Character image as banner (aspect-[16/9], object-cover, object-top) using `character.imageUrl`
     - Content section (p-6):
       - Character name in bold
       - Title: `t('subscription.paywall.title')` in text-lg font-bold
       - Description: `t('subscription.paywall.description')` in text-sm text-gray-500
       - Primary CTA: `t('subscription.paywall.upgradeButton')` - gradient button (from-teal-500 to-cyan-500), links to `/shop` via router.push
       - Separator: `t('subscription.paywall.orSeparator')` with horizontal lines
       - Secondary CTA: `t('subscription.paywall.characterPurchase')` + price (yen + character.price) - outline button, on click triggers the existing `handleSimpleUnlock` flow and closes paywall
     - No dismiss/close button (user must choose an action or navigate away via header back button)
   - Free characters (`priceType === 'free'` or undefined): NO message limit, do NOT pass `onMessageLimitReached`.
  </action>
  <verify>
    <automated>cd /Users/kimurahotaka/Documents/sekai-chat-front-mockup && npx next build 2>&1 | tail -5</automated>
  </verify>
  <done>Paid character chats show paywall popup after 3 AI replies for free-plan users. Premium/VIP users have no limit. Free characters have no limit. Message count persists in localStorage. Paywall shows character image, price, upgrade and purchase CTAs.</done>
</task>

</tasks>

<verification>
1. Build succeeds: `npx next build` passes without errors
2. Shop page: clicking "Subscribe" on Premium when logged in changes button to "Current Plan" with green muted style
3. Shop page: clicking "Subscribe" when not logged in shows AuthModal
4. Paid character chat (e.g., character ID 1): after 3 AI replies, paywall popup appears with dark overlay + character image + price + upgrade/purchase buttons
5. Refreshing the paid character chat page still shows paywall (localStorage persistence)
6. After subscribing to Premium on shop, returning to paid character chat has no message limit
7. Free character chat (e.g., character ID 3): no message limit regardless of subscription plan
</verification>

<success_criteria>
- SubscriptionContext provides global plan state with localStorage persistence
- Shop subscribe buttons are functional with current-plan indicator
- Paid character chat enforces 3-message limit for free-plan users
- Paywall popup uses ticket-purchase style design (dark overlay, character image, price, CTAs)
- Premium+ subscribers bypass all message limits
- Free characters are always unlimited
- Message counts persist across page refreshes via localStorage
</success_criteria>

<output>
After completion, create `.planning/quick/6-subscription-and-payment-flow/6-SUMMARY.md`
</output>
