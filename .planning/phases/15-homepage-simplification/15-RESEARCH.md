# Phase 15: Homepage Simplification - Research

**Researched:** 2026-03-16
**Domain:** Carousel replacement, card simplification, sort order changes
**Confidence:** HIGH

## Summary

Phase 15 makes three focused changes to the homepage: (1) replace the existing FeaturedCarousel (which shows top-5 characters by view count as large cards) with an ad banner carousel that auto-slides and has dot indicators, (2) remove the `tagline` field from CharacterCard's user-mode display to make thumbnails the visual focus, and (3) change the default sort order from "popular" to "recently updated" (sorting by `updatedAt`).

The existing FeaturedCarousel at `src/components/FeaturedCarousel.tsx` (255 lines) is a complex infinite-scroll horizontal carousel using tripled cards, scroll-snap, and manual animation. It shows character data (name, tagline, view count, ranking badges). This component will be replaced entirely with a simpler ad banner carousel that displays placeholder ad banners (since no real ads exist for a mockup), auto-advances on a timer, and shows dot indicators. The existing dot indicators and arrow button patterns can be reused or simplified.

The CharacterCard component (`src/components/CharacterCard.tsx`) renders the `tagline` field at line 138-140 in user mode. Hashimoto's feedback explicitly says: "the free-text tagline area is unnecessary on the top page character cards -- the impression is too text-heavy, and appeal to users should be done via thumbnails (which creators can customize)." Removing this is a single conditional block deletion.

The default sort is currently `'popular'` in `useSearchState.ts` (line 5: `sortOptions = ['popular', 'likes', 'newest']`). The sort logic in `page.tsx` handles 'popular', 'likes', and 'newest' but has no 'recent' (updatedAt) option. A new sort value `'recent'` needs to be added, made the default, and the sorting logic in `page.tsx` updated to sort by `updatedAt` descending. The `hasActiveFilters` check also needs adjustment since the new default will be 'recent' instead of 'popular'.

**Primary recommendation:** Create an `AdBannerCarousel` component with 3-4 mock ad banners (using CSS gradient placeholders since no real ad images exist), add an `'recent'` sort option to `useSearchState.ts` and make it the default, remove the tagline rendering from CharacterCard, and update all affected default checks.

<phase_requirements>

## Phase Requirements

| ID | Description | Research Support |
|----|-------------|-----------------|
| TOP-02 | FeaturedCarouselが広告バナーカルーセルに置き換わり、自動スライド+ドットインジケーター付き | FeaturedCarousel.tsx (255 lines) exists at `src/components/FeaturedCarousel.tsx`. It is imported and used in `page.tsx` lines 8, 138-147. Replace with new `AdBannerCarousel` component. Hashimoto's feedback: "ランキング表示部位は広告バナーが表示されていることがほとんど... 今のランキング表示ほど大きくならないようにはしたい... 時間経過で勝手に切り替わっていく". Use setInterval auto-advance with dot indicators. |
| TOP-03 | キャラカードからタグライン（自由テキスト）が削除され、サムネイル中心の表示 | CharacterCard.tsx line 138-140 renders `character.tagline` conditionally in user mode. Remove this block. Hashimoto: "トップページのキャラ選択のところでは自由スペースのテキスト欄はなくてよさそう... サムネイル（クリエイターが加工できる）でやってもらう". Also remove tagline from FeaturedCarousel (which will be replaced entirely anyway). |
| TOP-04 | デフォルトのキャラ表示順が「最近更新順」に変更 | `useSearchState.ts` has `sortOptions = ['popular', 'likes', 'newest']` with default `'popular'`. Add `'recent'` sort option. In `page.tsx` sort logic (lines 83-103), add `updatedAt` descending sort for 'recent'. Change default from 'popular' to 'recent'. Update `hasActiveFilters` (line 119) to check `sort !== 'recent'` instead of `sort !== 'popular'`. Mock data has `updatedAt` field on all characters. |

</phase_requirements>

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Next.js | ^14.0.0 | Framework (existing) | Project foundation |
| React | ^18.2.0 | UI (existing) | Project foundation |
| Tailwind CSS | ^3.4.0 | Styling (existing) | Project styling approach |
| nuqs | ^2.8.9 | URL state (existing) | Already installed, used for search state. Sort default change impacts this. |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| lucide-react | ^0.577.0 | Icons (existing) | If ad banner carousel needs icons (e.g., ChevronLeft/Right). Already available. |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Custom ad carousel | embla-carousel / swiper | Overkill for 3-4 static banners. The existing FeaturedCarousel already shows the project builds custom carousels. A simpler setInterval + CSS approach is appropriate for a mockup. |
| CSS gradient placeholders | Real ad images | This is a frontend mockup. Generating placeholder ad banners with gradients and overlay text is the correct approach -- no real ad assets exist. |

