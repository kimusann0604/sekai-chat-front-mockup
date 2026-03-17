---
phase: quick-15
plan: 01
type: execute
wave: 1
depends_on: []
files_modified:
  - src/components/CharacterCard.tsx
autonomous: true
requirements: [QUICK-15]

must_haves:
  truths:
    - "isPlayed characters show a teal progress bar at the bottom edge of the thumbnail (YouTube watched-bar style)"
    - "isUpdated characters show a bold NEW badge at the top-right corner of the thumbnail"
    - "Old pill badges with checkmark/refresh icons are completely removed"
    - "Price badge (top-left) and favorite heart (top-right non-updated) remain unaffected"
    - "When both isPlayed and isUpdated are true, both the progress bar and NEW badge display simultaneously"
  artifacts:
    - path: "src/components/CharacterCard.tsx"
      provides: "YouTube-style status indicators"
      contains: "NEW"
  key_links: []
---

<objective>
Replace the current icon-only pill badges for isPlayed/isUpdated on CharacterCard with YouTube-inspired status indicators. isPlayed becomes a teal progress bar spanning the bottom of the thumbnail (like YouTube's red watched bar). isUpdated becomes a prominent "NEW" text badge at the top-right of the thumbnail.

Purpose: Make character status more intuitive by leveraging familiar YouTube visual patterns users already understand.
Output: Updated CharacterCard.tsx with YouTube-style status UI.
</objective>

<execution_context>
@/Users/kimurahotaka/.claude/get-shit-done/workflows/execute-plan.md
@/Users/kimurahotaka/.claude/get-shit-done/templates/summary.md
</execution_context>

<context>
@src/components/CharacterCard.tsx
@src/lib/api.ts (Character interface with isPlayed, isUpdated fields)
</context>

<tasks>

<task type="auto">
  <name>Task 1: Replace status badges with YouTube-style indicators</name>
  <files>src/components/CharacterCard.tsx</files>
  <action>
In the user-mode card's thumbnail area (inside the `<Link>` wrapping the `relative aspect-[3/4]` div), replace the existing status badges block (lines 117-134, the `{(character.isPlayed || character.isUpdated) && (...)}` section) with two separate indicators:

1. **isPlayed -- Progress bar (YouTube watched-bar style):**
   - Remove the old checkmark pill badge entirely.
   - Add a `div` positioned `absolute bottom-0 left-0 right-0` (flush to the bottom edge of the thumbnail, no gap).
   - Height: `h-1` (4px, same as YouTube's bar).
   - Background: `bg-teal-500` (brand teal, replacing YouTube's red).
   - Width: `w-3/4` to simulate ~75% progress (static mock value -- this is a mockup).
   - No rounded corners on the bar itself (flush against card bottom edge).
   - Add a subtle `z-10` to ensure it renders above the hover gradient overlay.

2. **isUpdated -- "NEW" badge:**
   - Remove the old refresh-icon pill badge entirely.
   - Add a `span` positioned `absolute top-2 right-2`.
   - IMPORTANT: When `isFavorited` is also true, the heart icon currently occupies `top-2 right-2`. In that case, shift the NEW badge to `top-2 right-9` (offset left of the heart) so they don't overlap. Use a conditional class: `character.isFavorited ? 'right-9' : 'right-2'`.
   - Styling: `bg-white text-gray-900 text-[10px] font-bold px-1.5 py-0.5 rounded-sm shadow-sm` -- a compact white badge with dark text that stands out on any thumbnail. This is intentionally NOT teal/pink to differentiate from the price badge.
   - Content: The literal text "NEW".

3. **Cleanup:**
   - Remove the entire old `{(character.isPlayed || character.isUpdated) && (...)}` block with its flex container and both SVG pill badges.
   - The isPlayed and isUpdated indicators are now independent elements, not grouped in a shared container.
  </action>
  <verify>
    <automated>cd /Users/kimurahotaka/Documents/sekai-chat-front-mockup && npx next build 2>&1 | tail -5</automated>
  </verify>
  <done>
    - Old pill badges (checkmark icon for isPlayed, refresh icon for isUpdated) are completely removed
    - isPlayed renders a teal progress bar (h-1, w-3/4, bg-teal-500) flush to the bottom of the thumbnail
    - isUpdated renders a white "NEW" text badge at top-right of the thumbnail
    - NEW badge shifts left when favorite heart is also present (no overlap)
    - Price badge at top-left remains unaffected
    - Build succeeds with no TypeScript errors
  </done>
</task>

</tasks>

<verification>
- `npx next build` completes without errors
- Visual inspection: isPlayed card shows teal bar at thumbnail bottom edge
- Visual inspection: isUpdated card shows "NEW" badge at thumbnail top-right
- Visual inspection: Card with both isPlayed+isUpdated shows both indicators
- Visual inspection: Card with isUpdated+isFavorited shows NEW badge offset from heart
</verification>

<success_criteria>
CharacterCard user-mode thumbnail displays YouTube-style status indicators: a teal progress bar for played status and a "NEW" text badge for updated status, replacing the previous icon-only pill badges.
</success_criteria>

<output>
After completion, create `.planning/quick/15-youtube-ui/15-SUMMARY.md`
</output>
