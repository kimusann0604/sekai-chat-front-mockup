# Technology Stack

**Project:** Sekai Chat — Hashimoto v3 Feature Stack Additions
**Researched:** 2026-03-16
**Mode:** Incremental additions to existing Next.js 14 + Tailwind CSS 3 + framer-motion 11 project

---

## Current Stack (Verified Installed)

| Technology | Installed Version | Status |
|------------|-------------------|--------|
| Next.js | 14.2.35 | Keep, do NOT upgrade |
| React | 18.3.1 | Keep |
| TypeScript | ^5.0.0 | Keep |
| Tailwind CSS | 3.4.19 | Keep, do NOT upgrade to v4 |
| framer-motion | 11.18.2 | Keep, sufficient for all new animations |
| Autoprefixer | ^10.4.0 | Keep |

**No icon library installed.** All current icons are inline SVGs (221 occurrences across 24 files).
**No URL state management.** All filter/search state is local `useState` — not reflected in URL.
**No component library.** All components are custom Tailwind-styled.

---

## New Libraries Needed for Hashimoto v3 Features

### 1. nuqs — URL Search State Management

| Technology | Version | Purpose | Confidence |
|------------|---------|---------|-----------|
| nuqs | ^2.8.9 | Type-safe URL query state for unified search bar filters | HIGH |

**Why nuqs for the unified search bar:** Hashimoto v3 requires a YouTube-style search bar with unified search across characters, creators, and tags. These search parameters MUST be URL-preservable so users can share search results and use browser back/forward. The current implementation uses local `useState` for `searchQuery`, `searchMode`, `sortBy`, `priceFilter`, and `selectedTags` — none of this survives page navigation or is shareable.

nuqs provides `useQueryState` which works like `useState` but persists to the URL. It handles encoding/decoding, supports arrays (for `selectedTags`), and has built-in parsers for strings, numbers, and enums (for `searchMode`, `sortBy`, `priceFilter`).

**Why nuqs over native `useSearchParams`:** Next.js's built-in `useSearchParams` is read-only — you must manually construct `URLSearchParams`, call `router.replace()`, and handle serialization yourself. nuqs wraps this into a single `useState`-like API. For 5+ filter parameters, the boilerplate savings are significant. nuqs also handles throttling (prevents excessive URL updates during typing) and provides `parseAsArrayOf` for the `selectedTags` array.

**Compatibility:** nuqs >= 2.0 requires Next.js >= 14.2.0. This project runs 14.2.35 — fully compatible.

**Integration with existing Providers:** Add `NuqsAdapter` in the `Providers.tsx` wrapper:

```tsx
import { NuqsAdapter } from 'nuqs/adapters/next/app';

export default function Providers({ children }) {
  return (
    <I18nProvider>
      <AuthProvider>
        <NuqsAdapter>
          {children}
        </NuqsAdapter>
      </AuthProvider>
    </I18nProvider>
  );
}
```

**Usage pattern for unified search:**

```tsx
import { useQueryState, parseAsString, parseAsArrayOf, parseAsStringLiteral } from 'nuqs';

const [query, setQuery] = useQueryState('q', parseAsString.withDefault(''));
const [mode, setMode] = useQueryState('mode', parseAsStringLiteral(['name', 'tag', 'creator']).withDefault('name'));
const [tags, setTags] = useQueryState('tags', parseAsArrayOf(parseAsString, ',').withDefault([]));
const [sort, setSort] = useQueryState('sort', parseAsStringLiteral(['popular', 'likes', 'newest']).withDefault('popular'));
const [price, setPrice] = useQueryState('price', parseAsStringLiteral(['all', 'free', 'paid']).withDefault('all'));
```

**Installation:**
```bash
npm install nuqs
```

---

### 2. lucide-react — Icon System

| Technology | Version | Purpose | Confidence |
|------------|---------|---------|-----------|
| lucide-react | ^0.577.0 | Consistent icon set for sidebar navigation, search bar, and new UI elements | HIGH |

