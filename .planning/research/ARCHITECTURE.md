# Architecture Patterns

**Domain:** C2C AI character chat platform -- frontend mockup (Hashimoto v3 features integration)
**Researched:** 2026-03-16
**Confidence:** HIGH (analysis based on full codebase reading of all 30+ source files)

---

## Current Architecture Overview

The existing app follows a straightforward Next.js App Router pattern. All components are client-side rendered.

```
RootLayout (layout.tsx)
  -> Providers (I18n > Auth > Subscription > Purchase)
    -> AgeGate
      -> GlobalNav (fixed top header, h-16)
      -> {children} (page routes)
      -> MobileTabBar (fixed bottom, md:hidden)
      -> CreateCharacterFAB (fixed bottom-right)
```

**Key characteristics:**
- All components are `'use client'` -- no server components in use
- Global padding: `pt-16 pb-16 md:pb-0` on `<body>` to clear fixed nav elements
- Navigation duplication: GlobalNav (desktop) and MobileTabBar (mobile) share the same 4 routes but are defined independently
- Mock data lives in `src/lib/api.ts` as in-memory arrays with fetch fallback
- State management: React Context only (four contexts: I18n, Auth, Subscription, Purchase)
- Routing: Next.js App Router with `/user/*`, `/creator/*`, `/mypage/*`, `/login/*`, `/shop/*`
- The chat page (`/user/chat/[id]`) manages its own header separately from GlobalNav
- Search, genre tabs, recent chats, and featured carousel all live inside `page.tsx` (home page)

### Current Route Map

```
/                           <- Home: carousel + search + genre tabs + character grid
/login                      <- Login form
/shop                       <- Subscription plans + gift items
/mypage                     <- User dashboard (profile, subscription, favorites, settings)
/creator                    <- Creator studio dashboard
/creator/upload             <- New character form
/creator/edit/[id]          <- Edit character form
/creator/preview/[id]       <- Creator preview of chat
/creator/analytics/[id]     <- Per-character analytics
/user/page.tsx              <- (exists but unused -- home page serves this role)
/user/character/[id]        <- Character info/detail page
/user/chat/[id]             <- Chat interaction page
```

---

## Recommended Architecture for v1.2

### Core Problem: Conditional Layout Shells

The biggest architectural change is the left sidebar. The sidebar only appears on browse/discovery pages, NOT on chat, creator studio, or profile pages. Additionally, the chat page must go fully headerless.

This means the app needs **route-aware layout variants** -- different pages render fundamentally different shell structures.

### Approach: AppShell Component with Pathname Detection

Use a single `AppShell` client component that reads `usePathname()` and conditionally renders navigation elements. This avoids the risky alternative of restructuring into Next.js route groups (which would require moving every existing page file).

```
RootLayout (layout.tsx) -- SIMPLIFIED
  -> Providers
    -> AgeGate
      -> AppShell (NEW)
        -> [conditional] GlobalNav (modified: search integrated)
        -> [conditional] LeftSidebar (NEW)
        -> {children} (main content, padding varies by route)
        -> [conditional] MobileTabBar (modified)
        -> [conditional] CreateCharacterFAB (auth-gated)
```

### Route-to-Layout Mapping

| Route Pattern | GlobalNav | LeftSidebar | MobileTabBar | FAB | Body Padding |
|---------------|-----------|-------------|--------------|-----|--------------|
| `/` (home) | YES (with search bar) | YES (desktop) | YES | Auth-gated | `pt-16 md:pl-64` |
| `/ranking` (NEW) | YES (with search bar) | YES (desktop) | YES | Auth-gated | `pt-16 md:pl-64` |
| `/creator-page/*` (NEW) | YES (with search bar) | YES (desktop) | YES | Auth-gated | `pt-16 md:pl-64` |
| `/user/chat/*` | **NO** (headerless) | NO | NO | NO | none |
| `/user/character/*` | Own header | NO | YES | NO | `pb-16` |
| `/creator/*` | Own header | NO | YES | NO | `pb-16` |
| `/mypage/*` or `/profile/*` (NEW) | Own header | NO | YES | NO | `pb-16` |
| `/shop/*` | Own header | NO | YES | NO | `pb-16` |
| `/login/*` | Minimal | NO | NO | NO | none |

