---
phase: quick-3
plan: 01
type: execute
wave: 1
depends_on: []
files_modified:
  - src/app/mypage/page.tsx
  - src/app/page.tsx
  - src/app/user/page.tsx
  - src/app/user/character/[id]/page.tsx
  - src/components/CreatorForm.tsx
  - src/app/creator/preview/[id]/page.tsx
  - src/components/LanguageSwitcher.tsx
autonomous: true
requirements: [RESP-TABS, RESP-VISUAL]
must_haves:
  truths:
    - "MyPage tab buttons fill width evenly on mobile, normal on desktop"
    - "Home banner, filter bar, and grid have tighter spacing on mobile"
    - "Browse page filter bar and grid have tighter spacing on mobile"
    - "Character detail tagline and social stats are compact on mobile"
    - "CreatorForm sections have reduced vertical spacing on mobile"
    - "Preview header is shorter on mobile with smaller text and buttons"
    - "LanguageSwitcher is smaller on mobile"
  artifacts:
    - path: "src/app/mypage/page.tsx"
      provides: "Tab buttons with flex-1 sm:flex-none and reduced padding"
    - path: "src/app/page.tsx"
      provides: "Responsive banner, filter bar, grid spacing"
    - path: "src/app/user/page.tsx"
      provides: "Responsive filter bar and grid spacing"
    - path: "src/app/user/character/[id]/page.tsx"
      provides: "Responsive tagline size and social stats gap"
    - path: "src/components/CreatorForm.tsx"
      provides: "Responsive form vertical spacing"
    - path: "src/app/creator/preview/[id]/page.tsx"
      provides: "Responsive preview header"
    - path: "src/components/LanguageSwitcher.tsx"
      provides: "Responsive button sizing"
  key_links: []
---

<objective>
Apply remaining responsive Tailwind class adjustments across 7 files: mypage tab buttons, home/browse spacing, character detail compactness, creator form spacing, preview header sizing, and language switcher sizing.

Purpose: Complete the mobile responsive pass (P2 remainder + P3 visual adjustments) so all pages look correct on narrow viewports.
Output: 7 updated files with mobile-first responsive Tailwind classes.
</objective>

<execution_context>
@/Users/kimurahotaka/.claude/get-shit-done/workflows/execute-plan.md
@/Users/kimurahotaka/.claude/get-shit-done/templates/summary.md
</execution_context>

<context>
All changes are Tailwind class string replacements -- no logic, state, or structural changes.
Each change follows the same pattern: replace a fixed value with `{mobile-value} sm:{desktop-value}`.
</context>

<tasks>

<task type="auto">
  <name>Task 1: MyPage tabs, LanguageSwitcher, and CreatorForm spacing</name>
  <files>src/app/mypage/page.tsx, src/components/LanguageSwitcher.tsx, src/components/CreatorForm.tsx</files>
  <action>