**Installation:**
```bash
# No new packages needed
```

## Architecture Patterns

### Recommended Project Structure
```
src/
  components/
    AdBannerCarousel.tsx     # NEW: replaces FeaturedCarousel.tsx
    CharacterCard.tsx         # MODIFIED: remove tagline from user mode
    FeaturedCarousel.tsx      # DELETED (or kept unused; prefer deletion)
  hooks/
    useSearchState.ts         # MODIFIED: add 'recent' sort, change default
  app/
    page.tsx                  # MODIFIED: swap carousel, add sort logic, update hasActiveFilters
  lib/
    i18n.tsx                  # MODIFIED: add 'recent' sort label, ad banner text
```

### Pattern 1: Ad Banner Carousel with Auto-Slide
**What:** A full-width carousel showing 3-4 ad banners that auto-advances every 4-5 seconds with dot indicators and pause-on-hover.
**When to use:** Replaces FeaturedCarousel on the homepage.
**Key behaviors:**
- Auto-slide with `setInterval` (4-5 second interval)
- Pause on hover / touch
- Dot indicators showing current position (clickable to jump)
- Smaller than current FeaturedCarousel (Hashimoto: "今のランキング表示ほど大きくならないように")
- Desktop: ~200-250px height. Mobile: ~150-180px height.
- Use CSS gradients as placeholder ad banners with text overlay

**Example:**
```typescript
// src/components/AdBannerCarousel.tsx
'use client';

import { useState, useEffect, useCallback } from 'react';

interface AdBanner {
  id: number;
  title: string;
  subtitle: string;
  gradient: string;  // Tailwind gradient classes
  cta: string;
}

const mockBanners: AdBanner[] = [
  { id: 1, title: 'New Characters This Week', subtitle: 'Check out the latest creators', gradient: 'from-purple-600 to-pink-500', cta: 'Browse Now' },
  { id: 2, title: 'Premium Plan Sale', subtitle: '50% off first month', gradient: 'from-teal-500 to-blue-600', cta: 'Learn More' },
  { id: 3, title: 'Creator Program', subtitle: 'Start earning with your characters', gradient: 'from-orange-500 to-red-500', cta: 'Apply Now' },
];

export default function AdBannerCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % mockBanners.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [paused, next]);

  return (
    <div
      className="relative w-full overflow-hidden rounded-xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Banner slides */}
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {mockBanners.map((banner) => (
          <div
            key={banner.id}
            className={`min-w-full h-[150px] sm:h-[200px] bg-gradient-to-r ${banner.gradient} flex items-center justify-center px-8`}
          >
            <div className="text-center text-white">
              <h3 className="text-lg sm:text-xl font-bold">{banner.title}</h3>
              <p className="text-sm opacity-80 mt-1">{banner.subtitle}</p>
              <button className="mt-3 px-4 py-1.5 bg-white/20 rounded-full text-sm font-medium hover:bg-white/30 transition-colors">
                {banner.cta}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Dot indicators */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        {mockBanners.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`rounded-full transition-all ${
              i === current ? 'w-2.5 h-2.5 bg-white' : 'w-2 h-2 bg-white/50 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
```

### Pattern 2: Default Sort Change
**What:** Change the sort default from 'popular' to 'recent' (by updatedAt)
**When to use:** In `useSearchState.ts` and `page.tsx` sort logic

**Example:**
```typescript
// src/hooks/useSearchState.ts -- add 'recent' and change default
export const sortOptions = ['recent', 'popular', 'likes', 'newest'] as const;

export function useSearchState() {
  return useQueryStates({
    q: parseAsString.withDefault(''),
    tags: parseAsArrayOf(parseAsString, ',').withDefault([]),
    sort: parseAsStringLiteral(sortOptions).withDefault('recent'),  // Changed default
    price: parseAsStringLiteral(priceOptions).withDefault('all'),
  });
}

// In page.tsx sort logic, add:
if (sort === 'recent') {
  result.sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );
}

// Update hasActiveFilters:
const hasActiveFilters = q.trim() !== '' || price !== 'all' || tags.length > 0 || sort !== 'recent';
```

### Pattern 3: Tagline Removal from CharacterCard
**What:** Remove the tagline paragraph from CharacterCard user mode
**When to use:** Lines 138-140 of CharacterCard.tsx

**Example:**
```typescript
// BEFORE (line 138-140):
{character.tagline && (
  <p className="text-sm text-gray-600 line-clamp-1 mt-0.5">{character.tagline}</p>
)}