---

## Component Boundaries

### Components to CREATE (new)

| Component | File | Responsibility | Communicates With |
|-----------|------|---------------|-------------------|
| **AppShell** | `src/components/AppShell.tsx` | Route-aware layout orchestrator. Reads pathname, decides which nav/sidebar to render. Manages sidebar collapse state. | GlobalNav, LeftSidebar, MobileTabBar, CreateCharacterFAB |
| **LeftSidebar** | `src/components/LeftSidebar.tsx` | Desktop: fixed sidebar (w-64). Mobile: drawer overlay (slide from left). Contains: favorites list, recent chat history, ranking link, ad banner slot. | AppShell (collapse toggle), Auth context (favorites gating), localStorage (recent chats data) |
| **FloatingChatActions** | `src/components/FloatingChatActions.tsx` | Floating ghost/skeleton-styled buttons overlaid on chat area. Contains: back, profile, favorite, like, comment, shop. | ChatPage parent, Auth context (action gating) |
| **CharacterInfoPanel** | `src/components/CharacterInfoPanel.tsx` | Collapsible character info below chat. Extracted from current inline chat page code. Starts collapsed. | ChatPage (toggle state), receives Character prop |
| **CommentPanel** | `src/components/CommentPanel.tsx` | Comment section below chat. Mutually exclusive with CharacterInfoPanel via tab toggle. | ChatPage (toggle state), Auth context (post gating) |
| **AdBanner** | `src/components/AdBanner.tsx` | Auto-sliding promotional banner carousel with dot indicators. Replaces FeaturedCarousel on homepage. | None (self-contained) |
| **TagFilter** | `src/components/TagFilter.tsx` | Tag-based character filtering (replaces genre tab system). | HomePage (filter state via URL params) |

### Components to MODIFY (existing)

| Component | Changes | Scope |
|-----------|---------|-------|
| **layout.tsx** | Remove GlobalNav, MobileTabBar, CreateCharacterFAB from direct rendering. Wrap children in AppShell instead. Remove `pt-16 pb-16` from body (AppShell handles spacing). | Small (5-10 lines changed) |
| **GlobalNav.tsx** | Integrate search bar into header (move from page.tsx). Add hamburger menu button for mobile sidebar toggle. Slim down -- remove desktop nav links (those move to sidebar). Keep logo, search, auth status. | Medium |
| **page.tsx (HomePage)** | Remove inline search bar (moved to GlobalNav). Remove recent chats section (moved to LeftSidebar). Replace genre tabs with TagFilter component. Replace FeaturedCarousel with AdBanner. Read search query from URL params via `useSearchParams()`. | Large |
| **ChatPage** (`user/chat/[id]/page.tsx`) | Remove sticky header entirely. Extract character info section to CharacterInfoPanel. Extract comment section to CommentPanel. Add FloatingChatActions overlay. Add tab toggle (info/comments) below chat viewport. | Large |
| **CharacterCard.tsx** | Remove tagline/free text display from user mode cards. Keep: thumbnail, name, creator name, tags, social stats. | Small |
| **CreateCharacterFAB.tsx** | Add `useAuth()` check: return null when not logged in. | Small (2 lines) |

### New Routes to CREATE

| Route | File | Purpose |
|-------|------|---------|
| `/ranking` | `src/app/ranking/page.tsx` | Dedicated ranking page (characters sorted by views/likes). Receives content previously shown in FeaturedCarousel. |
| `/creator-page/[name]` | `src/app/creator-page/[name]/page.tsx` | Public creator page (FANZA circle page style). Creator info, character list, follow/favorite button. |
| `/profile` | `src/app/profile/page.tsx` | Comprehensive user profile with sections: basic info, login info, credit card, creator settings, service usage, chat history, comment history, purchase history. May eventually replace `/mypage`. |

---

## Data Flow

### 1. Search Flow (URL State Sync)

Hashimoto explicitly requested: "search results saveable as URL for search condition bookmarking." This drives the decision to use URL search params.

