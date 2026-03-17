# Phase 21: History & Search Enhancement - Research

**Researched:** 2026-03-17
**Domain:** Next.js UI pages (history page, search refinement, saved searches, skeleton button unification)
**Confidence:** HIGH

## Summary

Phase 21 covers four distinct UI implementation areas within the existing Next.js + Tailwind CSS mockup: (1) a YouTube-style history page at `/history` with horizontal scroll card rows grouped by time period, (2) search result refinement filters on the home page, (3) saved search bookmarking via localStorage, and (4) skeleton button design unification on the chat page.

The codebase already has established patterns for every technique needed: `nuqs` for URL query state management (`useSearchState`, `useRankingState`), horizontal scroll with arrow navigation (`TagChipBar` with `useScrollArrows`), `localStorage` persistence (`useSearchHistory`, `sekai_recent_chats`, `sekai_followed_creators`), and skeleton-style floating buttons on the chat page (`bg-black/20 backdrop-blur-md border border-white/30` pattern). The primary task is composing these existing patterns into new pages and features.

**Primary recommendation:** Reuse the `useScrollArrows` hook from `TagChipBar` for horizontal scroll rows, extend `useSearchState` for refinement filters, create a new `useSavedSearches` hook following the `useSearchHistory` localStorage pattern, and extract the skeleton button style into a shared component.

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|-----------------|
| HIST-01 | 履歴ページがYouTube風の横スクロールカード形式で表示される | Horizontal scroll pattern from TagChipBar + useScrollArrows hook; CharacterCard for card rendering; new /history route; mock data from existing characters with time-based grouping |
| HIST-02 | 各セクションに「すべて表示」ボタンがある | Simple toggle state per section, switching from horizontal scroll row to full grid view |
| HIST-03 | 横スクロールに左右ナビゲーション矢印がある | Reuse useScrollArrows from TagChipBar.tsx -- already implements ResizeObserver, scroll detection, and smooth scrolling |
| SRCH-05 | 検索結果画面で追加の絞り込みフィルターを適用できる | useSearchState already has sort + price parsers; need to surface these controls on the home page when search query is active |
| SRCH-06 | 検索条件をURLに保存し、ブックマーク/お気に入り的に再利用できる | New useSavedSearches hook using localStorage (pattern from useSearchHistory); stores named URL bookmarks |
| CHAT-05 | チャット画面のスケルトンボタンデザインが全ボタンで統一されている | Extract shared SkeletonButton component from chat page floating buttons; audit all chat page buttons for consistency |
</phase_requirements>

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Next.js | ^14.0.0 | App Router framework | Already in use, App Router pattern established |
| React | ^18.2.0 | UI framework | Already in use |
| Tailwind CSS | ^3.4.0 | Utility-first CSS | Already in use, all components use Tailwind |
| nuqs | ^2.8.9 | URL query state management | Already used for search & ranking; use for history filters |
| lucide-react | ^0.577.0 | Icon library | Already used throughout (ChevronLeft, ChevronRight, etc.) |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| framer-motion | ^11.0.0 | Animation | Already installed; use for expand/collapse transitions if needed |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Custom scroll arrows | embla-carousel | Overkill for simple horizontal scroll; TagChipBar pattern already works |
| nuqs for saved searches | Plain localStorage | Saved searches are user-private bookmarks, not shareable URLs; localStorage is correct |

**No new packages needed.** All requirements can be met with existing dependencies.

## Architecture Patterns

### Recommended Project Structure
```
src/
  app/
    history/
      page.tsx              # NEW: History page with YouTube-style horizontal scroll
  components/
    SkeletonButton.tsx       # NEW: Extracted skeleton button component
    HistorySection.tsx       # NEW: Horizontal scroll section with "show all" toggle
    HorizontalScrollRow.tsx  # NEW: Reusable horizontal scroll container with arrows
    SearchRefinementBar.tsx  # NEW: Sort/price/tag refinement controls for search results
    SavedSearchesPanel.tsx   # NEW: Saved search bookmarks dropdown/panel
  hooks/
    useScrollArrows.ts       # EXTRACT from TagChipBar.tsx (already exists as local function)
    useSavedSearches.ts      # NEW: localStorage-backed saved search bookmarks
```

