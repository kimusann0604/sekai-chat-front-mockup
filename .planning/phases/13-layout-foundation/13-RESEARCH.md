# Phase 13: Layout Foundation - Research

**Researched:** 2026-03-16
**Domain:** Next.js App Router layout architecture, responsive sidebar navigation, auth-gated UI
**Confidence:** HIGH

## Summary

Phase 13 transforms the entire application shell from a top-nav + bottom-tab layout to a sidebar-first layout pattern (YouTube/FANZA/candy.ai style). The current GlobalNav contains desktop navigation links (Home, Shop, Creator Studio, Profile) that must relocate to a new left sidebar. The GlobalNav becomes a slim utility bar (logo + search placeholder + avatar). On mobile, the sidebar renders as a drawer overlay triggered by a hamburger icon, while the existing MobileTabBar remains unchanged. Additionally, the "Recent Chats" section must be removed from the homepage body and moved into the sidebar, and the CreateCharacterFAB must be hidden for non-logged-in users.

This is a foundational layout change that every subsequent phase (14-18) depends on. The sidebar must be designed as a persistent shell component in `layout.tsx` so all pages inherit it. The existing codebase uses Tailwind CSS exclusively for styling, React Context for state (auth, i18n, subscription, purchase), and inline SVG icons -- no icon library is currently installed. The STATE.md decision to add `lucide-react` for icons should be applied in this phase.

**Primary recommendation:** Create an `AppShell` wrapper component containing `LeftSidebar` + content area, controlled by React state for collapse/expand. Use Tailwind CSS responsive classes (`md:` breakpoint) to toggle between desktop sidebar and mobile drawer. Install `lucide-react` for consistent iconography.

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|-----------------|
| NAV-01 | Desktop left sidebar with collapse to icon rail | AppShell + LeftSidebar component with `isCollapsed` state; Tailwind `w-64` / `w-16` toggle |
| NAV-02 | Mobile hamburger opens sidebar as drawer overlay | Drawer pattern: fixed overlay + backdrop + slide-in animation via Tailwind + state toggle |
| NAV-03 | Sidebar links: Home, Favorites, History, Ranking, Shop, Creator Studio | LeftSidebar nav items array with lucide-react icons and i18n labels |
| NAV-04 | GlobalNav utility bar: logo + search placeholder + avatar only | Refactor existing GlobalNav.tsx -- remove `navLinks` array, add hamburger button for mobile, keep search + avatar |
| NAV-05 | MobileTabBar unchanged, sidebar as drawer overlay coexists | MobileTabBar stays at `z-40`, drawer overlay at `z-50` -- no interference |
| NAV-06 | FAB hidden when not logged in | Add `useAuth()` guard in CreateCharacterFAB -- `if (!isLoggedIn) return null` |
| TOP-01 | Recent Chats removed from homepage, accessible from sidebar | Remove `recentChats` section from `page.tsx`, add "History" sidebar item with recent chat list |
</phase_requirements>

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Next.js | ^14.0.0 | App Router, layout system | Already in project; layout.tsx is the shell |
| React | ^18.2.0 | Component model, state, context | Already in project |
| Tailwind CSS | ^3.4.0 | Responsive styling, transitions | Already in project; entire UI built with it |
| lucide-react | latest | Icon library for nav items | Approved in STATE.md decisions for v1.2 |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| framer-motion | ^11.0.0 | Already installed; sidebar slide animation | Optional -- Tailwind transitions may suffice |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| lucide-react | Continue inline SVGs | lucide-react gives consistent 24x24 icons, tree-shakeable; inline SVGs already used everywhere but are verbose |
| Custom sidebar | shadcn/ui Sidebar | shadcn adds significant dependency; project doesn't use shadcn; overkill for a mockup |
| CSS transitions | framer-motion AnimatePresence | framer-motion already installed but Tailwind `transition-all` + `translate-x` is simpler for a slide drawer |

**Installation:**
```bash
npm install lucide-react
```

## Architecture Patterns

### Recommended Project Structure
```
src/
  components/
    AppShell.tsx          # NEW: wraps sidebar + content area
    LeftSidebar.tsx       # NEW: sidebar nav with collapse/expand
    GlobalNav.tsx         # MODIFIED: utility bar only
    MobileTabBar.tsx      # UNCHANGED
    CreateCharacterFAB.tsx # MODIFIED: auth guard
  app/
    layout.tsx            # MODIFIED: use AppShell wrapper
    page.tsx              # MODIFIED: remove Recent Chats section
```

