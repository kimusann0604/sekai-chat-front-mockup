# Phase 14: Search Consolidation - Research

**Researched:** 2026-03-16
**Domain:** URL state management, unified search UI, tag-based filtering
**Confidence:** HIGH

## Summary

Phase 14 transforms the existing read-only search bar in GlobalNav into a fully functional unified search that covers characters, creators, and tags. It also replaces the current genre tab system (GENRE_TABS in `page.tsx`) with tag-based chip filtering, and makes all search/filter state URL-bookmarkable via the `nuqs` library.

The codebase already has a functional in-page search bar with three search modes (name/tag/creator) on the homepage (`src/app/page.tsx` lines 204-252) and genre tabs (lines 296-330). The GlobalNav has a read-only search input placeholder (lines 58-67). The task is to: (1) activate the GlobalNav search bar, (2) add a unified dropdown showing grouped results, (3) wire URL state with nuqs, and (4) replace genre tabs with tag chips.

**Primary recommendation:** Install nuqs v2.x, wrap the app in NuqsAdapter, create a `SearchDropdown` component for the GlobalNav, extract tag chips from existing character data, and remove the GENRE_TABS constant entirely. All search state (`q`, `tags`, `sort`, `price`) goes into URL query params via `useQueryStates`.

<phase_requirements>

## Phase Requirements

| ID | Description | Research Support |
|----|-------------|-----------------|
| SRCH-01 | Search bar prominently placed in GlobalNav at top of every page | GlobalNav already has a read-only placeholder input at line 59-67. Activate it by removing `readOnly`, adding onChange handler, and wiring to nuqs `useQueryState('q')`. Search bar is already in utility bar layout from Phase 13. |
| SRCH-02 | Unified search across characters, creators, and tags from single search bar | Current homepage has separate `searchMode` state for name/tag/creator (line 40). Replace with a unified `SearchDropdown` component that shows grouped results (characters section, creators section, tags section) in a single dropdown. Mock data has 3 creators and ~15 tags to search. |
| SRCH-03 | Search/filter conditions reflected in URL query params, bookmarkable/shareable | Use nuqs `useQueryStates` with `parseAsString` for search query, `parseAsArrayOf(parseAsString)` for tags, `parseAsStringLiteral` for sort/price. Requires NuqsAdapter wrapper in Providers.tsx. |
| SRCH-04 | Genre tabs abolished, tag chips become primary filter mechanism | Remove `GENRE_TABS` constant and all genre-related state/UI from `page.tsx` (lines 14-26, 43-44, 146-154, 296-330). Replace with horizontally scrollable tag chip bar extracted from `allTags` (already computed at line 75). Selected tags sync to URL via nuqs. |

</phase_requirements>

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| nuqs | ^2.8 | URL search params state management | Decided in STATE.md. Type-safe useState-like API for URL query params. Used by Vercel, Sentry, Supabase. 6kB gzipped, zero runtime deps. |
| lucide-react | ^0.577 (existing) | Icons for search UI | Already installed in project (Phase 13). Provides Search, X, Tag, User, Hash icons. |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| framer-motion | ^11.0 (existing) | Dropdown animation | Already installed. Use for search dropdown enter/exit transitions. |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| nuqs | next/navigation searchParams | nuqs was explicitly decided in STATE.md. Manual searchParams requires boilerplate for serialization, history management, and has no type safety. |
| Custom search dropdown | cmdk / headless-ui | Project uses no component libraries. Custom dropdown keeps dependencies minimal and matches existing Tailwind-only approach. |

**Installation:**
```bash
npm install nuqs
```

## Architecture Patterns

### Recommended Project Structure
```
src/
  components/
    GlobalNav.tsx          # Modified: search bar becomes interactive
    SearchDropdown.tsx     # NEW: unified search results dropdown
    TagChipBar.tsx         # NEW: horizontal tag chips (replaces genre tabs)
  hooks/
    useSearchState.ts      # NEW: nuqs-powered search/filter URL state
  app/
    layout.tsx             # Modified: NuqsAdapter wrapping
    page.tsx               # Modified: remove genre tabs, use tag chips + URL state
  components/
    Providers.tsx          # Modified: add NuqsAdapter
```