**mypage/page.tsx -- Tab buttons (lines ~273-291):**
Both tab buttons currently have className containing `px-6 py-3`. Change both to add `flex-1 sm:flex-none` and replace `px-6` with `px-4 sm:px-6`. The exact changes:
- Line 275: `className={`px-6 py-3 text-sm ...` -> `className={`flex-1 sm:flex-none px-4 sm:px-6 py-3 text-sm ...`
- Line 285: same change for the second tab button

**LanguageSwitcher.tsx -- Button sizing (line ~14):**
Current: `className="flex items-center gap-2 px-4 py-2 bg-white ..."`
Change to: `className="flex items-center gap-1.5 px-3 py-1.5 text-sm sm:gap-2 sm:px-4 sm:py-2 sm:text-base bg-white ..."`

**CreatorForm.tsx -- Form vertical spacing:**
- Line 230: `className="space-y-8"` on the form element -> `className="space-y-5 sm:space-y-8"`
- Line 232: `gap-8` in the grid div -> `gap-5 sm:gap-8`
- Line 377: `space-y-6` on the right column div -> `space-y-4 sm:space-y-6`
  </action>
  <verify>
    <automated>cd /Users/kimurahotaka/Documents/sekai-chat-front-mockup && grep -n "flex-1 sm:flex-none" src/app/mypage/page.tsx | wc -l | grep -q 2 && grep -n "gap-1.5 px-3 py-1.5 text-sm sm:gap-2 sm:px-4 sm:py-2 sm:text-base" src/components/LanguageSwitcher.tsx | wc -l | grep -q 1 && grep -n "space-y-5 sm:space-y-8" src/components/CreatorForm.tsx | wc -l | grep -q 1 && grep -n "gap-5 sm:gap-8" src/components/CreatorForm.tsx | wc -l | grep -q 1 && grep -n "space-y-4 sm:space-y-6" src/components/CreatorForm.tsx | wc -l | grep -q 1 && echo "PASS"</automated>
  </verify>
  <done>MyPage tab buttons have flex-1 sm:flex-none and px-4 sm:px-6. LanguageSwitcher has smaller mobile sizing. CreatorForm has reduced mobile spacing.</done>
</task>

<task type="auto">
  <name>Task 2: Home, browse, character detail, and preview header responsive adjustments</name>
  <files>src/app/page.tsx, src/app/user/page.tsx, src/app/user/character/[id]/page.tsx, src/app/creator/preview/[id]/page.tsx</files>
  <action>
**page.tsx (home):**
- Line 95: Banner section `py-8` -> `py-4 sm:py-8`
- Line 114: Filter bar `py-3` -> `py-2 sm:py-3`, and `mb-6` -> `mb-4 sm:mb-6`
- Line 115: `gap-3` -> `gap-2 sm:gap-3`
- Line 209: Character grid `gap-4` -> `gap-3 sm:gap-4`

**user/page.tsx (browse):**
- Line 108: Filter bar `py-3` -> `py-2 sm:py-3`, and `mb-6` -> `mb-4 sm:mb-6`
- Line 109: `gap-3` -> `gap-2 sm:gap-3`
- Line 203: Character grid `gap-4` -> `gap-3 sm:gap-4`

**user/character/[id]/page.tsx (character detail):**
- Line 154: Tagline `text-lg` -> `text-base sm:text-lg`
- Line 172: Social stats `gap-6` -> `gap-3 sm:gap-6`

**creator/preview/[id]/page.tsx (preview header):**
- Line 52: Header inner div `h-20` -> `h-16 sm:h-20`
- Line 59: Title `text-xl` -> `text-sm sm:text-xl`, and wrap character name in `<span className="hidden sm:inline">`: change from `{t('creator.previewPage.title')}: {character.name}` to `{t('creator.previewPage.title')}<span className="hidden sm:inline">: {character.name}</span>` (Note: the h1 must become JSX with JSX children, not a single text node)
- Line 61: Button container `gap-3` -> `gap-2 sm:gap-3`
- Lines 63 and 67: Both buttons (btn-outline and btn-gradient) add responsive sizing: `text-xs sm:text-sm py-2 px-3 sm:py-3 sm:px-6`. For the btn-outline button on line 63, change `className="btn-outline"` to `className="btn-outline text-xs sm:text-sm py-2 px-3 sm:py-3 sm:px-6"`. For the btn-gradient button on line 67, change `className="btn-gradient"` to `className="btn-gradient text-xs sm:text-sm py-2 px-3 sm:py-3 sm:px-6"`.
  </action>
  <verify>
    <automated>cd /Users/kimurahotaka/Documents/sekai-chat-front-mockup && grep "py-4 sm:py-8" src/app/page.tsx | wc -l | grep -q 1 && grep "py-2 sm:py-3" src/app/page.tsx | wc -l | grep -q 1 && grep "gap-2 sm:gap-3" src/app/page.tsx | wc -l | grep -q 1 && grep "gap-3 sm:gap-4" src/app/page.tsx | wc -l | grep -q 1 && grep "py-2 sm:py-3" src/app/user/page.tsx | wc -l | grep -q 1 && grep "gap-2 sm:gap-3" src/app/user/page.tsx | wc -l | grep -q 1 && grep "gap-3 sm:gap-4" src/app/user/page.tsx | wc -l | grep -q 1 && grep "text-base sm:text-lg" src/app/user/character/\\[id\\]/page.tsx | wc -l | grep -q 1 && grep "gap-3 sm:gap-6" src/app/user/character/\\[id\\]/page.tsx | wc -l | grep -q 1 && grep "h-16 sm:h-20" src/app/creator/preview/\\[id\\]/page.tsx | wc -l | grep -q 1 && grep "text-sm sm:text-xl" src/app/creator/preview/\\[id\\]/page.tsx | wc -l | grep -q 1 && echo "PASS"</automated>
  </verify>
  <done>Home banner/filter/grid, browse filter/grid, character detail tagline/stats, and preview header all have mobile-responsive Tailwind classes.</done>
</task>

</tasks>

<verification>
All 7 files have responsive Tailwind class pairs (mobile-first with sm: breakpoint overrides). No logic, state, or structural changes -- purely CSS class adjustments.
Run `npm run build` to confirm no syntax errors were introduced.
</verification>

<success_criteria>
- All specified Tailwind class changes applied across 7 files
- No build errors
- Mobile viewport shows tighter spacing, smaller text, and full-width tab buttons
- Desktop viewport (sm+) retains original spacing and sizing
</success_criteria>

<output>
After completion, create `.planning/quick/3-responsive-remaining-mypage-tabs-visual-/3-SUMMARY.md`
</output>