### Pattern 1: AppShell Layout Wrapper
**What:** A client component that wraps the entire app content, providing sidebar + main content area with responsive behavior.
**When to use:** Always -- this is the top-level layout structure.
**Example:**
```typescript
// AppShell.tsx
'use client';

import { useState } from 'react';
import LeftSidebar from './LeftSidebar';
import GlobalNav from './GlobalNav';

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  return (
    <>
      <GlobalNav
        onHamburgerClick={() => setMobileDrawerOpen(true)}
      />
      <div className="flex pt-16">
        {/* Desktop sidebar */}
        <LeftSidebar
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
          mobileOpen={mobileDrawerOpen}
          onMobileClose={() => setMobileDrawerOpen(false)}
        />
        {/* Main content */}
        <main className={`flex-1 min-h-screen transition-all duration-300 ${
          sidebarCollapsed ? 'md:ml-16' : 'md:ml-64'
        }`}>
          {children}
        </main>
      </div>
    </>
  );
}
```

### Pattern 2: Collapsible Sidebar with Icon Rail
**What:** Sidebar toggles between full-width (w-64, ~256px) with icon+text and collapsed icon-only rail (w-16, ~64px).
**When to use:** Desktop only. Mobile uses drawer pattern instead.
**Example:**
```typescript
// LeftSidebar.tsx (desktop portion)
<aside className={`hidden md:flex fixed top-16 left-0 bottom-0 flex-col bg-white border-r border-gray-200 transition-all duration-300 z-30 ${
  collapsed ? 'w-16' : 'w-64'
}`}>
  {/* Collapse toggle at top */}
  <button onClick={onToggleCollapse} className="p-4 ...">
    {collapsed ? <ChevronRight /> : <ChevronLeft />}
  </button>

  {/* Nav items */}
  <nav className="flex-1 py-2">
    {navItems.map(item => (
      <Link key={item.href} href={item.href} className="flex items-center gap-3 px-4 py-3 ...">
        <item.icon className="w-5 h-5 flex-shrink-0" />
        {!collapsed && <span className="text-sm">{item.label}</span>}
      </Link>
    ))}
  </nav>
</aside>
```

### Pattern 3: Mobile Drawer Overlay
**What:** On mobile, sidebar slides in from the left as an overlay with backdrop, dismissible by tap-outside or close button.
**When to use:** Mobile viewport only (`md:hidden`).
**Example:**
```typescript
// LeftSidebar.tsx (mobile drawer portion)
{/* Mobile drawer overlay */}
{mobileOpen && (
  <>
    <div
      className="md:hidden fixed inset-0 bg-black/50 z-40"
      onClick={onMobileClose}
    />
    <aside className="md:hidden fixed top-0 left-0 bottom-0 w-72 bg-white z-50 shadow-xl transform transition-transform duration-300">
      {/* Close button */}
      <div className="flex items-center justify-between p-4 border-b">
        <span className="text-lg font-bold gradient-text">Sekai Chat</span>
        <button onClick={onMobileClose}>
          <X className="w-5 h-5" />
        </button>
      </div>
      {/* Same nav items as desktop */}
      <nav className="py-2">...</nav>
    </aside>
  </>
)}
```

### Pattern 4: Auth-Gated FAB
**What:** The CreateCharacterFAB checks `isLoggedIn` from auth context and renders nothing when false.
**When to use:** Immediately on FAB render.
**Example:**
```typescript
// CreateCharacterFAB.tsx
export default function CreateCharacterFAB() {
  const { isLoggedIn } = useAuth();
  // ... existing pathname check ...
  if (!isLoggedIn) return null; // NEW: auth gate
  return ( /* existing FAB JSX */ );
}
```