### Pattern 1: NuqsAdapter Setup
**What:** Wrap the app with NuqsAdapter for Next.js App Router
**When to use:** Required once at the root layout level
**Example:**
```typescript
// src/components/Providers.tsx
import { NuqsAdapter } from 'nuqs/adapters/next/app';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <NuqsAdapter>
      <I18nProvider>
        <AuthProvider>
          <SubscriptionProvider>
            <PurchaseProvider>{children}</PurchaseProvider>
          </SubscriptionProvider>
        </AuthProvider>
      </I18nProvider>
    </NuqsAdapter>
  );
}
```

### Pattern 2: Shared Search State Hook
**What:** Custom hook wrapping nuqs useQueryStates for all search/filter params
**When to use:** Any component that reads or writes search/filter state
**Example:**
```typescript
// src/hooks/useSearchState.ts
import { useQueryStates, parseAsString, parseAsArrayOf, parseAsStringLiteral } from 'nuqs';

const sortOptions = ['popular', 'likes', 'newest'] as const;
const priceOptions = ['all', 'free', 'paid'] as const;

export function useSearchState() {
  return useQueryStates({
    q: parseAsString.withDefault(''),
    tags: parseAsArrayOf(parseAsString, ',').withDefault([]),
    sort: parseAsStringLiteral(sortOptions).withDefault('popular'),
    price: parseAsStringLiteral(priceOptions).withDefault('all'),
  });
}
```
This yields URLs like: `/?q=seira&tags=school,romance&sort=popular&price=free`

### Pattern 3: Unified Search Dropdown
**What:** Grouped results dropdown showing characters, creators, and tags
**When to use:** When user types in GlobalNav search bar
**Example:**
```typescript
// SearchDropdown shows 3 sections:
// [Characters] - matched by name, show thumbnail + name + creator
// [Creators]   - matched by creatorName, show name + character count
// [Tags]       - matched by tag text, show tag chip + character count
//
// Clicking a character -> navigate to /user/chat/[id]
// Clicking a creator  -> filter by creator (future: /c/[slug])
// Clicking a tag      -> add tag to URL tags param
```

### Pattern 4: Tag Chip Bar (Genre Tab Replacement)
**What:** Horizontally scrollable tag chips derived from character data
**When to use:** On the homepage browse section, replacing GENRE_TABS
**Example:**
```typescript
// TagChipBar.tsx
// - Extracts allTags from characters (already done in page.tsx line 75)
// - Renders as horizontal scroll on mobile, wrap on desktop
// - Selected tags highlighted with teal bg
// - Clicking toggles tag in URL via useSearchState().tags
// - "Clear all" button when tags are selected
```

### Anti-Patterns to Avoid
- **Keeping genre tabs alongside tag chips:** SRCH-04 explicitly abolishes genre tabs. Do NOT keep GENRE_TABS as a secondary filter.
- **Separate search bar per page:** The search bar must be in GlobalNav (global), not duplicated per page. The existing in-page search bar on homepage should be REMOVED once GlobalNav search is active.
- **Using React state instead of URL state:** All search/filter conditions MUST be in the URL. Using useState for search query breaks SRCH-03 (bookmarkable).
- **Deep search on every keystroke:** Use `limitUrlUpdates: debounce(300)` to avoid excessive URL updates while typing. The search is client-side against mock data so performance is fine, but URL thrashing is bad UX.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| URL query serialization | Custom URLSearchParams parsing/building | nuqs `useQueryStates` | Handles arrays, type coercion, defaults, history, encoding edge cases |
| Array-in-URL encoding | Custom comma-split logic | `parseAsArrayOf(parseAsString, ',')` | Handles empty arrays, encoding, URL-safe chars |
| Debounced URL updates | Custom setTimeout/useRef debounce | nuqs `limitUrlUpdates: debounce(300)` | Built-in, handles cancellation, works with React lifecycle |