### Pattern 1: Horizontal Scroll with Navigation Arrows (reuse from TagChipBar)
**What:** A scrollable container with left/right arrow buttons that appear based on scroll position.
**When to use:** History sections, any horizontal card row.
**Example:**
```typescript
// Source: src/components/TagChipBar.tsx (existing useScrollArrows hook)
function useScrollArrows(containerRef: React.RefObject<HTMLDivElement | null>) {
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  }, [containerRef]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    checkScroll();
    el.addEventListener('scroll', checkScroll, { passive: true });
    const ro = new ResizeObserver(checkScroll);
    ro.observe(el);
    return () => { el.removeEventListener('scroll', checkScroll); ro.disconnect(); };
  }, [checkScroll, containerRef]);

  const scrollBy = useCallback((direction: 'left' | 'right') => {
    containerRef.current?.scrollBy({
      left: direction === 'left' ? -300 : 300,
      behavior: 'smooth',
    });
  }, [containerRef]);

  return { canScrollLeft, canScrollRight, scrollBy };
}
```

### Pattern 2: Skeleton Button Design (extract from chat page)
**What:** Semi-transparent floating buttons with blur backdrop, used on the immersive chat page.
**When to use:** All action buttons in chat page overlay.
**Example:**
```typescript
// Source: src/app/user/chat/[id]/page.tsx (lines 150-224)
// Current inline pattern:
className="bg-black/20 backdrop-blur-md border border-white/30 text-white hover:bg-black/30 transition-all duration-200 rounded-full shadow-lg p-2.5"

// Active state variant (for toggle buttons):
className="bg-white/40 text-teal-400" // when active
className="bg-black/20 text-white"    // when inactive
```

### Pattern 3: localStorage Hook Pattern (from useSearchHistory)
**What:** Custom hook that syncs React state with localStorage.
**When to use:** Saved searches, any user-private persistent data.
**Example:**
```typescript
// Source: src/hooks/useSearchHistory.ts
// Pattern: load on mount in useEffect, save on mutation via callback
useEffect(() => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) setHistory(parsed.slice(0, MAX_HISTORY));
    }
  } catch { /* Ignore parse errors */ }
}, []);
```

### Pattern 4: URL State with nuqs (from useSearchState / useRankingState)
**What:** URL query parameters as reactive state via nuqs.
**When to use:** Any filterable/sortable page where URL should reflect current state.
**Example:**
```typescript
// Source: src/hooks/useSearchState.ts
import { useQueryStates, parseAsString, parseAsArrayOf, parseAsStringLiteral } from 'nuqs';

export function useSearchState() {
  return useQueryStates({
    q: parseAsString.withDefault(''),
    tags: parseAsArrayOf(parseAsString, ',').withDefault([]),
    sort: parseAsStringLiteral(sortOptions).withDefault('recent'),
    price: parseAsStringLiteral(priceOptions).withDefault('all'),
  });
}
```

### Pattern 5: Time-based Grouping for History
**What:** Group chat history items into "Today", "This Week", "Older" sections.
**When to use:** History page.
**Example:**
```typescript
// New pattern, but follows project conventions
function groupByTimePeriod(items: HistoryItem[]) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const weekAgo = new Date(today.getTime() - 7 * 86400000);

  return {
    today: items.filter(i => new Date(i.lastChatAt) >= today),
    thisWeek: items.filter(i => {
      const d = new Date(i.lastChatAt);
      return d >= weekAgo && d < today;
    }),
    older: items.filter(i => new Date(i.lastChatAt) < weekAgo),
  };
}
```