### Anti-Patterns to Avoid
- **Server Component sidebar:** The sidebar needs `useState` for collapse/drawer state and `usePathname` for active link highlighting. It MUST be a client component (`'use client'`).
- **Sidebar inside each page:** The sidebar must be in `layout.tsx` (via AppShell), NOT duplicated in every page component. This ensures it persists across navigation.
- **Using `position: absolute` for sidebar:** Use `position: fixed` with `top: 4rem` (below GlobalNav) so the sidebar stays visible on scroll. The main content uses `margin-left` to avoid overlap.
- **Breaking MobileTabBar z-index:** MobileTabBar is at `z-40`. The mobile drawer MUST use a higher z-index (`z-50`) for the overlay but the backdrop should be dismissible.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Icon system | Inline SVGs for 6+ nav icons | `lucide-react` imports | Consistent sizing, tree-shaking, approved in STATE.md |
| Responsive detection | Manual `window.innerWidth` listeners | Tailwind `md:` responsive classes + `md:hidden` / `hidden md:flex` | CSS-only solution, no JS overhead, no hydration mismatch |
| Drawer animation | Custom keyframe animations | Tailwind `transition-transform duration-300 translate-x-0` | Built into Tailwind, GPU-accelerated |
| Active link detection | Custom route matching logic | `usePathname()` with `startsWith()` checks | Already used in existing GlobalNav; proven pattern |

**Key insight:** This project already has working patterns for responsive show/hide (MobileTabBar), scroll-based header hiding (GlobalNav), and route-based active states. Reuse these patterns for the sidebar rather than inventing new ones.

## Common Pitfalls

### Pitfall 1: Layout Shift on Sidebar Toggle
**What goes wrong:** When sidebar collapses/expands, main content area jumps horizontally causing visual jank.
**Why it happens:** Content width changes abruptly without transition.
**How to avoid:** Apply `transition-all duration-300` to both sidebar AND main content `margin-left`. Use `ease-in-out` for smooth motion.
**Warning signs:** Content "snaps" to new position when clicking collapse toggle.

### Pitfall 2: Mobile Drawer Scroll Lock
**What goes wrong:** When mobile drawer is open, the background page is still scrollable, causing confusing UX.
**Why it happens:** No scroll lock on body when drawer opens.
**How to avoid:** Add `overflow-hidden` to body when drawer is open, remove when closed. Use `useEffect` with cleanup.
**Warning signs:** User can scroll main content while drawer is visible.

### Pitfall 3: Double Navigation on Mobile
**What goes wrong:** Both sidebar drawer and MobileTabBar show the same links, confusing users.
**Why it happens:** Sidebar nav items overlap with MobileTabBar tabs.
**How to avoid:** MobileTabBar keeps its existing 4 tabs (Home, Shop, Creator, Profile). Sidebar drawer adds Favorites, History, Ranking + Recent Chats that are NOT in the tab bar. Some overlap (Home, Shop) is acceptable as they serve different UX patterns (quick-switch vs. discovery).
**Warning signs:** Users see identical links in two places with no differentiation.

### Pitfall 4: GlobalNav pt-16 Misalignment After Refactor
**What goes wrong:** After adding sidebar, the `pt-16` padding on body (for fixed GlobalNav) doesn't account for the sidebar, causing content to start behind it.
**Why it happens:** Current layout uses `body { pt-16 pb-16 }` for GlobalNav + MobileTabBar spacing.
**How to avoid:** The `pt-16` stays on body (GlobalNav height unchanged). The main content gets `md:ml-64` (or `md:ml-16` when collapsed) via AppShell. This is additive, not replacing existing padding.
**Warning signs:** Content overlaps with sidebar on desktop.

### Pitfall 5: Sidebar State Not Persisted
**What goes wrong:** User collapses sidebar, navigates to another page, sidebar resets to expanded.
**Why it happens:** State is component-local and resets on navigation.
**How to avoid:** Since AppShell wraps all pages via layout.tsx, the state persists automatically within the Next.js App Router (layout components persist across page navigations). No localStorage needed.
**Warning signs:** Sidebar state resets on every page change.

### Pitfall 6: Chat Page Sidebar Conflict
**What goes wrong:** Chat page already has its own header and full-viewport layout; adding a sidebar breaks the immersion.
**Why it happens:** Phase 16 will remove the chat header entirely, but for now the chat page has its own header.
**How to avoid:** For Phase 13, keep the sidebar visible on chat pages (consistent with the app shell). Phase 16 will handle chat-specific layout changes. Don't try to solve Phase 16's concerns in Phase 13.
**Warning signs:** Trying to conditionally hide the sidebar on chat pages before Phase 16 is implemented.

## Code Examples

