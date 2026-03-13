---
phase: quick-12-3
plan: 12
subsystem: chat-paywall
tags: [paywall, subscription, message-limit, free-characters]
dependency_graph:
  requires: [quick-6-subscription-and-payment-flow]
  provides: [universal-message-limit-paywall]
  affects: [user-chat-page]
tech_stack:
  patterns: [conditional-CTA-rendering, broadened-subscription-gate]
key_files:
  modified:
    - src/app/user/chat/[id]/page.tsx
decisions:
  - "No i18n changes needed -- existing paywall text is already generic (not tied to paid characters)"
  - "Free characters show single-CTA paywall (Upgrade Plan only); paid characters retain dual-CTA (Upgrade + Purchase)"
  - "Purchased/unlocked paid characters remain fully exempt from message limits"
metrics:
  duration: 2min
  completed: "2026-03-13T14:02:36Z"
---

# Quick Task 12-3: Broaden Paywall to All Characters Summary

Extend the 3-message paywall trigger from paid-only characters to ALL characters for non-subscribed users, with conditional CTA display based on character price type.

## One-liner

Universal 3-message paywall for all non-subscribed users with single-CTA (Upgrade) for free characters and dual-CTA (Upgrade + Purchase) for paid characters.

## What Was Done

### Task 1: Broaden paywall trigger to all characters and adapt dialog
**Commit:** `9acdd52`

**Changes to `src/app/user/chat/[id]/page.tsx`:**

1. **`hasMessageLimit` (line ~123):** Changed from `character?.priceType === 'paid' && !subscription.isPremiumOrAbove && ...` to `!subscription.isPremiumOrAbove && !(character?.priceType === 'paid' && (isPurchased || hasAnyTierUnlocked))`. Non-subscribed users now always have message limits unless the character is a paid one that they already own.

2. **Returning-user useEffect (lines ~93-107):** Broadened the limit check to match the new logic. For free characters hitting the limit, always shows paywall (no unlock popup since nothing to unlock). For paid characters with tiers, shows unlock popup.

3. **`handleMessageLimitReached` (lines ~109-120):** Added `character?.priceType === 'paid'` guard before showing unlock popup. Free characters always route to paywall.

4. **Paywall popup JSX (lines ~523-545):** Wrapped the separator + "Purchase this character" secondary CTA in `{character.priceType === 'paid' && character.price != null && (...)}`. Free characters now only see the "Upgrade Plan" primary CTA.

**No changes to `src/lib/i18n.ts`:** Verified that existing paywall text is already generic:
- JA: "Premium or higher plan for unlimited conversations"
- EN: "Subscribe to Premium or higher for unlimited conversations"

## Deviations from Plan

None -- plan executed exactly as written.

## Verification

- TypeScript type-check (`tsc --noEmit`): PASSED with zero errors
- Logic verification:
  - Free characters + non-subscribed: `hasMessageLimit = true`, paywall shows Upgrade only
  - Paid characters + non-subscribed + not purchased: `hasMessageLimit = true`, paywall shows Upgrade + Purchase
  - Paid characters + purchased/unlocked: `hasMessageLimit = false`, no limits
  - Premium/VIP users: `hasMessageLimit = false`, no limits on any character

## Self-Check: PASSED

- [x] src/app/user/chat/[id]/page.tsx -- FOUND
- [x] Commit 9acdd52 -- FOUND
- [x] 12-SUMMARY.md -- FOUND
