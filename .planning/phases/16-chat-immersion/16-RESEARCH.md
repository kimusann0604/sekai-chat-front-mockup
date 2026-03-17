# Phase 16: Chat Immersion - Research

**Researched:** 2026-03-17
**Domain:** Chat page UX immersion -- header removal, floating action buttons, collapsible content panels
**Confidence:** HIGH

## Summary

Phase 16 transforms the chat page from a standard web-app layout (opaque header bar + visible system chrome) into a fully immersive experience. The Hashimoto v3 feedback explicitly requests: (1) removing the chat header to maximize viewport for the character experience, (2) relocating all action buttons to floating "skeleton-style" overlays on the chat area itself, (3) collapsing the character introduction section by default behind a button, and (4) moving comments below the chat with a mutual-exclusion toggle against the character intro.

The current chat page (`src/app/user/chat/[id]/page.tsx`, 818 lines) has a sticky opaque header containing back navigation, character name, and social action buttons. The `ChatInterface.tsx` component provides the novel-game visual layout with CharacterAnimation. The `AppShell.tsx` wraps all pages with GlobalNav + LeftSidebar, adding `pt-16` (for GlobalNav) and `pb-16 md:pb-0` (for MobileTabBar). The chat page must override this shell to achieve true full-viewport immersion.

**Primary recommendation:** Hide GlobalNav and MobileTabBar on the chat route via pathname detection, remove the page's own header entirely, and replace all action buttons with translucent floating buttons using `backdrop-blur` + low opacity backgrounds. Implement a bottom panel system with two toggle states (character intro vs comments) using simple React state.

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|-----------------|
| CHAT-01 | Chat page header hidden for immersion | Remove sticky header from page.tsx; hide GlobalNav/MobileTabBar via pathname check in AppShell and MobileTabBar components |
| CHAT-02 | Actions as translucent floating skeleton-style buttons | Replace header buttons with fixed/absolute positioned translucent buttons using backdrop-blur + border styling pattern |
| CHAT-03 | Character intro collapsed by default, expandable via button | Wrap existing character info section in collapsible container controlled by state; add floating toggle button |
| CHAT-04 | Comments below chat, mutually exclusive toggle with character intro | Move comment section from header popover to bottom panel; implement toggle state machine (none/intro/comments) |
</phase_requirements>

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Next.js | ^14.0.0 | App Router framework | Already in project |
| React | ^18.2.0 | UI components | Already in project |
| Tailwind CSS | ^3.4.0 | Utility-first styling | Already in project |
| lucide-react | ^0.577.0 | Icon library | Already in project, used in GlobalNav/Sidebar |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| framer-motion | ^11.0.0 | Animations | Already in project, useful for panel slide transitions |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| framer-motion for panel transitions | CSS transitions only | CSS is simpler and sufficient for slide-up panels; framer-motion adds unnecessary complexity for this use case |
| Custom toggle state | useReducer | useState with a union type is simpler for 3-state toggle |

**Installation:**
```bash
# No new packages needed -- all libraries already installed
```

## Architecture Patterns

### Current Chat Page Structure (to be modified)
```
src/
  app/
    layout.tsx             # RootLayout: Providers > AgeGate > AppShell + MobileTabBar + FAB
    user/
      chat/[id]/
        page.tsx           # 818 lines -- header + ChatInterface + character info + modals
  components/
    AppShell.tsx            # GlobalNav + LeftSidebar + main with pt-16 pb-16
    GlobalNav.tsx           # Fixed top nav bar (z-50)
    MobileTabBar.tsx        # Fixed bottom tab bar (z-40, md:hidden)
    ChatInterface.tsx       # Novel-game layout with CharacterAnimation
    CharacterAnimation.tsx  # Character image with sway/blink/talk animations
```