```
User types in UnifiedSearch (inside GlobalNav)
  -> Updates local input state (for debounce)
  -> On submit/mode change:
     router.push(`/?q=${encodeURIComponent(value)}&mode=${searchMode}`)
  -> HomePage reads useSearchParams()
     const query = searchParams.get('q') || '';
     const mode = searchParams.get('mode') || 'name';
  -> Filters character list based on query + mode
  -> URL is bookmarkable and shareable
```

**Why URL params and not React state:** URL state survives page refreshes, enables browser back/forward, and meets the bookmarkability requirement. `useSearchParams` is the Next.js-native approach.

### 2. Sidebar State Flow

```
AppShell owns:
  - sidebarCollapsed: boolean (persisted to localStorage)
  - sidebarOpen: boolean (mobile drawer state, not persisted)

Desktop:
  LeftSidebar receives: collapsed (boolean), onToggle
  Main content adjusts padding: md:ml-64 (expanded) vs md:ml-16 (collapsed)

Mobile:
  LeftSidebar renders as overlay drawer
  Triggered by hamburger button in GlobalNav
  Closed by backdrop click or explicit close button
```

### 3. Chat Page Immersive Flow

```
ChatPage (uses AppShell headerless mode)
  |
  +-> ChatInterface (character visual + input -- existing, minimal changes)
  |     |
  |     +-> CharacterAnimation (existing, no changes)
  |     +-> Input area (existing, no changes)
  |
  +-> FloatingChatActions (absolute positioned, z-30, on top of chat area)
  |     |
  |     +-> Back button (top-left, ghost/skeleton style)
  |     +-> Action cluster (top-right: profile, favorite, like, comment toggle, shop)
  |     All buttons: semi-transparent bg, backdrop-blur, subtle border
  |
  +-> Below chat viewport (scrollable):
        |
        +-> Tab toggle bar: [Character Info] [Comments]
        +-> activePanel state: 'none' | 'info' | 'comments'
        +-> CharacterInfoPanel (collapsed by default, opens on tab click)
        +-> CommentPanel (collapsed by default, opens on tab click)
        Only one panel open at a time. Clicking same tab closes it.
```

### 4. Favorites & History Flow

```
Character Favorites:
  Written by: CharacterCard, ChatPage (favorite toggle), CreatorPublicPage
  Stored in: localStorage key 'sekai_favorites' (array of character IDs)
  Read by: LeftSidebar (renders favorite character list)

Creator Favorites (NEW):
  Written by: CreatorPublicPage (follow/favorite button)
  Stored in: localStorage key 'sekai_creator_favorites' (array of creator names)
  Read by: LeftSidebar (renders favorite creators section)

Recent Chats:
  Written by: ChatPage (on chat start, updates timestamp)
  Stored in: localStorage key 'sekai_recent_chats' (existing pattern)
  Read by: LeftSidebar (moved from HomePage)
  REMOVED from: HomePage main content area
```

### 5. Creator Public Page Data Flow

```
Route: /creator-page/[name]

Data loading:
  -> api.getCharacters() -> filter by creatorName matching [name] param
  -> Mock creator profile: { name, verified, description, characterCount, socialLinks }
  -> Can be hardcoded or derived from first matching character's metadata

User actions:
  -> Follow/favorite: localStorage 'sekai_creator_favorites'
  -> View character: navigate to /user/chat/[id] or /user/character/[id]
```

---

## Patterns to Follow

### Pattern 1: Route-Aware Layout Shell (AppShell)

**What:** A single component wraps all page content and conditionally renders navigation elements based on `usePathname()`.

**When:** Always -- this is the foundation for all v1.2 layout changes.

**Why not route groups:** Next.js route groups (`(with-sidebar)/`, `(without-sidebar)/`) would require moving every existing page file into new directories. This is destructive churn in a brownfield project with 10+ pages. The AppShell pattern achieves the same result with zero file moves.