// AFTER: Delete the entire block. The card goes straight from character name to tags row.
```

### Anti-Patterns to Avoid
- **Over-engineering the ad carousel:** This is a mockup. Do not build infinite scroll, lazy loading, or real ad targeting. Simple translateX with setInterval is sufficient.
- **Removing tagline from data model:** Only remove tagline from *display* in CharacterCard user mode. The `tagline` field remains in the `Character` interface and mock data -- it is still used on the character detail/chat pages.
- **Breaking existing sort URLs:** Adding 'recent' as default means old URLs with `?sort=popular` still work. The change is only to what happens when no `sort` param is present.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Complex carousel library | Full swipe-gesture carousel with infinite loop | Simple CSS translateX + setInterval | Mockup only needs 3-4 static banners. The existing FeaturedCarousel's tripled-card infinite-scroll technique is overkill for ad banners. |
| Ad content management | Dynamic ad loading / rotation system | Hard-coded mock banner array | Frontend mockup -- no real ads exist. |

**Key insight:** Phase 15 is primarily a simplification phase. The changes reduce complexity (simpler carousel, less text on cards, clearer sort default). The implementation should reflect this simplicity.

## Common Pitfalls

### Pitfall 1: Forgetting to update hasActiveFilters
**What goes wrong:** After changing default sort to 'recent', the "Clear filters" button logic breaks because it still checks `sort !== 'popular'`.
**Why it happens:** `hasActiveFilters` in `page.tsx` line 119 compares against the old default.
**How to avoid:** Update `hasActiveFilters` to check `sort !== 'recent'` and update `handleClearFilters` to reset sort to null (which falls back to 'recent' default).
**Warning signs:** "Clear filters" button visible when no filters are active, or invisible when sort is changed from default.

### Pitfall 2: Auto-slide timer not cleaned up
**What goes wrong:** setInterval keeps running after component unmount, causing state updates on unmounted component.
**Why it happens:** Missing cleanup in useEffect.
**How to avoid:** Always return `clearInterval` from the useEffect. Also clear on pause.
**Warning signs:** Console warnings about state updates on unmounted components.

### Pitfall 3: Sort dropdown label mismatch
**What goes wrong:** The sort `<select>` in `page.tsx` (lines 220-230) does not include the new 'recent' option, so the dropdown shows no selected value.
**Why it happens:** New sort option added to `useSearchState` but not to the UI dropdown.
**How to avoid:** Add a `<option value="recent">` with i18n label to the sort dropdown. Add i18n strings for both ja and en.
**Warning signs:** Sort dropdown shows blank or first option instead of "Recently Updated."

### Pitfall 4: Mock data updatedAt all set to same timestamp
**What goes wrong:** All characters have `updatedAt: new Date().toISOString()` in `api.ts`, so "recently updated" sort shows same order as insertion order.
**Why it happens:** Mock data uses `new Date()` at module load time -- all characters get identical timestamps.
**How to avoid:** Stagger `updatedAt` values in mock data so that different characters appear in different positions when sorted by update time. Use offsets like `Date.now() - N * 86400000` for different days.
**Warning signs:** Sort by "recent" produces the same order as the array order in `api.ts`.

### Pitfall 5: Removing tagline from creator-mode CharacterCard
**What goes wrong:** Creator mode card already shows `profile` not `tagline`, but if someone removes `tagline` from the Character interface it breaks other pages.
**Why it happens:** Confusion about scope -- only user-mode card display should change.
**How to avoid:** Only modify the user-mode rendering block in CharacterCard. Leave the interface, mock data, and other pages untouched.
**Warning signs:** TypeScript errors on pages that reference `character.tagline`.

## Code Examples

### Removing FeaturedCarousel from homepage
```typescript
// src/app/page.tsx
// BEFORE:
import FeaturedCarousel from '@/components/FeaturedCarousel';
// ...
{!loading && featuredCharacters.length > 0 && (
  <div className="w-full px-4 md:px-6 mb-6">
    <FeaturedCarousel characters={featuredCharacters} t={t} locale={locale} showRanking />
  </div>
)}

// AFTER:
import AdBannerCarousel from '@/components/AdBannerCarousel';
// ...
{!loading && (
  <div className="w-full px-4 md:px-6 mb-6">
    <AdBannerCarousel />
  </div>
)}

// Also remove featuredCharacters useMemo (lines 112-117) -- no longer needed
```

### Adding i18n strings for new sort option
```typescript
// In ja translations, browse section:
sortRecent: '最近更新順',