### Target Architecture After Phase 16
```
src/
  app/
    layout.tsx             # Unchanged
    user/
      chat/[id]/
        page.tsx           # Refactored: no header, floating buttons, collapsible panels
  components/
    AppShell.tsx            # Modified: hide GlobalNav on chat routes
    MobileTabBar.tsx        # Modified: hide on chat routes
    ChatInterface.tsx       # Height calculation updated (no header offset)
    ChatFloatingActions.tsx # NEW: translucent floating action buttons
    ChatBottomPanel.tsx     # NEW: collapsible character intro + comments panel
```

### Pattern 1: Route-Based Shell Hiding
**What:** Detect `/user/chat/` pathname to hide GlobalNav and MobileTabBar on chat pages
**When to use:** When specific routes need full-viewport immersion
**Example:**
```typescript
// In AppShell.tsx
'use client';
import { usePathname } from 'next/navigation';

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isChatPage = pathname.startsWith('/user/chat/');

  return (
    <>
      {!isChatPage && <GlobalNav onHamburgerClick={() => setMobileDrawerOpen(true)} />}
      <div className="flex">
        {!isChatPage && <LeftSidebar ... />}
        <main className={`flex-1 min-h-screen transition-all duration-300 ${
          isChatPage ? '' : `pt-16 pb-16 md:pb-0 ${sidebarCollapsed ? 'md:ml-16' : 'md:ml-64'}`
        }`}>
          {children}
        </main>
      </div>
    </>
  );
}

// In MobileTabBar.tsx
export default function MobileTabBar() {
  const pathname = usePathname();
  if (pathname.startsWith('/user/chat/')) return null;
  // ... existing code
}
```

### Pattern 2: Skeleton-Style Floating Buttons
**What:** Translucent buttons with blur effect overlaid on the chat area, using Tailwind utility classes
**When to use:** For "skeleton-style" UI that doesn't obstruct the immersive experience

Hashimoto's exact words: "スケルトン的なデザインが好ましい" (skeleton-like design is preferable). This means see-through, ghostly buttons -- NOT Material Design skeleton loading states.

**Example:**
```typescript
// Skeleton-style button: translucent background + backdrop blur + thin border
const skeletonButtonClass =
  'bg-white/20 backdrop-blur-md border border-white/30 text-white/80 ' +
  'hover:bg-white/30 hover:text-white transition-all duration-200 ' +
  'rounded-full shadow-sm';

// Sizes
const skeletonButtonSm = `${skeletonButtonClass} p-2`;   // icon-only, 40px touch target
const skeletonButtonMd = `${skeletonButtonClass} p-2.5`; // slightly larger

// Example floating button
<button className={`${skeletonButtonSm} absolute top-4 left-4 z-30`}>
  <ArrowLeft className="w-5 h-5" />
</button>
```

### Pattern 3: Mutually Exclusive Toggle Panel
**What:** Bottom panel that shows either character intro or comments, but never both
**When to use:** When two content areas share the same viewport real estate

**Example:**
```typescript
type BottomPanelMode = 'none' | 'intro' | 'comments';

const [bottomPanel, setBottomPanel] = useState<BottomPanelMode>('none');

const togglePanel = (target: 'intro' | 'comments') => {
  setBottomPanel(prev => prev === target ? 'none' : target);
};

// In JSX -- panel container below chat
{bottomPanel !== 'none' && (
  <div className="bg-white border-t border-gray-200 max-h-[60vh] overflow-y-auto">
    {bottomPanel === 'intro' && <CharacterIntroContent ... />}
    {bottomPanel === 'comments' && <CommentsContent ... />}
  </div>
)}
```