```typescript
// src/components/AppShell.tsx
'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import GlobalNav from './GlobalNav';
import LeftSidebar from './LeftSidebar';
import MobileTabBar from './MobileTabBar';
import CreateCharacterFAB from './CreateCharacterFAB';

const HEADERLESS_PATTERNS = ['/user/chat/'];
const SIDEBAR_PATTERNS = ['/', '/ranking', '/creator-page/'];

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const isHeaderless = HEADERLESS_PATTERNS.some(p => pathname.startsWith(p));
  const hasSidebar = SIDEBAR_PATTERNS.some(p =>
    p === '/' ? pathname === '/' : pathname.startsWith(p)
  );
  const showMobileTabBar = !isHeaderless && pathname !== '/login';

  useEffect(() => {
    const stored = localStorage.getItem('sidebar_collapsed');
    if (stored === 'true') setSidebarCollapsed(true);
  }, []);

  return (
    <>
      {!isHeaderless && <GlobalNav hasSidebar={hasSidebar} />}
      <div className="flex min-h-screen">
        {hasSidebar && (
          <LeftSidebar
            collapsed={sidebarCollapsed}
            onToggle={() => {
              const next = !sidebarCollapsed;
              setSidebarCollapsed(next);
              localStorage.setItem('sidebar_collapsed', String(next));
            }}
          />
        )}
        <main className={`
          flex-1 min-w-0
          ${!isHeaderless ? 'pt-16' : ''}
          ${hasSidebar && !sidebarCollapsed ? 'md:ml-64' : hasSidebar ? 'md:ml-16' : ''}
          ${showMobileTabBar ? 'pb-16 md:pb-0' : ''}
        `}>
          {children}
        </main>
      </div>
      {showMobileTabBar && <MobileTabBar />}
      <CreateCharacterFAB />
    </>
  );
}
```

### Pattern 2: URL-Synced Search State

**What:** Search query and filter mode stored in URL search parameters instead of component state.

**When:** Homepage search, ranking page filters, any searchable listing.

```typescript
// Custom hook for URL-synced search
import { useSearchParams, useRouter, usePathname } from 'next/navigation';

export function useSearchState() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const query = searchParams.get('q') || '';
  const mode = (searchParams.get('mode') as 'name' | 'tag' | 'creator') || 'name';

  const setSearch = (q: string, m?: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (q) params.set('q', q);
    else params.delete('q');
    if (m && m !== 'name') params.set('mode', m);
    else params.delete('mode');
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  };

  return { query, mode, setSearch };
}
```

### Pattern 3: Mutually Exclusive Collapsible Panels

**What:** Two content panels below chat (character info + comments) with a toggle tab bar. Only one can be open. Both start collapsed.

**When:** Chat page below-viewport content.

```typescript
type ActivePanel = 'none' | 'info' | 'comments';
const [activePanel, setActivePanel] = useState<ActivePanel>('none');

const handleTabClick = (panel: 'info' | 'comments') => {
  setActivePanel(prev => prev === panel ? 'none' : panel);
};

// Tab bar rendering:
// [Character Info (active?)] [Comments (active?)]
// Below: render CharacterInfoPanel or CommentPanel based on activePanel
// 'none' -> both hidden
```

### Pattern 4: Skeleton/Ghost Floating Buttons

**What:** Semi-transparent buttons overlaid on the chat area for immersive feel.

**When:** Chat page action buttons (replacing the removed header).

```typescript
const skeletonBtnClass =
  "bg-white/20 backdrop-blur-sm border border-white/30 " +
  "text-white/80 hover:bg-white/40 hover:text-white " +
  "rounded-full p-2.5 transition-all shadow-sm";
```

---

## Anti-Patterns to Avoid

### Anti-Pattern 1: Route Groups for Layout Variants

**What:** Creating `app/(with-sidebar)/layout.tsx` and `app/(no-sidebar)/layout.tsx` directory groups.

**Why bad:** Forces moving every existing page file. Creates massive git diff. Risks breaking all existing navigation links. Makes future page additions confusing ("which group does this go in?").

**Instead:** AppShell component with pathname detection (Pattern 1).

### Anti-Pattern 2: Search State in React Context

**What:** Creating a `SearchContext` provider to share search query across components.

**Why bad:** Search state is page-local, not app-global. A context would re-render the entire tree on every keystroke. Hashimoto wants bookmarkable search URLs, which requires URL state.

**Instead:** `useSearchParams` for URL-synced state. Components read the query from the URL.

### Anti-Pattern 3: Duplicate Desktop/Mobile Sidebar Components

**What:** Building separate `DesktopSidebar` and `MobileSidebarDrawer` components with the same content duplicated.