### Anti-Patterns to Avoid
- **Don't create a separate search results page:** The home page already serves as the search results page via URL query params. Refinement filters should appear on the home page when a search query is active.
- **Don't use a carousel library:** The horizontal scroll with arrows is simple enough to implement with the existing `useScrollArrows` hook.
- **Don't duplicate skeleton button styles inline:** Extract to a shared component to satisfy CHAT-05 consistency requirement.
- **Don't store saved searches in URL state:** Saved searches are user-private bookmarks, not part of the current page URL. Use localStorage.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| URL query state | Custom useEffect + router.push | nuqs useQueryStates | Already established pattern, handles serialization/deserialization |
| Scroll position detection | Manual scroll event listener | Extract useScrollArrows from TagChipBar | Already handles ResizeObserver, edge detection, smooth scroll |
| localStorage sync | Inline localStorage calls | Custom hook following useSearchHistory pattern | SSR safety, error handling, consistent pattern |
| Icon rendering | Custom SVGs | lucide-react icons | Already used throughout, consistent sizing |

**Key insight:** Every technique needed in this phase already exists somewhere in the codebase. The work is extraction, composition, and new UI pages -- not inventing new patterns.

## Common Pitfalls

### Pitfall 1: History Page Mock Data Completeness
**What goes wrong:** The history page needs mock data showing past chat sessions, but the existing API doesn't have a "history" endpoint. Creating realistic-looking mock data matters for the mockup.
**Why it happens:** All current character data is "live" -- there's no concept of past sessions.
**How to avoid:** Generate mock history from existing characters with varied timestamps. Use the `isPlayed` field to identify which characters should appear in history. Add `lastChatAt` as a new mock field in the history items.
**Warning signs:** Empty history page, unrealistic timestamps.

### Pitfall 2: Skeleton Button Style Drift
**What goes wrong:** The chat page has 7 floating buttons (back, profile, favorite, like, comment, info, shop) but they use slightly different class combinations -- some are Links, some are buttons, some have active states.
**Why it happens:** Buttons were added incrementally with different requirements.
**How to avoid:** Create a single `SkeletonButton` component with props for: `as` (button/link), `active` (boolean for toggle state), `activeColor` (pink-400, teal-400), `href` (for Link variant). All buttons must use this component.
**Warning signs:** Visual inconsistency between buttons at different viewport sizes.

### Pitfall 3: Search Refinement vs Home Page Filters
**What goes wrong:** The home page already has sort/price controls (lines 216-271 of page.tsx). Adding "search refinement" could duplicate these controls or create confusion.
**Why it happens:** SRCH-05 asks for refinement filters on "search results page" but the project doesn't have a separate search results page -- the home page IS the search results page (via URL query params).
**How to avoid:** Enhance the existing controls. When `q` is non-empty, show additional refinement options (tag filter chips, price range, sort) in a more prominent "search results" mode. Don't create a new route.
**Warning signs:** Two different filter UIs showing at the same time.

### Pitfall 4: Sidebar History Link Still Points to #
**What goes wrong:** The "history" link in LeftSidebar currently points to `href: '#'` (line 43). Must be updated to `/history`.
**Why it happens:** History page didn't exist yet when sidebar was built.
**How to avoid:** Update both `mainNavItems` and `mypageSubItems` in LeftSidebar to point to `/history`.
**Warning signs:** Clicking "History" in sidebar does nothing.

### Pitfall 5: Show All Grid View Loses Scroll Position
**What goes wrong:** Clicking "show all" expands a section from horizontal scroll to full grid, but can cause layout shift that loses the user's place on the page.
**Why it happens:** DOM content height changes dramatically when switching layouts.
**How to avoid:** Use `scroll-margin-top` or `scrollIntoView` to keep the expanded section header visible after expansion. Or use an in-place expand that keeps the section header pinned.
**Warning signs:** Page jumps after clicking "show all".

## Code Examples