**Why lucide-react for the left sidebar:** The new left sidebar requires icons for Favorites, History, Ranking, Shop, and Creator Studio navigation items. The current codebase has 221 inline SVG occurrences across 24 files — each hand-written, inconsistent in size/style, and impossible to theme globally. A sidebar navigation component with 6+ icons must use a consistent icon library.

**Why lucide-react specifically:** Tree-shakable (only imported icons ship), 1500+ icons, each icon is a proper React component accepting `size`, `color`, and `strokeWidth` props. It is the default icon set for shadcn/ui (if the project adopts shadcn later, zero migration). 5.2M weekly npm downloads — the most popular React icon library.

**Why NOT heroicons:** Heroicons has fewer icons (300 vs 1500+) and only offers outline/solid variants (no filled variants needed for active sidebar states). Lucide covers more UI patterns relevant to this project (sidebar-specific icons like `PanelLeftClose`, `Star`, `Clock`, `Trophy`, `Search`, `User`, `ChevronDown`).

**Why NOT continuing inline SVGs:** Unmaintainable at scale. The sidebar alone needs 8-10 icons that must respond to active/inactive states. Inline SVGs cannot receive dynamic `className` for state changes without wrapping each in a component — at that point you're re-inventing an icon library.

**Migration strategy:** Do NOT refactor existing inline SVGs. Use lucide-react for all NEW components (Sidebar, SearchBar, ProfilePage, CreatorPage). Existing components keep their inline SVGs — the visual difference is negligible and refactoring 24 files has no mockup value.

**Installation:**
```bash
npm install lucide-react
```

---

## No New Libraries Needed (Use Existing Stack)

### Left Sidebar Navigation — Tailwind CSS + framer-motion

**No new library needed.** The sidebar is a fixed-position panel with CSS transitions for collapse/expand. The existing stack handles this:

- **Layout:** Tailwind CSS `fixed left-0 top-16 h-[calc(100vh-4rem)]` with `w-60` (expanded) / `w-16` (collapsed)
- **Collapse animation:** framer-motion `animate={{ width }}` with `AnimatePresence` for smooth transitions
- **Mobile:** framer-motion slide-in overlay with `motion.div` and backdrop
- **State:** Simple `useState<boolean>` for collapsed state, persisted to `localStorage`

**Implementation pattern:**

```tsx
<motion.aside
  animate={{ width: collapsed ? 64 : 240 }}
  transition={{ duration: 0.2, ease: 'easeInOut' }}
  className="fixed left-0 top-16 h-[calc(100vh-4rem)] bg-white border-r z-30"
>
  {/* Nav items with conditional label visibility */}
</motion.aside>
```

**Layout impact on `layout.tsx`:** The root layout must shift the main content area to accommodate the sidebar. Add `ml-60` (expanded) or `ml-16` (collapsed) to the content wrapper on desktop, with `ml-0` on mobile where sidebar is an overlay.

---

### Chat UI Immersion (Headerless + Skeleton Buttons) — Tailwind CSS

**No new library needed.** "Skeleton design buttons" means ghost/outline buttons with low visual weight — standard Tailwind classes:

```tsx
// Skeleton/ghost button: transparent bg, subtle border, low opacity
<button className="border border-white/20 text-white/60 hover:text-white/90 hover:border-white/40 rounded-full p-2 backdrop-blur-sm transition-all">
  <ArrowLeft size={20} />
</button>
```

**Header removal:** The chat page (`/user/chat/[id]`) should use a separate layout that does NOT render `GlobalNav`. In Next.js 14 App Router, create `src/app/user/chat/layout.tsx` that omits the header. Navigation buttons (back, settings) become floating skeleton buttons within the chat viewport.

---

### Collapsible Character Intro Panel — framer-motion

**No new library needed.** The "character intro initially collapsed" requirement is a standard `AnimatePresence` + `motion.div` pattern:

