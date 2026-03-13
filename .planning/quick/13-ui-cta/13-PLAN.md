---
phase: quick-13
plan: 13
type: execute
wave: 1
depends_on: []
files_modified:
  - src/lib/i18n.ts
  - src/app/user/chat/[id]/page.tsx
autonomous: true
requirements: [PAYWALL-CTA-REDESIGN]

must_haves:
  truths:
    - "English locale paywall shows social proof text instead of raw key"
    - "English CTA text matches the persuasive tone of Japanese CTA"
    - "Paywall overlay renders blur + avatar + message box + gold CTA + social proof on all characters for non-subscribed users after 3 messages"
  artifacts:
    - path: "src/lib/i18n.ts"
      provides: "Complete English subscription.paywall keys including socialProof"
      contains: "socialProof"
    - path: "src/app/user/chat/[id]/page.tsx"
      provides: "Paywall overlay with blur, avatar, gold CTA, social proof"
      contains: "backdrop-blur"
  key_links:
    - from: "src/app/user/chat/[id]/page.tsx"
      to: "src/lib/i18n.ts"
      via: "t('subscription.paywall.socialProof')"
      pattern: "subscription\\.paywall\\.socialProof"
---

<objective>
Complete the paywall UI refresh by adding missing English i18n keys and aligning CTA copy across both locales.

Purpose: The Japanese paywall text was updated with persuasive CTA copy (gold upgrade button, social proof), but the English locale is missing the `socialProof` key and has less compelling CTA text. This plan closes the gap so both locales render correctly.

Output: Fully bilingual paywall overlay with blur + avatar + message box + gold CTA + social proof.
</objective>

<execution_context>
@/Users/kimurahotaka/.claude/get-shit-done/workflows/execute-plan.md
@/Users/kimurahotaka/.claude/get-shit-done/templates/summary.md
</execution_context>

<context>
@.planning/STATE.md
@src/app/user/chat/[id]/page.tsx
@src/lib/i18n.ts
</context>

<tasks>

<task type="auto">
  <name>Task 1: Add missing English i18n keys and align CTA copy</name>
  <files>src/lib/i18n.ts</files>
  <action>
In the English (`en`) section of `src/lib/i18n.ts`, update the `subscription.paywall` object (currently at approx line 1123-1131):

Current English:
```
subscription: {
  paywall: {
    title: 'Message limit reached',
    description: 'Subscribe to Premium or higher for unlimited conversations',
    upgradeButton: 'Upgrade Plan',
    characterPurchase: 'Purchase this character',
    orSeparator: 'or',
  },
},
```

Change to:
```
subscription: {
  paywall: {
    title: 'Message limit reached',
    description: 'Subscribe to Premium or higher for unlimited conversations',
    upgradeButton: 'Upgrade to Premium and continue',
    characterPurchase: 'Purchase this character and continue',
    orSeparator: 'or',
    socialProof: 'Already enjoyed by many users',
  },
},
```

Changes:
1. Add `socialProof: 'Already enjoyed by many users'` -- matches Japanese "suguni ooku no yuuzaa ga riyouchuu"
2. Update `upgradeButton` from "Upgrade Plan" to "Upgrade to Premium and continue" -- matches Japanese persuasive tone "puran wo appuguredo shite tsuzukeru"
3. Update `characterPurchase` from "Purchase this character" to "Purchase this character and continue" -- matches Japanese "kono kyara wo kounyuu shite tsuzukeru"

Do NOT modify the Japanese (`ja`) section -- it is already correct.
  </action>
  <verify>
    <automated>cd /Users/kimurahotaka/Documents/sekai-chat-front-mockup && grep -A 8 "paywall:" src/lib/i18n.ts | grep -c "socialProof" | grep -q "2" && echo "PASS: socialProof in both locales" || (echo "Checking both..." && grep "socialProof" src/lib/i18n.ts)</automated>
  </verify>
  <done>English `subscription.paywall` has `socialProof`, `upgradeButton`, and `characterPurchase` keys aligned with Japanese persuasive copy. Both locales have identical key structure.</done>
</task>

<task type="auto">
  <name>Task 2: Verify paywall UI completeness and fix any minor gaps</name>
  <files>src/app/user/chat/[id]/page.tsx</files>
  <action>
Review the existing paywall overlay (lines 496-558 of `src/app/user/chat/[id]/page.tsx`) for completeness against the reference design:

Checklist (all already present -- verify each, do NOT remove):
- [x] Dark semi-transparent overlay: `bg-black/70 backdrop-blur-md` (line 499)
- [x] Character avatar: round image with `border-4 border-white/30` (lines 504-510)
- [x] Character name: white text (line 513)
- [x] Message box: frosted glass `bg-white/10 border border-white/20 rounded-2xl` (lines 516-520)
- [x] Gold CTA button: `from-amber-400 to-yellow-400` gradient (lines 523-528)
- [x] Secondary CTA for paid characters: border button with price (lines 531-551)
- [x] Social proof: `t('subscription.paywall.socialProof')` (lines 554-556)

If all items are present and correctly structured, make NO changes to this file. The existing hand-written UI is complete.

Only make changes if:
1. Any of the checklist items above is missing or broken
2. The social proof text styling could be improved (currently `text-white/40 text-xs mt-6` -- this is adequate)

The existing implementation matches the reference design (dark overlay, avatar, message box, gold CTA, social proof). Do not over-engineer or restructure what already works.
  </action>
  <verify>
    <automated>cd /Users/kimurahotaka/Documents/sekai-chat-front-mockup && npx next build 2>&1 | tail -5</automated>
  </verify>
  <done>Paywall overlay in chat page renders all 6 required elements: blur overlay, character avatar, character name, message box, gold CTA, and social proof text. Build passes without errors.</done>
</task>

</tasks>

<verification>
1. `npx next build` completes without errors
2. Switch to English locale on the chat page paywall -- social proof text displays as "Already enjoyed by many users" (not raw key)
3. Gold CTA button text displays as "Upgrade to Premium and continue" in English
4. Japanese locale remains unchanged -- "suguni ooku no yuuzaa ga riyouchuu" social proof, "puran wo appuguredo shite tsuzukeru" CTA
</verification>

<success_criteria>
- Both `ja` and `en` locales have identical `subscription.paywall` key structure (title, description, upgradeButton, characterPurchase, orSeparator, socialProof)
- English CTA copy is persuasive and aligned with Japanese
- Paywall overlay renders blur + avatar + message box + gold CTA + social proof
- No regressions in existing functionality
</success_criteria>

<output>
After completion, create `.planning/quick/13-ui-cta/13-SUMMARY.md`
</output>