### Sidebar Nav Items Configuration
```typescript
// Verified lucide-react icon names from lucide.dev
import {
  Home,
  Heart,
  Clock,
  Trophy,
  ShoppingBag,
  Palette,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
} from 'lucide-react';

const sidebarNavItems = [
  { key: 'home', href: '/', icon: Home, labelKey: 'nav.home' },
  { key: 'favorites', href: '/mypage#favorites', icon: Heart, labelKey: 'sidebar.favorites' },
  { key: 'history', href: '#', icon: Clock, labelKey: 'sidebar.history' },
  { key: 'ranking', href: '#', icon: Trophy, labelKey: 'sidebar.ranking' },
  { key: 'shop', href: '/shop', icon: ShoppingBag, labelKey: 'nav.shop' },
  { key: 'creator', href: '/creator', icon: Palette, labelKey: 'nav.creatorStudio' },
];
```

### GlobalNav Refactored to Utility Bar
```typescript
// Key changes to GlobalNav.tsx:
// 1. Remove navLinks array and desktop nav loop
// 2. Add hamburger button (mobile only) using Menu icon
// 3. Keep: logo, search bar placeholder, user avatar/login
// 4. Accept onHamburgerClick prop for mobile drawer

export default function GlobalNav({ onHamburgerClick }: { onHamburgerClick: () => void }) {
  // ... existing hooks ...
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-full mx-auto px-4 h-16 flex items-center justify-between">
        {/* Left: hamburger (mobile) + logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={onHamburgerClick}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            <Menu className="w-5 h-5 text-gray-600" />
          </button>
          <Link href="/" className="text-xl font-bold gradient-text shrink-0">
            Sekai Chat
          </Link>
        </div>

        {/* Center: Search bar placeholder */}
        <div className="hidden sm:flex flex-1 max-w-xl mx-4">
          <div className="w-full relative">
            {/* Search placeholder -- Phase 14 will make this functional */}
            <input
              type="text"
              readOnly
              placeholder={t('browse.searchPlaceholder')}
              className="w-full rounded-full border border-gray-200 bg-gray-50 py-2 px-4 pl-10 text-sm cursor-pointer"
            />
          </div>
        </div>

        {/* Right: avatar/login + language switcher */}
        <div className="flex items-center gap-3">
          {/* ... existing auth display ... */}
        </div>
      </div>
    </header>
  );
}
```

### Recent Chats in Sidebar
```typescript
// In LeftSidebar.tsx, below nav items:
// Load recent chats from localStorage (same source as homepage used)
const [recentChats, setRecentChats] = useState<RecentChat[]>([]);

useEffect(() => {
  try {
    const stored = localStorage.getItem('sekai_recent_chats');
    if (stored) {
      setRecentChats(JSON.parse(stored).slice(0, 5));
    }
  } catch { /* ignore */ }
}, []);

// Render in sidebar:
{!collapsed && recentChats.length > 0 && (
  <div className="mt-4 px-4">
    <h3 className="text-xs font-semibold text-gray-400 uppercase mb-2">
      {t('recentChats.title')}
    </h3>
    {recentChats.map(chat => (
      <Link key={chat.characterId} href={`/user/chat/${chat.characterId}`}
        className="flex items-center gap-2 py-2 px-2 rounded-lg hover:bg-gray-100">
        <img src={chat.characterImage} className="w-8 h-8 rounded-full object-cover" />
        <span className="text-sm text-gray-700 truncate">{chat.characterName}</span>
      </Link>
    ))}
  </div>
)}
```

### I18n Keys to Add
```typescript
// Add to translations in i18n.tsx:
sidebar: {
  favorites: 'お気に入り',      // en: 'Favorites'
  history: '履歴',              // en: 'History'
  ranking: 'ランキング',        // en: 'Ranking'
  collapse: '折りたたむ',       // en: 'Collapse'
  expand: '展開する',           // en: 'Expand'
},
```