**Why bad:** Two places to update when sidebar items change. Behavior diverges over time.

**Instead:** One `LeftSidebar` component. Desktop: `fixed left-0 w-64`. Mobile: `fixed inset-0 z-50 translate-x transform` (drawer). Same component, different CSS positioning. Responsive breakpoint toggles between behaviors.

### Anti-Pattern 4: Modifying Body Padding Dynamically in layout.tsx

**What:** Trying to change `<body>` className based on route for sidebar offset.

**Why bad:** `layout.tsx` is rendered as a Server Component. It cannot use `usePathname()` or any client hook. The body padding is static and cannot vary per route.

**Instead:** Remove all padding from `<body>`. Let AppShell's `<main>` wrapper apply route-specific padding via its own className logic (it is a client component and can read pathname).

### Anti-Pattern 5: Adding Global State for Sidebar Data

**What:** Creating a `SidebarContext` for favorites, history, and collapse state.

**Why bad:** Sidebar data comes from localStorage (already the established pattern). Adding context creates unnecessary coupling and re-render chains.

**Instead:** LeftSidebar reads localStorage directly on mount. Favorite toggles dispatch a custom event (`window.dispatchEvent(new Event('favorites-updated'))`) so the sidebar can refresh without context coupling.

---

## Detailed Build Order with Dependencies

### Phase 1: Layout Foundation (MUST be first)

**Build:** AppShell, LeftSidebar, layout.tsx modification, GlobalNav modification

**Files touched:**
- CREATE: `src/components/AppShell.tsx`
- CREATE: `src/components/LeftSidebar.tsx`
- MODIFY: `src/app/layout.tsx` (remove nav components, add AppShell wrapper)
- MODIFY: `src/components/GlobalNav.tsx` (slim down, add hamburger, receive search embed later)
- MODIFY: `src/components/CreateCharacterFAB.tsx` (add auth-gating)

**Why first:** Every other feature depends on the layout shell. The sidebar changes the spatial model of the entire application. Building it last would require retroactive padding/margin adjustments on every previously built component.

**Risk mitigation:** After building AppShell, verify ALL existing pages still render correctly: `/`, `/user/chat/1`, `/creator`, `/mypage`, `/shop`, `/login`, `/user/character/1`. The key verification is that pages with "own header" (chat, creator, mypage) are not affected by the sidebar.

**Estimated scope:** ~4 components, ~300 lines new code, ~50 lines modified.

### Phase 2: Search Consolidation

**Build:** Search bar migration to GlobalNav, URL param sync, TagFilter component

**Files touched:**
- MODIFY: `src/components/GlobalNav.tsx` (embed search bar)
- MODIFY: `src/app/page.tsx` (remove inline search, read from URL params, replace genre tabs with TagFilter)
- CREATE: `src/components/TagFilter.tsx` (replaces GENRE_TABS)
- CREATE: `src/lib/useSearchState.ts` (custom hook for URL search params)

**Why second:** Search bar placement is Hashimoto's #1 priority ("search bar at the top"). Once AppShell exists, search can slot into GlobalNav. HomePage needs refactoring to stop managing its own search and instead read from URL.

**Dependency:** Requires Phase 1 (GlobalNav must exist in new form).

**Estimated scope:** ~2 new files, ~200 lines new, ~100 lines modified in page.tsx.

### Phase 3: Homepage Simplification

**Build:** CharacterCard simplification, FeaturedCarousel removal, AdBanner addition, recent chats removal from main area, recently-updated sort priority

**Files touched:**
- MODIFY: `src/components/CharacterCard.tsx` (remove tagline display)
- MODIFY: `src/app/page.tsx` (remove recent chats section, remove FeaturedCarousel, add AdBanner)
- CREATE: `src/components/AdBanner.tsx`
- REMOVE from homepage: FeaturedCarousel (component remains, just not used on homepage)

**Why third:** With sidebar and search in place, the homepage content area simplifies. These are visual changes within the content area that don't affect other pages.

**Dependency:** Requires Phase 1 (sidebar absorbs recent chats) and Phase 2 (search moved out of page body).

**Estimated scope:** ~1 new component, ~150 lines new, ~100 lines removed from page.tsx.