```tsx
<AnimatePresence>
  {expanded && (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="overflow-hidden"
    >
      {/* Character intro content */}
    </motion.div>
  )}
</AnimatePresence>
```

---

### Auto-Sliding Ad Banner Carousel — Existing Pattern + setInterval

**No new library needed.** The project already has a `FeaturedCarousel` component with infinite scroll, CSS scroll-snap, and arrow navigation. The ad banner carousel is a simpler version of this — auto-advance with `setInterval`:

```tsx
useEffect(() => {
  if (banners.length <= 1) return;
  const timer = setInterval(() => {
    scrollByOne(1);
  }, 5000); // 5-second auto-advance
  return () => clearInterval(timer);
}, [banners.length, scrollByOne]);
```

The existing `FeaturedCarousel` already implements the infinite loop trick (tripled array + scroll reset). Extract the auto-slide logic into the existing component or create a simpler `AdBannerCarousel` variant.

---

### Creator Public Pages — Next.js Dynamic Routes

**No new library needed.** Create `src/app/creator/[creatorId]/page.tsx` using the existing App Router pattern. The page template follows the existing FANZA/Pornhub circle page design reference — character grid with creator profile header. All styling is achievable with existing Tailwind classes.

---

### Profile Page — Existing Stack

**No new library needed.** The comprehensive profile page (basic info, purchase history, favorites) is a tabbed layout using either:
- Custom tab buttons with `useState` (matches current codebase pattern), OR
- framer-motion `layoutId` for animated tab underline

No external tab library is justified for a mockup.

---

## Tailwind Config Changes

### Add sidebar-related utilities

```js
// tailwind.config.js — theme.extend
{
  width: {
    'sidebar': '240px',
    'sidebar-collapsed': '64px',
  },
  spacing: {
    'sidebar': '240px',
    'sidebar-collapsed': '64px',
  },
  transitionProperty: {
    'width': 'width',
    'spacing': 'margin, padding',
  },
}
```

### Add skeleton button opacity utilities

The existing Tailwind config already supports arbitrary opacity values (`text-white/60`, `border-white/20`). No config changes needed for skeleton/ghost button designs.

---

## Alternatives Considered

| Category | Recommended | Alternative | Why Not |
|----------|-------------|-------------|---------|
| URL state | nuqs | Native useSearchParams + router.replace | Too much boilerplate for 5+ filter params; no throttling, no type safety, no array serialization |
| URL state | nuqs | query-string + useState | Manual sync between URL and state; nuqs does this automatically |
| Icons | lucide-react | heroicons | Fewer icons (300 vs 1500+); no sidebar-specific icons like PanelLeftClose; no filled variants |
| Icons | lucide-react | Continue inline SVGs | 221 existing SVGs already unmaintainable; sidebar needs 8-10 consistently-styled icons |
| Icons | lucide-react | react-icons | Bundle includes ALL icon sets by default; lucide-react tree-shakes to only imported icons |
| Sidebar | Tailwind + framer-motion | radix-ui Collapsible | Extra dependency for something CSS handles; framer-motion already installed for animations |
| Carousel | Existing scroll-snap + setInterval | Embla Carousel / Swiper | Overkill for auto-advancing banner; existing FeaturedCarousel pattern proven in codebase |
| Tabs (profile) | Custom + framer-motion | radix-ui Tabs | No accessibility requirement for mockup; custom tabs match existing codebase style |
| Collapsible | framer-motion AnimatePresence | react-collapse / radix Collapsible | framer-motion already installed; AnimatePresence is the idiomatic pattern |

---

## Installation Summary

Add ONLY these two new packages:

```bash
# URL state management for unified search
npm install nuqs

# Icon system for sidebar navigation and new UI
npm install lucide-react
```

**Total new dependencies: 2 packages.**

Everything else (sidebar animation, collapsible panels, carousel auto-slide, skeleton buttons, chat headerless layout, profile tabs, creator pages) is achievable with the existing stack: Tailwind CSS 3.4 + framer-motion 11.18 + Next.js 14.2 App Router.