**Key insight:** nuqs was specifically chosen for this project (STATE.md decision). It eliminates all the tricky edge cases of URL state: encoding, back-button behavior, default value cleanup, and type coercion.

## Common Pitfalls

### Pitfall 1: NuqsAdapter Must Wrap the Entire Tree
**What goes wrong:** `useQueryState` throws "invariant expected app router to be mounted" error
**Why it happens:** NuqsAdapter is not wrapping the component tree, or is placed too deep
**How to avoid:** Place NuqsAdapter as the outermost wrapper in Providers.tsx (above I18nProvider)
**Warning signs:** Runtime error mentioning "invariant" or "adapter"

### Pitfall 2: Search Bar Not Available on Mobile (xs breakpoint)
**What goes wrong:** Current GlobalNav search is `hidden sm:flex` -- invisible on phones
**Why it happens:** Phase 13 designed it as a placeholder; mobile users had no search access
**How to avoid:** Either: (a) make the search bar always visible (remove `hidden sm:flex`), or (b) add a mobile search icon in GlobalNav that expands to full-width search overlay
**Warning signs:** SRCH-01 says "prominent" and "every page" -- hidden on mobile violates this

### Pitfall 3: Genre Tab State Leaking After Removal
**What goes wrong:** After removing GENRE_TABS, the `activeGenre` state variable and `genreFilteredCharacters` memo are left orphaned
**Why it happens:** Incomplete cleanup of genre-related code in page.tsx
**How to avoid:** Remove ALL genre-related code: `GENRE_TABS` constant, `activeGenre` state, `genreExpanded` state, `genreFilteredCharacters` memo, genre tab JSX block, genre i18n keys (optional -- safe to leave)
**Warning signs:** TypeScript unused variable warnings, dead code

### Pitfall 4: Search Dropdown Z-Index Conflicts
**What goes wrong:** Search dropdown appears behind sidebar or other fixed elements
**Why it happens:** GlobalNav is z-50, LeftSidebar desktop is z-30, mobile backdrop z-40 + panel z-50
**How to avoid:** Search dropdown should be z-50 or higher, positioned absolutely within GlobalNav. On mobile, dropdown should overlay content area, not fight with sidebar.
**Warning signs:** Dropdown visually clipped or hidden behind other elements

### Pitfall 5: Double Search Bar on Homepage
**What goes wrong:** Both GlobalNav search bar AND the in-page search bar (page.tsx lines 204-252) are visible
**Why it happens:** Forgetting to remove the existing in-page search bar after activating GlobalNav search
**How to avoid:** Remove the entire "Prominent Search Bar" section and search mode tabs from page.tsx
**Warning signs:** Two search inputs visible on the homepage

### Pitfall 6: Tags Not Syncing Between GlobalNav and Homepage
**What goes wrong:** Clicking a tag in SearchDropdown or TagChipBar doesn't reflect in both places
**Why it happens:** Using local state instead of the shared nuqs hook
**How to avoid:** Both GlobalNav's SearchDropdown and homepage's TagChipBar must use the same `useSearchState()` hook. Since nuqs syncs via URL, all consumers automatically stay in sync.
**Warning signs:** Tag selected in one place but not highlighted in another

## Code Examples

### Example 1: NuqsAdapter in Providers
```typescript
// src/components/Providers.tsx
'use client';

import { NuqsAdapter } from 'nuqs/adapters/next/app';
import { AuthProvider } from '@/lib/auth';
import { SubscriptionProvider } from '@/lib/subscription';
import { PurchaseProvider } from '@/lib/purchase';
import { I18nProvider } from '@/lib/i18n';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <NuqsAdapter>
      <I18nProvider>
        <AuthProvider>
          <SubscriptionProvider>
            <PurchaseProvider>{children}</PurchaseProvider>
          </SubscriptionProvider>
        </AuthProvider>
      </I18nProvider>
    </NuqsAdapter>
  );
}
```