### History Page Section Component
```typescript
// New component: src/components/HistorySection.tsx
interface HistorySectionProps {
  title: string;
  items: HistoryItem[];
  t: (key: string) => string;
}

function HistorySection({ title, items, t }: HistorySectionProps) {
  const [expanded, setExpanded] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { canScrollLeft, canScrollRight, scrollBy } = useScrollArrows(scrollRef);

  if (items.length === 0) return null;

  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-3 px-4">
        <h2 className="text-sm font-semibold text-gray-700">{title}</h2>
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-xs text-teal-600 hover:text-teal-700 font-medium"
        >
          {expanded ? t('history.showLess') : t('history.showAll')}
        </button>
      </div>

      {expanded ? (
        /* Grid view */
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 px-4">
          {items.map(item => (
            <HistoryCard key={item.characterId} item={item} />
          ))}
        </div>
      ) : (
        /* Horizontal scroll view */
        <div className="relative">
          {canScrollLeft && (
            <button onClick={() => scrollBy('left')}
              className="hidden md:flex absolute left-1 top-1/2 -translate-y-1/2 z-10 w-9 h-9 items-center justify-center bg-white shadow-md rounded-full">
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
          )}
          <div ref={scrollRef} className="flex gap-3 overflow-x-auto scrollbar-hide px-4 pb-2">
            {items.map(item => (
              <HistoryCard key={item.characterId} item={item} className="flex-shrink-0 w-40" />
            ))}
          </div>
          {canScrollRight && (
            <button onClick={() => scrollBy('right')}
              className="hidden md:flex absolute right-1 top-1/2 -translate-y-1/2 z-10 w-9 h-9 items-center justify-center bg-white shadow-md rounded-full">
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          )}
        </div>
      )}
    </section>
  );
}
```

### Skeleton Button Shared Component
```typescript
// New component: src/components/SkeletonButton.tsx
import Link from 'next/link';

interface SkeletonButtonProps {
  icon: React.ReactNode;
  title?: string;
  active?: boolean;
  activeColor?: string;  // e.g., 'text-pink-400', 'text-teal-400'
  onClick?: () => void;
  href?: string;
}

export default function SkeletonButton({ icon, title, active, activeColor, onClick, href }: SkeletonButtonProps) {
  const baseClasses = "backdrop-blur-md border border-white/30 hover:bg-black/30 transition-all duration-200 rounded-full shadow-lg p-2.5";
  const stateClasses = active
    ? `bg-white/40 ${activeColor || 'text-teal-400'}`
    : "bg-black/20 text-white";
  const className = `${baseClasses} ${stateClasses}`;

  if (href) {
    return (
      <Link href={href} className={className} title={title}>
        {icon}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={className} title={title}>
      {icon}
    </button>
  );
}
```