### Phase 4: Chat Immersion Redesign

**Build:** FloatingChatActions, ChatPage header removal, CharacterInfoPanel extraction, CommentPanel extraction, tab toggle

**Files touched:**
- CREATE: `src/components/FloatingChatActions.tsx`
- CREATE: `src/components/CharacterInfoPanel.tsx`
- CREATE: `src/components/CommentPanel.tsx`
- MODIFY: `src/app/user/chat/[id]/page.tsx` (major refactor: remove header, add floating actions, extract panels, add tab toggle)

**Why fourth:** Chat page is self-contained (uses its own header, not GlobalNav). Can technically be built in parallel with Phases 2-3, but is listed here because it's the largest single-page refactor and benefits from established patterns.

**Dependency:** Requires Phase 1 (AppShell must know to hide GlobalNav on `/user/chat/*` routes).

**Estimated scope:** ~3 new components, ~400 lines new, ~200 lines restructured in ChatPage.

### Phase 5: New Pages

**Build:** ProfilePage, CreatorPublicPage, RankingPage

**Files touched:**
- CREATE: `src/app/profile/page.tsx` (comprehensive user profile)
- CREATE: `src/app/creator-page/[name]/page.tsx` (public creator page)
- CREATE: `src/app/ranking/page.tsx` (dedicated ranking page)

**Why fifth:** New routes that don't modify existing functionality. Can be built independently and in any order within the phase. Profile page is highest priority (Hashimoto lists 8 profile sections). Creator page enables the "creator favorites" feature. Ranking page is where carousel content migrates.

**Dependency:** Requires Phase 1 (AppShell for sidebar on ranking/creator pages).

**Estimated scope:** ~3 new page files, ~500-800 lines total new code.

### Phase 6: Polish

**Build:** Responsive testing, mobile sidebar drawer animation, edge case handling

**Files touched:** Minor tweaks across all modified components.

**Dependency:** Requires all previous phases.

### Dependency Graph

```
Phase 1: Layout Foundation
    |
    +---> Phase 2: Search Consolidation
    |         |
    |         +---> Phase 3: Homepage Simplification
    |
    +---> Phase 4: Chat Immersion (can parallel with 2-3)
    |
    +---> Phase 5: New Pages (can parallel with 2-4)
    |
    +---> Phase 6: Polish (after all above)
```

**Parallelization opportunity:** After Phase 1, work on Phases 2+3 (homepage track) and Phase 4 (chat track) can proceed in parallel since they touch completely different files.

---

## Existing Design System (Must Preserve)

All new components must use these established tokens:

| Token | Value | Usage |
|-------|-------|-------|
| `.btn-gradient` | teal-to-pink gradient | Primary action buttons |
| `.btn-outline` | teal border outline | Secondary action buttons |
| `.card` | white bg, rounded-xl, shadow | All card containers |
| `.input-field` | standard form input | Text inputs |
| `.gradient-text` | teal-to-pink text | Logo, character names |
| `bg-teal-500` | Primary teal | Active states, highlights |
| `bg-gray-50` | Page background | Content area |
| `bg-white/80 backdrop-blur-md` | Header/overlay style | Sticky headers, nav bars |
| `rounded-full` | Pill shapes | Tags, badges, avatar borders |

---

## i18n Architecture Note

The existing `useI18n()` hook uses React Context (wrapped in `I18nProvider`). Locale persists across pages via context. All new components must:

1. Call `const { t, locale } = useI18n();` at the component level
2. Pass `t` and `locale` as props to child components that need translations
3. Add translation keys to the existing i18n dictionary (not a separate file)

Do NOT introduce `next-intl`, `react-i18next`, or any i18n library. The custom context is sufficient.

---

## Sources

- Full codebase analysis: all files in `src/app/`, `src/components/`, `src/lib/` read on 2026-03-16
- Hashimoto v3 feedback: `.planning/feedback/feadback3-v3-hashimoto.md`
- Next.js App Router `useSearchParams`: standard API (HIGH confidence)
- Next.js layout.tsx Server Component limitation: documented behavior -- layout files cannot use client hooks (HIGH confidence)
- YouTube/FANZA sidebar pattern: referenced by Hashimoto as design inspiration (feature request, not technical source)