### Layout.tsx Integration
```typescript
// Updated layout.tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="min-h-screen bg-white">
        <Providers>
          <AgeGate>
            <AppShell>
              {children}
            </AppShell>
            <MobileTabBar />
            <CreateCharacterFAB />
          </AgeGate>
        </Providers>
      </body>
    </html>
  );
}
// Note: pt-16 and pb-16 move into AppShell's content area
// rather than being on body, since sidebar needs different layout
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Top nav with desktop links | Utility bar + left sidebar | This phase | All nav links relocate to sidebar |
| Inline SVG icons | lucide-react components | This phase | Cleaner code, consistent sizing |
| Recent Chats on homepage | Recent Chats in sidebar | This phase | Homepage content simplified |
| FAB always visible | FAB auth-gated | This phase | Prevents confusion for non-logged-in users |

**Deprecated/outdated:**
- GlobalNav desktop nav links (Home, Shop, Creator Studio, Profile): Moving to sidebar
- Homepage Recent Chats section: Moving to sidebar
- FAB shown to all users: Now login-only

## Open Questions

1. **Sidebar width on different desktop breakpoints**
   - What we know: 256px (w-64) expanded, 64px (w-16) collapsed is the industry standard
   - What's unclear: Whether 256px is too wide at 1366px viewport (Phase 18 will QA this)
   - Recommendation: Use w-64/w-16 now; Phase 18 Polish can adjust if needed

2. **Favorites/History link destinations**
   - What we know: Favorites currently lives within MyPage; History is the recent chats list
   - What's unclear: Whether these need dedicated pages (Phase 17 adds Profile page with tabs)
   - Recommendation: Link Favorites to `/mypage#favorites` for now; History shows inline recent chats in sidebar. Phase 17 will create proper destinations.

3. **Sidebar collapse state persistence across sessions**
   - What we know: App Router layout.tsx persists state across navigations within a session
   - What's unclear: Should collapse preference persist across browser sessions (localStorage)?
   - Recommendation: Start with session-only (state in AppShell component). Add localStorage persistence if stakeholders request it.

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | None currently configured |
| Config file | None |
| Quick run command | `npm run build` (type-check + build) |
| Full suite command | `npm run build && npm run lint` |

### Phase Requirements to Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| NAV-01 | Desktop sidebar visible, collapses to icon rail | manual-only | Visual inspection at 1440px | N/A |
| NAV-02 | Mobile hamburger opens drawer | manual-only | Visual inspection at 375px | N/A |
| NAV-03 | Sidebar has 6 nav links | manual-only | Visual inspection | N/A |
| NAV-04 | GlobalNav shows only logo + search + avatar | manual-only | Visual inspection | N/A |
| NAV-05 | MobileTabBar unchanged, drawer coexists | manual-only | Visual inspection at 375px | N/A |
| NAV-06 | FAB hidden when not logged in | manual-only | Toggle mock auth, check FAB visibility | N/A |
| TOP-01 | Recent Chats removed from homepage, in sidebar | manual-only | Check homepage has no Recent Chats section | N/A |

### Sampling Rate
- **Per task commit:** `npm run build` (ensures no TypeScript errors)
- **Per wave merge:** `npm run build && npm run lint`
- **Phase gate:** Full build + visual inspection of all 7 requirements

### Wave 0 Gaps
- No test framework installed (this is a frontend mockup -- visual/manual testing is primary)
- `npm run build` serves as the automated quality gate (catches type errors, missing imports)

## Sources

### Primary (HIGH confidence)
- Project codebase analysis: `layout.tsx`, `GlobalNav.tsx`, `MobileTabBar.tsx`, `CreateCharacterFAB.tsx`, `page.tsx` (homepage), `auth.tsx`, `i18n.tsx`
- `.planning/STATE.md` -- locked decisions on lucide-react, sidebar pattern
- `.planning/REQUIREMENTS.md` -- NAV-01 through NAV-06, TOP-01 requirement definitions
- `.planning/ROADMAP.md` -- Phase 13 scope and success criteria
- Hashimoto v3 feedback file -- original sidebar/layout change requests

### Secondary (MEDIUM confidence)
- [Lucide React documentation](https://lucide.dev/guide/packages/lucide-react) -- icon import patterns, available icons
- [W3Schools responsive sidebar](https://www.w3schools.com/howto/howto_css_sidebar_responsive.asp) -- standard responsive sidebar widths and patterns
- [YouTube sidebar tutorial](https://www.codewithfaraz.com/content/289/creating-a-youtube-sidebar-with-html-css-and-javascript-a-step-by-step-guide) -- YouTube-style sidebar reference

### Tertiary (LOW confidence)
- None

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - all libraries already in project or explicitly approved in STATE.md
- Architecture: HIGH - patterns verified against existing codebase structure; Next.js App Router layout pattern well-understood
- Pitfalls: HIGH - identified from direct analysis of current layout.tsx body padding, z-index layers, and MobileTabBar behavior

**Research date:** 2026-03-16
**Valid until:** 2026-04-16 (stable -- no library changes expected)