### Anti-Patterns to Avoid
- **Adding a new layout.tsx for chat routes:** This would cause remounting and lose state. Use conditional rendering in AppShell instead.
- **Using CSS `display: none` on GlobalNav:** This leaves the `pt-16` padding. Both the component visibility AND the padding must change together.
- **Absolute positioning floating buttons outside the viewport flow:** Use a positioned container that's relative to the chat area, not the document body.
- **Animating height for panel open/close:** Use `max-height` with transition or conditional rendering. Animating `height` on content of unknown size causes jank.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Icon rendering | Custom SVG inline for every icon | `lucide-react` icons (ArrowLeft, Heart, ThumbsUp, MessageCircle, ShoppingBag, User, Info) | Already in project, consistent sizing, tree-shakeable |
| Blur/transparency effects | Custom CSS filter chains | Tailwind `backdrop-blur-md` + `bg-white/20` utilities | Native Tailwind, well-tested across browsers |
| Panel slide animation | Custom JS animation | CSS `transition-all duration-300` with conditional classes or `max-height` | Simple, performant, no JS overhead |

**Key insight:** This phase is purely a layout/CSS restructuring with state management changes. No new libraries or complex abstractions needed. The existing Tailwind utilities handle all the visual effects.

## Common Pitfalls

### Pitfall 1: AppShell padding not removed on chat pages
**What goes wrong:** GlobalNav is hidden but `pt-16` padding remains, creating a blank 64px gap at the top
**Why it happens:** The padding is on `<main>` in AppShell, not on GlobalNav itself
**How to avoid:** Make the padding conditional on the same `isChatPage` check that hides GlobalNav
**Warning signs:** Blank space at top of chat page, chat area doesn't reach viewport top

### Pitfall 2: MobileTabBar overlapping floating buttons
**What goes wrong:** On mobile, the MobileTabBar (z-40, fixed bottom) overlaps with bottom-positioned floating action buttons
**Why it happens:** MobileTabBar is rendered in RootLayout, outside the chat page component tree
**How to avoid:** Hide MobileTabBar entirely on chat routes (return null) rather than trying z-index layering
**Warning signs:** Buttons at bottom of screen are unclickable on mobile

### Pitfall 3: Safe area insets on mobile
**What goes wrong:** Floating buttons at screen edges get hidden behind notch/home indicator
**Why it happens:** Full-viewport immersion removes the headers that normally account for safe areas
**How to avoid:** Add `env(safe-area-inset-top)` / `env(safe-area-inset-bottom)` padding to floating button containers
**Warning signs:** Buttons partially hidden on iPhones with notch

### Pitfall 4: ChatInterface height calculation break
**What goes wrong:** ChatInterface currently uses `h-[calc(100dvh-16rem)]` which assumes header height. With no header, this is wrong.
**Why it happens:** The height calculation was designed for the header layout
**How to avoid:** Update ChatInterface height to `h-[100dvh]` or `h-dvh` when in immersive mode, or use flex-1 inside a full-height container
**Warning signs:** Chat area has wrong height, doesn't fill viewport, or extends beyond viewport

### Pitfall 5: Scroll position jump when panel opens
**What goes wrong:** Opening the character intro or comments panel pushes content and causes a jarring scroll jump
**Why it happens:** Panel is inserted into document flow, changing total height
**How to avoid:** Use the panel as an overlay or fixed-position element, or render it below the chat viewport and manage scroll position
**Warning signs:** Chat messages jump up when panel opens

### Pitfall 6: z-index conflicts with modals
**What goes wrong:** Floating buttons appear on top of paywall overlay, unlock popup, or auth modal
**Why it happens:** Floating buttons have z-index, modals also have z-index, stacking context conflicts
**How to avoid:** Keep floating buttons at z-30 (same as existing chat log button), modals at z-50+
**Warning signs:** Buttons visible through modal overlays

## Code Examples

