---
phase: quick-7
plan: 01
type: execute
wave: 1
depends_on: []
files_modified:
  - src/components/FeaturedCarousel.tsx
  - src/app/page.tsx
  - src/lib/i18n.ts
autonomous: true
requirements: [QUICK-7]
must_haves:
  truths:
    - "User sees large featured character cards above the browse grid on the top page"
    - "User can swipe/scroll horizontally through top 5 characters sorted by viewCount"
    - "Each card shows character image, name, tagline, featured label, and viewCount"
    - "Dot indicators show current position in the carousel"
    - "Desktop shows left/right arrow navigation buttons"
    - "Clicking a card navigates to that character's chat page"
    - "Carousel works on both mobile (swipe) and desktop (arrows + scroll)"
  artifacts:
    - path: "src/components/FeaturedCarousel.tsx"
      provides: "Featured character carousel component"
      min_lines: 80
    - path: "src/app/page.tsx"
      provides: "Top page with carousel above browse grid"
      contains: "FeaturedCarousel"
    - path: "src/lib/i18n.ts"
      provides: "i18n keys for featured label"
      contains: "browse.featured"
  key_links:
    - from: "src/app/page.tsx"
      to: "src/components/FeaturedCarousel.tsx"
      via: "import and render above search input"
      pattern: "<FeaturedCarousel"
    - from: "src/components/FeaturedCarousel.tsx"
      to: "/user/chat/{id}"
      via: "Link component on card click"
      pattern: "href.*user/chat"
---

<objective>
Add a featured character carousel to the top page, displayed above the browse grid.
Large image cards with CSS scroll-snap, dot indicators, arrow buttons (desktop), and touch swipe (mobile).
Top 5 characters by viewCount, each linking to chat.

Purpose: Give popular characters prominent visibility and create an engaging visual entry point.
Output: FeaturedCarousel component, updated top page, i18n keys.
</objective>

<execution_context>
@/Users/kimurahotaka/.claude/get-shit-done/workflows/execute-plan.md
@/Users/kimurahotaka/.claude/get-shit-done/templates/summary.md
</execution_context>

<context>
@src/app/page.tsx
@src/lib/api.ts
@src/components/CharacterCard.tsx
@src/lib/i18n.ts

<interfaces>
<!-- Key types and contracts the executor needs -->

From src/lib/api.ts:
```typescript
export interface Character {
  id: number;
  name: string;
  imageUrl: string;
  tagline?: string;
  viewCount?: number;
  priceType?: 'free' | 'paid';
  price?: number;
  thumbnailUrl?: string;
  // ... other fields
}
```

From src/lib/i18n.ts:
```typescript
export type Locale = 'ja' | 'en';
// t() function accessed via useI18n() hook
// i18n keys live in translations.ja.browse.* and translations.en.browse.*
```

From src/components/CharacterCard.tsx:
```typescript
// formatCount helper for compact numbers (1.2万 / 12.4K)
function formatCount(count: number, locale: Locale): string
```
</interfaces>
</context>

<tasks>

<task type="auto">
  <name>Task 1: Create FeaturedCarousel component and add i18n keys</name>
  <files>src/components/FeaturedCarousel.tsx, src/lib/i18n.ts</files>
  <action>
1. Add i18n keys to both ja and en sections under `browse`:
   - `browse.featured`: "おすすめ" (ja) / "Featured" (en)
   - `browse.featuredViews`: "再生" (ja) / "views" (en)

2. Create `src/components/FeaturedCarousel.tsx` as a client component:

**Props:**
```typescript
interface FeaturedCarouselProps {
  characters: Character[];  // Already sorted, top 5
  t: (key: string) => string;
  locale: Locale;
}
```