### Example 2: useSearchState Hook
```typescript
// src/hooks/useSearchState.ts
'use client';

import { useQueryStates, parseAsString, parseAsArrayOf, parseAsStringLiteral } from 'nuqs';
import { debounce } from 'nuqs';

const sortOptions = ['popular', 'likes', 'newest'] as const;
const priceOptions = ['all', 'free', 'paid'] as const;

export function useSearchState() {
  return useQueryStates({
    q: parseAsString.withDefault(''),
    tags: parseAsArrayOf(parseAsString, ',').withDefault([]),
    sort: parseAsStringLiteral(sortOptions).withDefault('popular'),
    price: parseAsStringLiteral(priceOptions).withDefault('all'),
  });
}

// Type exports for consumers
export type SortBy = typeof sortOptions[number];
export type PriceFilter = typeof priceOptions[number];
```

### Example 3: Activated GlobalNav Search Bar
```typescript
// In GlobalNav.tsx -- the search input becomes interactive:
const [{ q }, setSearchState] = useSearchState();
const [localQuery, setLocalQuery] = useState(q);
const [dropdownOpen, setDropdownOpen] = useState(false);

// Debounce URL updates while typing
useEffect(() => {
  const timer = setTimeout(() => {
    setSearchState({ q: localQuery || null });
  }, 300);
  return () => clearTimeout(timer);
}, [localQuery]);

<input
  type="text"
  value={localQuery}
  onChange={(e) => {
    setLocalQuery(e.target.value);
    setDropdownOpen(e.target.value.length > 0);
  }}
  onFocus={() => localQuery && setDropdownOpen(true)}
  placeholder={t('browse.searchPlaceholder')}
  className="w-full rounded-full border border-gray-200 bg-gray-50 py-2 px-4 pl-10 text-sm ..."
/>
{dropdownOpen && <SearchDropdown query={localQuery} onClose={() => setDropdownOpen(false)} />}
```

### Example 4: SearchDropdown Component Structure
```typescript
// src/components/SearchDropdown.tsx
interface SearchDropdownProps {
  query: string;
  onClose: () => void;
}

// Filter mock data client-side:
// 1. Characters: name.includes(query)
// 2. Creators: unique creatorNames.includes(query)
// 3. Tags: allTags.includes(query)
//
// Show grouped results:
// [Characters] max 4 results with thumbnail
// [Creators]   max 3 results with character count
// [Tags]       max 5 results as clickable chips
//
// Empty state: "No results for {query}"
// Close on: click outside, Escape key, selecting a result
```