### Example 1: Floating Action Button Group Layout
```typescript
// Top-left: Back button
// Top-right: Profile button
// Right side (vertical stack): Favorite, Like, Comment toggle, Info toggle, Shop
// All use skeleton-style translucent design

const floatingActions = (
  <>
    {/* Top-left: Back */}
    <Link
      href="/"
      className="fixed top-4 left-4 z-30 bg-white/20 backdrop-blur-md border border-white/30
                 text-white/80 hover:bg-white/30 rounded-full p-2.5 shadow-sm transition-all"
      style={{ top: 'calc(env(safe-area-inset-top, 0px) + 1rem)' }}
    >
      <ArrowLeft className="w-5 h-5" />
    </Link>

    {/* Right side vertical stack */}
    <div
      className="fixed right-4 z-30 flex flex-col gap-2"
      style={{ top: 'calc(env(safe-area-inset-top, 0px) + 1rem)' }}
    >
      <button onClick={...} className={skeletonButtonSm}>
        <User className="w-5 h-5" />
      </button>
      <button onClick={...} className={skeletonButtonSm}>
        <Heart className="w-5 h-5" fill={isFavorited ? 'currentColor' : 'none'} />
      </button>
      <button onClick={...} className={skeletonButtonSm}>
        <ThumbsUp className="w-5 h-5" fill={isLiked ? 'currentColor' : 'none'} />
      </button>
      <button onClick={...} className={skeletonButtonSm}>
        <MessageCircle className="w-5 h-5" />
      </button>
      <button onClick={...} className={skeletonButtonSm}>
        <Info className="w-5 h-5" />
      </button>
      <Link href="/shop" className={skeletonButtonSm}>
        <ShoppingBag className="w-5 h-5" />
      </Link>
    </div>
  </>
);
```

### Example 2: Bottom Panel Toggle System
```typescript
type BottomPanelMode = 'none' | 'intro' | 'comments';

const [bottomPanel, setBottomPanel] = useState<BottomPanelMode>('none');

// Toggle functions for floating buttons
const handleInfoToggle = () => {
  setBottomPanel(prev => prev === 'intro' ? 'none' : 'intro');
};

const handleCommentToggle = () => {
  setBottomPanel(prev => prev === 'comments' ? 'none' : 'comments');
};

// Bottom panel render (below ChatInterface, above input)
{bottomPanel !== 'none' && (
  <div className="border-t border-gray-200 bg-white max-h-[50vh] overflow-y-auto
                  transition-all duration-300 ease-in-out">
    {/* Panel header with close button */}
    <div className="sticky top-0 bg-white border-b border-gray-100 px-4 py-3 flex justify-between items-center">
      <h3 className="font-semibold text-gray-900 text-sm">
        {bottomPanel === 'intro' ? t('chat.characterInfo.title') : t('user.chat.comment')}
      </h3>
      <button onClick={() => setBottomPanel('none')} className="text-gray-400 hover:text-gray-600">
        <X className="w-5 h-5" />
      </button>
    </div>
    {/* Content */}
    {bottomPanel === 'intro' && <CharacterIntroContent character={character} t={t} />}
    {bottomPanel === 'comments' && <CommentsContent ... />}
  </div>
)}
```

