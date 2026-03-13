---
phase: quick-12-3
plan: 12
type: execute
wave: 1
depends_on: []
files_modified:
  - src/app/user/chat/[id]/page.tsx
  - src/lib/i18n.ts
autonomous: true
requirements: []

must_haves:
  truths:
    - "Non-subscribed user sees paywall dialog after sending 3 messages to ANY character (free or paid)"
    - "Subscribed users (premium/vip) can chat without limits"
    - "Paywall dialog for free characters shows only Upgrade Plan CTA (no character purchase option)"
    - "Paywall dialog for paid characters shows both Upgrade Plan and character purchase CTAs (existing behavior)"
    - "Message count persists across page refreshes via localStorage"
  artifacts:
    - path: "src/app/user/chat/[id]/page.tsx"
      provides: "Broadened message limit logic for all characters"
    - path: "src/lib/i18n.ts"
      provides: "Updated paywall i18n text for generic context"
  key_links:
    - from: "src/app/user/chat/[id]/page.tsx"
      to: "src/components/ChatInterface.tsx"
      via: "onMessageLimitReached callback"
      pattern: "onMessageLimitReached.*handleMessageLimitReached"
---

<objective>
Extend the 3-message paywall to ALL characters (free and paid) for non-subscribed users.

Purpose: Currently the paywall only triggers for paid characters. The business requirement is to prompt ALL non-subscribed users to upgrade after 3 messages, regardless of character price type.
Output: Modified chat page and i18n with broadened paywall trigger logic.
</objective>

<execution_context>
@/Users/kimurahotaka/.claude/get-shit-done/workflows/execute-plan.md
@/Users/kimurahotaka/.claude/get-shit-done/templates/summary.md
</execution_context>

<context>
@src/app/user/chat/[id]/page.tsx
@src/components/ChatInterface.tsx
@src/lib/i18n.ts
@src/lib/subscription.tsx
</context>

<tasks>

<task type="auto">
  <name>Task 1: Broaden paywall trigger to all characters and adapt dialog</name>
  <files>src/app/user/chat/[id]/page.tsx, src/lib/i18n.ts</files>
  <action>
In `src/app/user/chat/[id]/page.tsx`:

1. **Change `hasMessageLimit` (line ~123)** to apply to ALL characters when user is not subscribed, not just paid ones:
   - Current: `character?.priceType === 'paid' && !subscription.isPremiumOrAbove && !isCharacterPurchased(...) && !hasAnyTierUnlocked`
   - New: `!subscription.isPremiumOrAbove && !(character?.priceType === 'paid' && (isCharacterPurchased(character?.id ?? 0) || hasAnyTierUnlocked))`
   - Logic: Non-subscribed users always have message limits UNLESS the character is paid AND already purchased/unlocked.

2. **Change the returning-user useEffect (lines ~94-107)** to match the broadened condition:
   - Current condition checks `character.priceType === 'paid'` first
   - New condition: `const hasLimit = !subscription.isPremiumOrAbove && !(character.priceType === 'paid' && (isCharacterPurchased(character.id) || hasAnyTierUnlocked));`
   - For free characters hitting the limit, always show `setShowPaywall(true)` (not unlock popup since there's nothing to unlock)

3. **Change `handleMessageLimitReached` (lines ~109-120)** similarly:
   - For free characters: always show `setShowPaywall(true)` (no unlock popup)
   - For paid characters with unlockTiers: show `setShowUnlockPopup(true)` (existing behavior)
   - For paid characters without tiers: show `setShowPaywall(true)` (existing behavior)

4. **Modify the paywall popup JSX (lines ~496-547)** to conditionally hide the "Purchase this character" secondary CTA when the character is free:
   - Wrap the separator + secondary purchase button in a conditional: `{character.priceType === 'paid' && character.price != null && (...separator and purchase button...)}`
   - Free characters only see the "Upgrade Plan" primary CTA button.

In `src/lib/i18n.ts`:

5. **Update paywall description text** to be more generic (not implying the user hit a paid-character limit):
   - Japanese: `description: 'プレミアム以上のプランに登録すると、無制限で会話できます'` -- this is already generic enough, keep as is.
   - English: `description: 'Subscribe to Premium or higher for unlimited conversations'` -- also generic, keep as is.
   - No i18n changes needed since existing text is already appropriately generic.
  </action>
  <verify>
    <automated>cd /Users/kimurahotaka/Documents/sekai-chat-front-mockup && npx next lint 2>&1 | tail -5</automated>
  </verify>
  <done>
    - Non-subscribed users see paywall after 3 messages on free characters (shows only Upgrade Plan CTA)
    - Non-subscribed users see paywall after 3 messages on paid characters (shows both Upgrade Plan and character purchase CTAs, existing behavior preserved)
    - Subscribed users (premium/vip) chat without limits on all characters
    - Purchased/unlocked paid characters are exempt from limits
    - Message count tracked per-character in localStorage (existing chatCount_{id} pattern)
  </done>
</task>

</tasks>

<verification>
1. Open a free character chat page (e.g., /user/chat/3 or /user/chat/5) while NOT subscribed
2. Send 3 messages -- paywall dialog should appear with only the "Upgrade Plan" button (no character purchase option)
3. Open a paid character chat page (e.g., /user/chat/1) while NOT subscribed
4. Send 3 messages -- paywall dialog should appear with both "Upgrade Plan" and "Purchase this character" CTAs
5. Subscribe to premium via /shop, return to any character chat -- no message limits
6. Refresh page after hitting limit -- paywall should reappear (localStorage persistence)
</verification>

<success_criteria>
- Paywall dialog triggers after 3 messages for ALL characters when user is on free subscription plan
- Free characters show single-CTA paywall (Upgrade Plan only)
- Paid characters show dual-CTA paywall (Upgrade + Purchase, existing behavior)
- Premium/VIP users are completely exempt
- No regressions in existing paid-character paywall flow
</success_criteria>

<output>
After completion, create `.planning/quick/12-3/12-SUMMARY.md`
</output>