### Saved Searches Hook
```typescript
// New hook: src/hooks/useSavedSearches.ts
const STORAGE_KEY = 'sekai_saved_searches';
const MAX_SAVED = 20;

interface SavedSearch {
  id: string;        // generated unique ID
  name: string;      // user-given label
  url: string;       // the search URL (e.g., "/?q=xxx&tags=yyy&sort=zzz")
  createdAt: string;
}

export function useSavedSearches() {
  const [searches, setSearches] = useState<SavedSearch[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setSearches(JSON.parse(stored));
    } catch { /* Ignore */ }
  }, []);

  const save = useCallback((name: string, url: string) => {
    setSearches(prev => {
      const entry: SavedSearch = {
        id: Date.now().toString(),
        name,
        url,
        createdAt: new Date().toISOString(),
      };
      const updated = [entry, ...prev].slice(0, MAX_SAVED);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const remove = useCallback((id: string) => {
    setSearches(prev => {
      const updated = prev.filter(s => s.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  return { searches, save, remove };
}
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Genre tab filtering | Tag chip horizontal scroll (TagChipBar) | v1.2 (Phase 13-16) | All filtering is tag-based, no genres |
| Separate search page | Home page IS search results (via URL params) | v1.2 (Phase 14) | No /search route exists or is needed |
| Inline button styles on chat | Should be shared SkeletonButton component | Phase 21 (this phase) | CHAT-05 requires unification |
| History link as # placeholder | Will be /history route | Phase 21 (this phase) | HIST-01 requires actual page |

**Key architectural facts:**
- The project has NO test infrastructure (no jest, vitest, or any test runner configured)
- The project uses `nuqs` NuqsAdapter wrapping all pages (via Providers.tsx)
- Chat pages use immersive mode (no AppShell chrome) -- detected via pathname in AppShell.tsx
- History page will use normal AppShell layout (GlobalNav + LeftSidebar)
- All mock data is in-memory in `src/lib/api.ts`

## Open Questions

1. **History mock data source**
   - What we know: Characters have `isPlayed` boolean and `updatedAt` timestamps. The sidebar loads `sekai_recent_chats` from localStorage.
   - What's unclear: Should history page use localStorage data or generate mock data from the api.ts character list?
   - Recommendation: Generate mock history from existing characters (use `isPlayed` characters + generate varied `lastChatAt` timestamps). This provides consistent data without depending on user interaction. Add a `getChatHistory()` method to the mock api.

2. **Saved searches visible location**
   - What we know: SRCH-06 says saved searches should be accessible from "a visible location."
   - What's unclear: Should this be in the sidebar, in the search dropdown, or both?
   - Recommendation: Add a "Saved Searches" section to the SearchDropdown default view (when search bar is focused with empty query), right below "Recent Searches" and above "Trending Searches". This follows the established pattern and is the most discoverable location.

3. **Search refinement filter placement**
   - What we know: Home page already has sort dropdown + price pills below the tag chip bar.
   - What's unclear: Whether SRCH-05 wants something different from what already exists.
   - Recommendation: The existing sort + price controls mostly satisfy SRCH-05 already. Enhance by: (a) making them more visually prominent when a search query is active, (b) adding a tag filter section specifically for search results, and (c) ensuring original query is preserved when filters change. This may be largely satisfied already with minor UI adjustments.

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | None installed |
| Config file | None |
| Quick run command | `npx next build` (type-check + build) |
| Full suite command | `npx next build` |

### Phase Requirements -> Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| HIST-01 | History page renders with horizontal scroll sections | manual-only | Visual verification: `npx next dev` then navigate to /history | N/A |
| HIST-02 | Show all button toggles grid view | manual-only | Visual verification on /history page | N/A |
| HIST-03 | Left/right arrows appear on desktop hover | manual-only | Visual verification on desktop viewport | N/A |
| SRCH-05 | Refinement filters on search results | manual-only | Visual: search on home page, verify filter controls visible | N/A |
| SRCH-06 | Save search as bookmark, access from visible location | manual-only | Visual: search, save, verify in dropdown | N/A |
| CHAT-05 | All chat buttons use unified skeleton design | manual-only | Visual: open /user/chat/1, verify button consistency | N/A |

### Sampling Rate
- **Per task commit:** `npx next build` (ensures type-check passes)
- **Per wave merge:** `npx next build` + manual visual verification
- **Phase gate:** Build passes + all 6 requirements verified visually

### Wave 0 Gaps
- None -- this is a frontend mockup project with no test infrastructure by design. Validation is visual and build-based. No test framework installation needed.

## Sources

### Primary (HIGH confidence)
- **Codebase inspection** -- All patterns documented above are verified by reading actual source files:
  - `src/components/TagChipBar.tsx` -- useScrollArrows hook pattern
  - `src/hooks/useSearchState.ts` -- nuqs URL state pattern
  - `src/hooks/useSearchHistory.ts` -- localStorage hook pattern
  - `src/app/user/chat/[id]/page.tsx` -- skeleton button inline styles
  - `src/components/LeftSidebar.tsx` -- sidebar nav structure with # placeholders
  - `src/app/page.tsx` -- home page search/filter/sort integration
  - `src/lib/api.ts` -- mock data structure and API methods
  - `src/components/AppShell.tsx` -- layout routing (chat immersive vs shell)
  - `package.json` -- dependency versions confirmed

### Secondary (MEDIUM confidence)
- nuqs v2 API usage confirmed via existing codebase hooks (parseAsString, parseAsArrayOf, parseAsStringLiteral patterns)

### Tertiary (LOW confidence)
- None -- all findings verified from codebase

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH -- all libraries already in use, no new dependencies
- Architecture: HIGH -- all patterns already exist in codebase, just need composition
- Pitfalls: HIGH -- identified from direct code reading of actual components

**Research date:** 2026-03-17
**Valid until:** 2026-04-17 (stable mockup project, no external API changes)