### Example 3: Conditional Shell Hiding in AppShell
```typescript
// AppShell.tsx modification
export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isChatPage = pathname.startsWith('/user/chat/');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  if (isChatPage) {
    return <main className="min-h-screen">{children}</main>;
  }

  return (
    <>
      <GlobalNav onHamburgerClick={() => setMobileDrawerOpen(true)} />
      <div className="flex">
        <LeftSidebar ... />
        <main className={`flex-1 min-h-screen transition-all duration-300 pt-16 pb-16 md:pb-0 ${
          sidebarCollapsed ? 'md:ml-16' : 'md:ml-64'
        }`}>
          {children}
        </main>
      </div>
    </>
  );
}
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Opaque header with buttons | Floating translucent action buttons | Phase 16 (this change) | Full viewport immersion |
| Character info always visible below chat | Collapsed by default, toggle to expand | Phase 16 | Users see more chat, less chrome |
| Comments in header popover | Comments in bottom panel, toggle with intro | Phase 16 | Better mobile UX, more space |

**Deprecated/outdated:**
- The old header-based social buttons layout will be entirely removed
- The `showOverflowMenu` state and mobile overflow menu pattern will be replaced by always-visible floating buttons

## Open Questions

1. **Floating button positioning on the chat area vs globally**
   - What we know: Buttons should overlay the chat area. The CharacterAnimation component fills the main visual area.
   - What's unclear: Should buttons use `position: fixed` (relative to viewport) or `position: absolute` (relative to chat container)? Fixed is simpler but may conflict with modals.
   - Recommendation: Use `fixed` positioning for top buttons (back, profile) and `absolute` within the chat area container for right-side action buttons. This avoids z-index conflicts with modals that also use `fixed`.

2. **Character info content reuse**
   - What we know: The character info section (lines 368-491 of page.tsx) has hero image, personality, backstory, pricing -- a substantial amount of content.
   - What's unclear: Should all character info content be preserved in the collapsible panel, or just a subset?
   - Recommendation: Keep all content but extract it into a `CharacterIntroContent` subcomponent for clean organization. The panel has `max-h-[50vh] overflow-y-auto` so length is not a problem.

3. **Button color scheme on different character backgrounds**
   - What we know: `bg-white/20 text-white/80` works well on dark/gradient backgrounds but may be invisible on light character images.
   - What's unclear: Some character images may have light backgrounds where white translucent buttons become invisible.
   - Recommendation: Use `bg-black/20 text-white backdrop-blur-md` which provides enough contrast on both light and dark backgrounds. Add a subtle `shadow-lg` for extra definition.

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | TypeScript compiler (tsc) + Next.js build |
| Config file | tsconfig.json |
| Quick run command | `npx tsc --noEmit` |
| Full suite command | `npm run build` |

### Phase Requirements -> Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| CHAT-01 | No opaque header on chat page | smoke | `npx tsc --noEmit` (compile check) + manual visual | N/A |
| CHAT-02 | Floating skeleton-style action buttons | smoke | `npx tsc --noEmit` + manual visual | N/A |
| CHAT-03 | Character intro collapsed by default | smoke | `npx tsc --noEmit` + manual visual | N/A |
| CHAT-04 | Comments toggle, mutually exclusive with intro | smoke | `npx tsc --noEmit` + manual visual | N/A |

### Sampling Rate
- **Per task commit:** `npx tsc --noEmit`
- **Per wave merge:** `npm run build`
- **Phase gate:** Full build green + manual visual verification of all 4 requirements

### Wave 0 Gaps
None -- this is a UI-only refactoring phase. TypeScript compilation and Next.js build are sufficient automated checks. Visual verification must be manual (no testing framework in project).

## Sources

### Primary (HIGH confidence)
- Project source code: `src/app/user/chat/[id]/page.tsx` (818 lines, current chat page implementation)
- Project source code: `src/components/ChatInterface.tsx` (221 lines, novel-game chat layout)
- Project source code: `src/components/AppShell.tsx` (31 lines, layout shell with GlobalNav + Sidebar)
- Project source code: `src/components/MobileTabBar.tsx` (85 lines, fixed bottom nav)
- Hashimoto v3 feedback: `.planning/feedback/feadback3-v3-hashimoto.md` (lines 60-84, chat section feedback)

### Secondary (MEDIUM confidence)
- Tailwind CSS backdrop-blur utilities: well-documented, widely used for glassmorphism effects
- `lucide-react` icons: project already uses them, standard icon set

### Tertiary (LOW confidence)
- None -- all findings based on direct source code analysis and explicit feedback documents

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - No new libraries, all existing project dependencies
- Architecture: HIGH - Based on direct analysis of current code structure and clear feedback requirements
- Pitfalls: HIGH - Identified from actual code analysis (AppShell padding, z-index values, height calculations)

**Research date:** 2026-03-17
**Valid until:** 2026-04-17 (stable -- frontend mockup project, no external API dependencies)