**Carousel container:**
- Outer wrapper: `relative w-full mb-6`
- Scroll container: `flex overflow-x-auto scroll-snap-type-x-mandatory gap-4 pb-4 scrollbar-hide` with `-webkit-overflow-scrolling: touch`
- Use `useRef<HTMLDivElement>` for the scroll container
- CSS: `scroll-snap-type: x mandatory; -webkit-overflow-scrolling: touch;` via inline style (Tailwind doesn't have scroll-snap-type utility in v3)
- Hide scrollbar: use className `scrollbar-hide` (already exists in project) or inline style `scrollbarWidth: 'none', msOverflowStyle: 'none'` plus `[&::-webkit-scrollbar]: { display: none }` — use inline styles to be safe

**Each card (scroll-snap child):**
- `scroll-snap-align: start` via inline style
- Width: `min-w-[85vw] sm:min-w-[60vw] lg:min-w-[45vw]` so next card peeks (mobile: 1 card + peek, desktop: 2 cards + peek)
- `flex-shrink-0 rounded-2xl overflow-hidden relative`
- Aspect ratio: `aspect-[4/3]` for landscape feel
- Wrapped in `<Link href={/user/chat/${character.id}}>` for click-to-chat

**Card content (overlaid on image):**
- Full-bleed `<Image>` with `fill` + `object-cover object-top`
- Bottom gradient overlay: `absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent`
- Top-left "おすすめ" label: `absolute top-3 left-3 bg-gradient-to-r from-teal-400 to-pink-400 text-white text-xs font-bold px-3 py-1 rounded-full` showing `t('browse.featured')`
- Bottom-left text block (over gradient):
  - Character name: `text-white text-lg sm:text-xl font-bold`
  - Tagline: `text-white/80 text-sm line-clamp-1 mt-0.5`
  - View count: `text-white/60 text-xs mt-1` with eye icon SVG + `formatCount(viewCount, locale)` — duplicate the formatCount helper locally (same pattern as CharacterCard) to keep the component self-contained

**Dot indicators:**
- Below scroll container, centered: `flex justify-center gap-2 mt-2`
- Track active index via `useState<number>(0)` updated on scroll event
- Active dot: `w-2.5 h-2.5 rounded-full bg-teal-500`
- Inactive dot: `w-2 h-2 rounded-full bg-gray-300`
- Clicking a dot scrolls to that card via `scrollTo({ left: index * cardWidth, behavior: 'smooth' })`
- Calculate active index on scroll: `Math.round(scrollLeft / (scrollWidth / characters.length))`

**Arrow buttons (desktop only):**
- Show only on `hidden md:flex` — two absolute-positioned circular buttons
- Left arrow: `absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white shadow-lg rounded-full w-10 h-10 flex items-center justify-center`
- Right arrow: same, positioned `right-2`
- SVG chevron icons (left/right)
- onClick: scroll by one card width using `scrollBy({ left: +/-cardWidth, behavior: 'smooth' })`
- Hide left arrow when at start (activeIndex === 0), hide right arrow when at end (activeIndex === characters.length - 1)

**Scroll tracking:**
- Add `onScroll` handler to scroll container
- Use `requestAnimationFrame` or debounce to avoid excessive re-renders
- Calculate card width from first child's `offsetWidth + gap` for accurate scrollTo

**Important:** Do NOT add auto-play. User-initiated scrolling only.
  </action>
  <verify>
    <automated>cd /Users/kimurahotaka/Documents/sekai-chat-front-mockup && npx tsc --noEmit --pretty 2>&1 | head -30</automated>
  </verify>
  <done>FeaturedCarousel.tsx exists with scroll-snap carousel, dot indicators, arrow buttons, i18n keys added for "おすすめ"/"Featured"</done>
</task>

<task type="auto">
  <name>Task 2: Integrate carousel into top page above browse grid</name>
  <files>src/app/page.tsx</files>
  <action>
1. Import `FeaturedCarousel` at top of page.tsx:
   ```typescript
   import FeaturedCarousel from '@/components/FeaturedCarousel';
   ```

2. Create a `featuredCharacters` memo that takes the loaded `characters` array, sorts by `viewCount` descending, and slices the top 5:
   ```typescript
   const featuredCharacters = useMemo(() => {
     return [...characters]
       .sort((a, b) => (b.viewCount ?? 0) - (a.viewCount ?? 0))
       .slice(0, 5);
   }, [characters]);
   ```

3. Render `<FeaturedCarousel>` inside the JSX, after `<div className="max-w-7xl mx-auto px-4">` opens but BEFORE the result count `{!loading && ...}` block:
   ```tsx
   {!loading && featuredCharacters.length > 0 && (
     <FeaturedCarousel
       characters={featuredCharacters}
       t={t}
       locale={locale}
     />
   )}
   ```

4. The carousel sits inside the `max-w-7xl` container but its cards can visually extend near-edge due to their vw-based widths. This is intentional for the "peek" effect.

5. Do NOT modify any existing filter/sort/grid logic. The carousel is purely additive above existing content.
  </action>
  <verify>
    <automated>cd /Users/kimurahotaka/Documents/sekai-chat-front-mockup && npx tsc --noEmit --pretty 2>&1 | head -20</automated>
  </verify>
  <done>Top page shows featured carousel above search/filter/grid. Carousel displays top 5 characters by viewCount with swipe/arrow navigation, dot indicators, and click-to-chat links.</done>
</task>

</tasks>

<verification>
1. `npx tsc --noEmit` passes with no errors
2. Visit http://localhost:3000 — carousel appears above the search bar
3. Mobile: swipe left/right snaps between cards, dots update
4. Desktop: arrow buttons appear, clicking scrolls one card, dots update
5. Clicking any carousel card navigates to /user/chat/{id}
6. "おすすめ" label visible on each card (switches to "Featured" in English)
7. Existing browse grid and filters remain unchanged below carousel
</verification>

<success_criteria>
- Featured carousel renders top 5 characters by viewCount on the top page
- CSS scroll-snap provides smooth horizontal navigation (no library)
- Dot indicators track and allow navigation to specific positions
- Arrow buttons visible on desktop, hidden on mobile
- Touch swipe works on mobile
- Card click navigates to /user/chat/{id}
- i18n keys work for both ja/en
- No regressions to existing browse grid functionality
</success_criteria>

<output>
After completion, create `.planning/quick/7-featured-character-carousel/7-SUMMARY.md`
</output>