// In en translations, browse section:
sortRecent: 'Recently Updated',
```

### Staggering mock updatedAt values
```typescript
// In api.ts, for each character, replace `updatedAt: new Date().toISOString()`:
// Character 1: updatedAt 0 days ago (most recent)
updatedAt: new Date(Date.now() - 0 * 86400000).toISOString(),
// Character 2: updatedAt 2 days ago
updatedAt: new Date(Date.now() - 2 * 86400000).toISOString(),
// Character 3: updatedAt 1 day ago
updatedAt: new Date(Date.now() - 1 * 86400000).toISOString(),
// etc. -- vary the offsets to make sort results visually distinct
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| FeaturedCarousel with ranked characters | Ad banner carousel | Phase 15 | Ranking display moves to dedicated ranking page (Phase 17 RANK-01). Homepage gets ads instead. |
| Default sort: popular (viewCount) | Default sort: recently updated (updatedAt) | Phase 15 | Users see fresh content first. Aligns with Hashimoto's feedback about surfacing recently added/updated characters. |
| Character cards show tagline text | Cards show only thumbnail + name + stats | Phase 15 | Cleaner, more visual homepage. Creator appeal through thumbnails, not text. |

**Deprecated/outdated:**
- `FeaturedCarousel.tsx`: Will be deleted, replaced by `AdBannerCarousel.tsx`
- `featuredCharacters` useMemo in `page.tsx`: No longer needed after carousel replacement
- `browse.featured` / `browse.featuredViews` i18n keys: Carousel no longer shows characters, so these become unused

## Open Questions

1. **Ad banner content for i18n**
   - What we know: This is a mockup, so ad content can be anything representative
   - What's unclear: Whether banners should have ja/en translations or just one language
   - Recommendation: Use i18n translations for banner text. Keep it simple: 3 banners with platform-relevant promotional content. The planner can decide specific banner themes.

2. **Browse Characters circular avatar row**
   - What we know: `page.tsx` lines 149-188 render a horizontal scrollable row of circular character avatars ("Browse Characters" / "クリエイターを探す" section)
   - What's unclear: Hashimoto's feedback does not explicitly mention keeping or removing this section. It serves discovery but adds visual density.
   - Recommendation: Keep it -- it is out of scope for Phase 15's requirements (TOP-02, TOP-03, TOP-04) and its removal is not mentioned in any feedback.

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | None detected -- no test framework installed |
| Config file | None |
| Quick run command | N/A |
| Full suite command | N/A |

### Phase Requirements to Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| TOP-02 | Ad banner carousel renders with auto-slide and dots | manual-only | Visual inspection in browser | N/A |
| TOP-03 | Character cards do not show tagline | manual-only | Visual inspection in browser | N/A |
| TOP-04 | Default sort is "recently updated" | manual-only | Load homepage, verify card order matches updatedAt descending | N/A |

### Sampling Rate
- **Per task commit:** `npm run build` (ensures no TypeScript/build errors)
- **Per wave merge:** Visual inspection of homepage in browser at mobile and desktop viewports
- **Phase gate:** All three success criteria verified visually

### Wave 0 Gaps
- No test framework installed -- this is a frontend mockup project that relies on `npm run build` for type-checking and visual browser testing for correctness.
- Manual testing checklist:
  - [ ] Ad banners auto-advance every 4-5 seconds
  - [ ] Dot indicators reflect current banner position
  - [ ] Clicking dots navigates to correct banner
  - [ ] Character cards show no tagline text
  - [ ] Default homepage load shows characters sorted by most recently updated
  - [ ] Sort dropdown includes "Recently Updated" option
  - [ ] Changing sort to other options works correctly
  - [ ] "Clear filters" resets to 'recent' default

## Sources

### Primary (HIGH confidence)
- **Codebase inspection** -- all findings directly from reading source files:
  - `src/components/FeaturedCarousel.tsx` (255 lines, current carousel implementation)
  - `src/components/CharacterCard.tsx` (272 lines, tagline at line 138-140)
  - `src/app/page.tsx` (308 lines, homepage composition)
  - `src/hooks/useSearchState.ts` (18 lines, sort options and defaults)
  - `src/lib/api.ts` (437 lines, Character interface and mock data)
  - `src/lib/i18n.tsx` (~1230 lines, translation strings)
- **Hashimoto feedback** -- `.planning/feedback/feadback3-v3-hashimoto.md`
  - Ad banner: lines 18-23 (広告バナー section)
  - Tagline removal: lines 46-50 (キャラ選択 section)
  - Sort order: lines 41-44 (キャラ選択 section)

### Secondary (MEDIUM confidence)
- **STATE.md accumulated decisions** -- confirms Phase 14 completed, nuqs installed, tag chips replacing genre tabs

### Tertiary (LOW confidence)
- None. All findings are directly from codebase and requirements documents.

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH -- no new packages needed, all existing dependencies
- Architecture: HIGH -- straightforward component replacement and config changes
- Pitfalls: HIGH -- identified from direct code inspection of affected lines

**Research date:** 2026-03-16
**Valid until:** 2026-04-16 (stable -- project dependencies unchanged)