**Do NOT install:**
- `embla-carousel-react` or `swiper` — existing scroll-snap carousel pattern is sufficient
- `@radix-ui/react-collapsible` — framer-motion AnimatePresence handles this
- `@radix-ui/react-tabs` — custom tabs with useState match codebase conventions
- `shadcn/ui` — considered in original STACK.md but not yet installed; not needed specifically for Hashimoto v3 features. Can be added later if the project continues beyond this milestone
- Any routing library — Next.js App Router dynamic routes handle creator pages natively

---

## Integration Points with Existing Code

### 1. layout.tsx — Major restructure needed

The root layout must accommodate the sidebar. Current structure:

```tsx
// CURRENT
<body className="min-h-screen bg-white pt-16 pb-16 md:pb-0">
  <GlobalNav />
  {children}
  <MobileTabBar />
  <CreateCharacterFAB />
</body>
```

New structure:

```tsx
// NEW — with sidebar
<body className="min-h-screen bg-white">
  <GlobalNav />  {/* Top bar with search, reduced to logo + search + user */}
  <div className="flex pt-16">
    <LeftSidebar />  {/* New: fixed sidebar, hidden on mobile */}
    <main className="flex-1 ml-0 md:ml-60 transition-[margin] duration-200">
      {children}
    </main>
  </div>
  <MobileTabBar />  {/* Keep for mobile; sidebar items move here on mobile */}
  <CreateCharacterFAB />  {/* Conditional: hide when not logged in */}
</body>
```

### 2. GlobalNav.tsx — Simplify to search-centric header

Current GlobalNav has 4 navigation links (Home, Shop, Creator Studio, MyPage). With the left sidebar taking over navigation, GlobalNav becomes: Logo | Search Bar | User Avatar. The nav links move into the sidebar.

### 3. page.tsx (Home) — Refactor to use nuqs

Replace all local `useState` for search/filter with `useQueryState` from nuqs. The `GENRE_TABS` array gets removed (genre tabs are being deprecated in favor of tags). The `recentChats` section moves into the sidebar.

### 4. Chat page — New layout without header

Create `src/app/user/chat/layout.tsx` that renders children WITHOUT `GlobalNav` or `MobileTabBar`. This provides the "headerless immersive chat" experience.

---

## Configuration Notes

### NuqsAdapter Setup

Add to `src/components/Providers.tsx` — the adapter must wrap all components that use `useQueryState`:

```tsx
import { NuqsAdapter } from 'nuqs/adapters/next/app';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <I18nProvider>
      <AuthProvider>
        <SubscriptionProvider>
          <PurchaseProvider>
            <NuqsAdapter>{children}</NuqsAdapter>
          </PurchaseProvider>
        </SubscriptionProvider>
      </AuthProvider>
    </I18nProvider>
  );
}
```

### Throttle Config for Search Input

nuqs default `throttleMs` is 50ms. For the search bar with server-like filtering feel, increase to 300ms:

```tsx
const [query, setQuery] = useQueryState('q', parseAsString.withDefault('').withOptions({
  throttleMs: 300,
  shallow: true, // Don't trigger server re-render for client-only filtering
}));
```

---

## Sources

- nuqs official docs (adapters): https://nuqs.dev/docs/adapters
- nuqs npm page (v2.8.9): https://www.npmjs.com/package/nuqs
- nuqs GitHub: https://github.com/47ng/nuqs
- lucide-react docs: https://lucide.dev/guide/packages/lucide-react
- lucide-react npm (v0.577.0): https://www.npmjs.com/package/lucide-react
- Next.js useSearchParams docs: https://nextjs.org/docs/app/api-reference/functions/use-search-params
- framer-motion AnimatePresence: https://motion.dev/docs/react-animate-presence
- Sidebar animation performance analysis: https://www.joshuawootonn.com/sidebar-animation-performance