### Example 5: Tag Chip Bar (Genre Replacement)
```typescript
// src/components/TagChipBar.tsx
interface TagChipBarProps {
  allTags: string[];
  selectedTags: string[];
  onToggleTag: (tag: string) => void;
}

// Renders horizontally scrollable tag chips
// Each chip: rounded-full, bg-gray-100 (inactive) or bg-teal-500 text-white (active)
// Clear button appears when any tags are selected
// On mobile: horizontal scroll with overflow-x-auto
// On desktop: flex-wrap
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Genre tabs (hardcoded categories) | Tag chips (data-driven from characters) | Phase 14 (SRCH-04) | More flexible, scales with new characters/tags |
| In-page search bar (homepage only) | GlobalNav search bar (every page) | Phase 14 (SRCH-01) | Consistent search access from anywhere |
| React useState for filters | nuqs URL state | Phase 14 (SRCH-03) | Bookmarkable, shareable, back-button works |
| Separate search modes (name/tag/creator) | Unified search dropdown | Phase 14 (SRCH-02) | Simpler UX, one input searches everything |

**Deprecated/outdated:**
- `GENRE_TABS` constant in `page.tsx`: Removed entirely, replaced by tag chips
- `searchMode` state ('name' | 'tag' | 'creator'): Replaced by unified search
- `activeGenre` and `genreExpanded` state: Removed with genre tabs
- In-page search bar and search mode toggle buttons: Removed from homepage body

## Open Questions

1. **Mobile search bar visibility strategy**
   - What we know: Current GlobalNav search is `hidden sm:flex` (invisible below 640px)
   - What's unclear: Should we (a) always show the search bar (shrink logo/avatar), or (b) show a search icon that expands to full-width overlay?
   - Recommendation: Option (a) -- always show, since SRCH-01 says "prominent" and the utility bar pattern (YouTube-style) keeps search always visible. Adjust by making logo smaller on xs and removing the spacer div.

2. **Creator search result click behavior**
   - What we know: Creator public pages (`/c/[slug]`) are Phase 17 (not yet built)
   - What's unclear: What happens when user clicks a creator result in the dropdown?
   - Recommendation: For Phase 14, clicking a creator in dropdown sets `?q=creatorName` to filter by that creator. Phase 17 will add `/c/[slug]` navigation later.

3. **Tag chip display limit**
   - What we know: There are ~15 unique tags in mock data
   - What's unclear: Should all tags show at once or use expand/collapse?
   - Recommendation: Show all with horizontal scroll on mobile, flex-wrap on desktop (same as current tag filter behavior). 15 is manageable. If data grows, add expand/collapse.

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | None -- no test framework installed |
| Config file | None |
| Quick run command | N/A |
| Full suite command | N/A |

### Phase Requirements -> Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| SRCH-01 | Search bar visible in GlobalNav on all pages | manual-only | Visual inspection at all routes | N/A |
| SRCH-02 | Typing shows grouped results (chars/creators/tags) | manual-only | Visual inspection of dropdown | N/A |
| SRCH-03 | URL reflects search state, bookmarkable | manual-only | Navigate to `/?q=test&tags=school` and verify state loads | N/A |
| SRCH-04 | Genre tabs removed, tag chips work | manual-only | Visual inspection: no genre tabs, tag chips filter correctly | N/A |

**Justification for manual-only:** This is a frontend mockup project with no test framework installed. All requirements are visual/interactive and best verified by `next dev` inspection. No Wave 0 test gaps to fill.

### Sampling Rate
- **Per task commit:** Visual inspection via `npm run dev`
- **Per wave merge:** Full page walkthrough at `/` route
- **Phase gate:** Verify all 4 SRCH requirements visually

### Wave 0 Gaps
None -- no test infrastructure exists or is expected for this mockup project.

## Sources

### Primary (HIGH confidence)
- [nuqs official docs](https://nuqs.dev) - Adapter setup, parsers, options, useQueryStates API
- [nuqs built-in parsers](https://nuqs.dev/docs/parsers/built-in) - parseAsString, parseAsArrayOf, parseAsStringLiteral
- [nuqs adapters](https://nuqs.dev/docs/adapters) - Next.js App Router NuqsAdapter setup
- [nuqs options](https://nuqs.dev/docs/options) - history, shallow, limitUrlUpdates (debounce/throttle)
- Codebase inspection - GlobalNav.tsx, page.tsx, AppShell.tsx, Providers.tsx, api.ts, i18n.tsx, LeftSidebar.tsx

### Secondary (MEDIUM confidence)
- [nuqs GitHub](https://github.com/47ng/nuqs) - v2.8.x releases, compatibility info
- [InfoQ nuqs article](https://www.infoq.com/news/2025/12/nuqs-react-advanced/) - Real-world usage patterns, version 2.5+ features
- [LogRocket nuqs tutorial](https://blog.logrocket.com/managing-search-parameters-next-js-nuqs/) - Integration patterns

### Tertiary (LOW confidence)
- None -- all findings verified through official sources or codebase inspection

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - nuqs is explicitly decided in STATE.md, well-documented, verified API
- Architecture: HIGH - Patterns derived from existing codebase structure and nuqs official docs
- Pitfalls: HIGH - All identified from actual codebase inspection (z-index values, hidden classes, existing code to remove)

**Research date:** 2026-03-16
**Valid until:** 2026-04-16 (nuqs stable, project conventions established)
