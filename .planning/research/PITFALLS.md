# Domain Pitfalls: v1.2 Hashimoto v3 Feedback Features

**Domain:** Adding left sidebar, unified search, chat immersion, profile enrichment, and creator page to an existing anime character chat platform
**Project:** Sekai Chat
**Researched:** 2026-03-16
**Confidence:** HIGH (based on direct codebase audit, not training data inference)

---

## Critical Pitfalls

Mistakes that cause significant rework, broken navigation flows, or loss of existing functionality.

---

### Pitfall 1: Triple Navigation Conflict — GlobalNav + Sidebar + MobileTabBar

**What goes wrong:** The layout (`layout.tsx` line 27-29) renders GlobalNav (fixed top, z-50) and MobileTabBar (fixed bottom, z-40) on every page. Adding a left sidebar creates a three-navigation-system UI. On desktop, users see a top bar, a left sidebar, and possibly leftover bottom bar styles. On mobile, the sidebar must either overlay (drawer pattern) or push content, but the MobileTabBar already occupies bottom z-40 fixed space. The result is competing navigation affordances that confuse the information hierarchy.

**Why it happens:** The sidebar is added as a new component alongside the existing navigation without rethinking the navigation architecture as a whole. The developer adds `<LeftSidebar />` to `layout.tsx` between `<GlobalNav />` and `{children}` without removing or restructuring the existing nav components.

**Consequences:**
- Desktop: Top nav and sidebar both show "Home", "Favorites", "History" — duplicated navigation targets
- Mobile: Sidebar hamburger trigger competes with MobileTabBar's 4 tabs for screen edge attention
- z-index warfare: GlobalNav at z-50, sidebar drawer at z-??, MobileTabBar at z-40, CreateCharacterFAB at z-50 — overlap and occlusion bugs
- Content area `pt-16 pb-16` padding (line 21 of layout.tsx body) needs recalculation when sidebar is present

**Warning signs:**
- `layout.tsx` has more than 2 fixed-position navigation components
- The same destination (e.g., Home, Favorites) appears in both sidebar and another nav element
- Mobile viewport shows both a hamburger menu icon and a bottom tab bar simultaneously
- Content padding values are patched with `md:pl-64` without removing the corresponding top nav link

**Prevention:**
1. **Desktop:** Replace GlobalNav link row with a compact top bar (logo + search bar + user avatar only). Move all navigation links (Home, Shop, Creator Studio, MyPage) into the sidebar. The top bar becomes a utility bar, not a navigation bar.
2. **Mobile:** Keep MobileTabBar as the primary navigation. The left sidebar becomes a drawer triggered by a hamburger icon IN the MobileTabBar (replacing one of the 4 tabs, or as an overlay button). Do NOT show both a sidebar toggle and full MobileTabBar links simultaneously.
3. **Shared:** Define a single nav hierarchy document BEFORE implementation. Every destination must appear in exactly one navigation element per viewport size.

**Detection:** Before implementing, lay out a table: "Navigation target | Desktop location | Mobile location". If any target appears in 2+ locations for the same viewport, the architecture is wrong.

**Phase address:** Must be resolved in the FIRST phase of implementation (sidebar introduction). This is a layout architecture decision, not a feature addition.

---

### Pitfall 2: Removing Chat Header Destroys Critical Action Access

**What goes wrong:** The current chat page (`/user/chat/[id]/page.tsx` lines 142-312) has a sticky header containing: back button (line 146-149), character name (line 151), profile modal trigger (lines 157-165), favorite button (lines 168-178), shop link (lines 181-189), like button (lines 192-205), comment button (lines 207-221), and mobile overflow menu (lines 224-272). Hashimoto's feedback says "remove the header for immersion." If this is interpreted literally, ALL of these actions vanish with no replacement.

**Why it happens:** The developer reads "header removal" and removes or hides the `<header>` element. The actions inside it — which are not inherently "header" actions but "page-level" actions — disappear because they were architecturally coupled to the header container.

**Consequences:**
- No back button: user is trapped in chat (especially on mobile where browser back is unreliable)
- No favorite toggle: a core engagement feature becomes inaccessible from the chat screen
- No profile modal trigger: users cannot view character details while chatting
- No like/comment access: social features become invisible
- No shop link: monetization pathway from chat is severed

**Warning signs:**
- Chat page has no visible way to navigate backward
- The favorite heart icon is nowhere on the chat screen
- Profile/character info requires scrolling past the entire chat to reach the bottom section
- Like count and comment section are unreachable

**Prevention:** Hashimoto's actual intent is to make buttons "skeleton-design" (transparent/ghosted) floating over the chat space, similar to how the chat log toggle already works (ChatInterface.tsx lines 114-127). The correct implementation is:
1. Remove the opaque header bar (the `<header>` container with `bg-white/80` backdrop)
2. Place each action button as a floating overlay on the chat canvas:
   - Back arrow: top-left, skeleton/ghost style (like `bg-white/30 backdrop-blur-sm`)
   - Character name: small overlay top-center or remove entirely (character is visually present)
   - Favorite + Profile: top-right cluster, same skeleton style as the existing chat log toggle button
   - Like + Comment: bottom area near the input, or as part of a "character info / comment" toggle (per Hashimoto's "switch between character intro and comments" request)
3. Each floating button must use the same visual language as the existing chat log toggle: `bg-white/90 backdrop-blur-sm border border-gray-200 rounded-full p-3 shadow-sm`

**Detection:** After implementation, verify that every action previously in the header is accessible without scrolling. Test especially on mobile where the overflow menu pattern must be replaced.

**Phase address:** Chat immersion phase. Must be implemented as a "relocate actions" task, NOT a "remove header" task.

---

### Pitfall 3: `/creator` Route Collision Between Creator Studio and Creator Page

**What goes wrong:** The existing route `/creator` (`/src/app/creator/page.tsx`) is the Creator Studio dashboard — an authenticated creator management tool with KPIs, character cards, publish status, etc. Hashimoto's feedback requests a new "Creator Page" (a public-facing page like FANZA's circle page) where users browse a creator's characters and follow them. Both concepts need a URL containing "creator," but `/creator` is already taken.

**Why it happens:** The developer creates `/creator/[creatorId]/page.tsx` as the public creator profile. But the existing `/creator/page.tsx` is the dashboard. Next.js App Router resolves `/creator` to the dashboard and `/creator/123` to the public profile. This is technically functional but semantically confusing: `GlobalNav` links to `/creator` meaning "Creator Studio" (line 13), `MobileTabBar` links to `/creator` meaning "Creator Studio" (line 29), but user-facing cards might link to `/creator/someCreator` meaning "view this creator's public profile."

**Consequences:**
- Users clicking a creator name on a character card land on `/creator/xyz` — is this the Creator Studio or the creator's public page? Depends on the route structure.
- If the public creator page is at `/creator/[id]`, a creator named "upload" would collide with `/creator/upload` (the existing upload route)
- `isActive` logic in GlobalNav (line 43: `pathname.startsWith('/creator')`) would highlight "Creator Studio" when viewing a public creator page
- The MobileTabBar `isActive` check (line 57: `pathname.startsWith('/creator')`) has the same problem

**Warning signs:**
- Both "Creator Studio" and "Creator Profile" routes start with `/creator`
- `isActive` nav highlighting shows wrong tab as active
- A creator with a username like "upload", "edit", "analytics", or "preview" causes route collision with existing sub-routes

**Prevention:** Use completely different route prefixes:
- `/creator/*` — Creator Studio (existing, keep as-is)
- `/c/[creatorSlug]` or `/creators/[creatorSlug]` — Public creator profile page

This cleanly separates the two namespaces. Update all navigation `isActive` logic accordingly. The public creator page is a USER-facing route (like `/user/chat/[id]`), so it should NOT be under the `/creator` prefix which is semantically a TOOL prefix.

**Detection:** Search the codebase for `pathname.startsWith('/creator')` — every instance needs review when adding a public creator page.

**Phase address:** Creator page phase. Route architecture must be decided before ANY implementation begins. This decision affects navigation components, link generation, and active state logic across the entire app.

---

### Pitfall 4: Genre Tabs to Tags Migration Breaks Existing Filter State

**What goes wrong:** The current homepage (`page.tsx` lines 33-45) defines `GENRE_TABS` as a hardcoded array of 11 genre objects, each mapping to one or more tags. The genre tab system uses `activeGenre` state (line 62) and `genreFilteredCharacters` memo (lines 192-199) that performs OR-logic tag matching. Hashimoto says "genres should become tags." If the genre tab UI is simply removed and replaced with a flat tag list, the existing OR-logic grouping behavior is lost — genres group related tags (e.g., "romance" = `['romance', 'shy', 'sweet', 'pure', 'devoted']`), but individual tags are AND-filtered (lines 159-163). Switching from OR-grouped genres to AND-individual tags fundamentally changes the filtering behavior.

**Why it happens:** The developer removes the genre tab section and adds the genre-associated tags to the existing tag chip list. The existing tag filter uses AND logic (must have ALL selected tags). Previously, selecting "Romance" genre showed characters with ANY romance-related tag. After migration, selecting the same tags individually requires ALL of them, dramatically reducing results.

**Consequences:**
- Users who previously found characters through genre browsing now get empty or near-empty results when selecting multiple related tags
- The "tag explosion" problem: 11 genres each with 2-4 tags = 30+ tag chips visible at once, overwhelming the interface
- No visual grouping of related tags (the genre categories provided useful semantic organization)
- The `searchQuery` + `selectedTags` + `priceFilter` combination that previously worked with genre pre-filtering now produces unexpected empty states

**Warning signs:**
- Selecting 2+ tags returns 0 results when those tags previously co-existed in a genre group
- The tag bar displays 20+ chips with no categorization
- Users must know exact tag names rather than browsing by genre concept

**Prevention:**
1. Change existing tag filter logic from AND to OR when migrating from genres (or offer a toggle)
2. Introduce "tag groups" or "popular tag combos" that replicate the genre grouping affordance without the genre tab UI
3. Or: implement tags as search suggestions in the unified search bar rather than as persistent filter chips. When a user types in the search bar, show matching tags as autocomplete suggestions that add to a filter. This aligns with Hashimoto's "text-centered search" vision.
4. Add the search-condition bookmarking feature Hashimoto requested ("save search conditions as URL") which preserves complex filter states

**Detection:** After removing genre tabs, test with the same character data and verify that each former genre's character set is still discoverable through the new tag system in roughly the same number of interactions.

**Phase address:** Search unification phase. Must be planned alongside the search bar redesign, not as a separate "remove genres" task.

---

### Pitfall 5: Unified Search Creates Ambiguous Result Types

**What goes wrong:** Hashimoto wants a single search bar that searches characters, creators, and tags simultaneously. The current search (page.tsx lines 53-59, 133-149) uses `searchMode` state with explicit `name/tag/creator` mode buttons. If this is "unified" by removing mode buttons and searching all types at once, the results mix character names, creator names, and tag matches in a single list. A query like "sakura" might match a character named "Sakura", a creator named "Sakura_Art", and a tag "sakura-themed" — all displayed in the same result grid with no type disambiguation.

**Why it happens:** The developer removes the `searchMode` tabs and changes the filter logic to search across all fields (name + creatorName + tags) simultaneously. The character card grid becomes the only results display, but characters matched by creator name look identical to characters matched by name.

**Consequences:**
- Users cannot tell WHY a character appeared in results (matched name? matched creator? matched tag?)
- Creator search results are not "creator profiles" but "characters by that creator" — confusing if the user wanted to browse the creator's page
- Tag matches surface characters where the tag is incidental, flooding results with low-relevance matches
- No way to quickly narrow: "I meant the creator, not the character"

**Warning signs:**
- Search for a creator name returns character cards with no indication they matched on creator
- Search results for a common word return 80%+ of all characters (too broad)
- No result type indicators or section headers in the results

**Prevention:** Keep the unified search bar but implement **result type sections** or **search scope refinement**:
1. **Dropdown approach (YouTube-style):** As the user types, show a dropdown with sections: "Characters", "Creators", "Tags" — each with 2-3 top matches. Selecting a creator navigates to their page. Selecting a tag adds it as a filter. Selecting a character goes to chat.
2. **Alternatively:** Keep the search mode tabs but make them INSIDE the search bar as a segmented control (the current UI already has these, just restyle them to be part of the search input, not below it).
3. Either way, the grid results should indicate match type: "Matched: creator name" or highlight the matching field.

**Detection:** Type a creator name in the unified search. If only character cards appear with no "View Creator" option, the unification is incomplete.

**Phase address:** Search unification phase. The search result display architecture must be designed before the input is unified.

---

### Pitfall 6: Chat Comment Relocation Loses Existing UX Affordance

**What goes wrong:** Currently, comments are accessible from the chat header via a button (line 209-221) that toggles an inline comment section (lines 277-311) immediately below the header. Hashimoto wants comments moved to "below the chat" and toggleable with character info. The current character info section (`lines 367-491`) is a large, scroll-required section below the chat canvas. If comments are placed there, they become invisible during active chatting — users must scroll past the entire chat interface to find them. This is the opposite of the current pattern where comments are one tap away.

**Why it happens:** The developer reads "move comments to below chat" and literally moves the comment component below the `<ChatInterface>` component in the JSX. Since the chat interface occupies most of the viewport height, the comments are pushed far down the page.

**Consequences:**
- Comment interaction drops to near-zero because users must actively scroll away from the chat to find it
- The "toggle between character info and comments" pattern requires the user to scroll down first, then toggle — two actions instead of the current one-tap header button
- On mobile, the distance between the chat input and the comment section can be 3-4 screen heights

**Warning signs:**
- Comment section is not visible without scrolling from the chat position
- No floating trigger button for comments visible during active chat
- The character info section and comment section together create a very long page below the chat

**Prevention:** Implement comments as a **panel that slides up from below the chat input** or as a **tab within the character info area that is accessible via a floating button**:
1. Add a floating comment icon button (skeleton/ghost style, same as other relocated header actions from Pitfall 2) visible during chat
2. Tapping it opens a bottom sheet (mobile) or side panel (desktop) with tabs: "Character Info" | "Comments"
3. This preserves one-tap access while fulfilling Hashimoto's request to move comments away from the header and make them toggleable with character info
4. The existing `showCommentSection` state and `postedComments` logic can be preserved, only the rendering location changes

**Detection:** From the active chat position, count the number of user actions required to post a comment. If it is more than 2 (one tap to open, one tap to focus input), the relocation has degraded the UX.

**Phase address:** Chat immersion phase. Must be co-designed with the header removal (Pitfall 2) since both involve relocating chat-page UI elements.

---

## Moderate Pitfalls

---

### Pitfall 7: Left Sidebar Content Width Collapse on Desktop

**What goes wrong:** The current layout uses `max-w-7xl mx-auto` (1280px max-width, centered) for page content. Adding a 256px left sidebar eats into the content area. If the sidebar is placed INSIDE the `max-w-7xl` container, the character grid drops from 4 columns to 3 on common laptop screens (1366px-1440px). If placed OUTSIDE, the sidebar is disconnected from the content flow and creates asymmetric layouts.

**Why it happens:** The developer adds `flex` to the layout, puts sidebar as a 64px (collapsed) or 256px (expanded) fixed-width flex child, and the remaining content area inherits whatever width is left. On a 1366px laptop (the most common resolution), 1366 - 256 sidebar - padding = ~1078px for content, which at 4-column grid means very narrow cards.

**Prevention:**
- Make the sidebar collapsible (64px icon-only mode by default, 256px expanded on hover or toggle)
- Use `lg:pl-16` (collapsed sidebar width) as the default content offset, expanding to `lg:pl-64` when sidebar is open
- Adjust `max-w-7xl` to account for sidebar: either reduce to `max-w-6xl` or remove the max-width constraint and let the grid be fluid
- Test at 1366px viewport width specifically — this is the resolution where sidebar + content width conflicts first appear

**Phase address:** Sidebar implementation phase. Test at 1366px and 1440px breakpoints.

---

### Pitfall 8: Profile Page Information Overload

**What goes wrong:** Hashimoto's feedback lists 8+ information sections for the profile page: basic info, login info, credit card, creator settings, service usage, chat history, comment history, purchase history. The current MyPage (`/mypage/page.tsx`) already has 8 sections in a single scrollable page (profile, subscription, recent chats, favorites, stats, creator link, settings, account). Adding Hashimoto's requested sections would create a 12-16 section monster page.

**Why it happens:** Each requested item is implemented as a new `<section>` appended to the existing MyPage component. The developer follows the existing pattern of stacking card sections vertically.

**Consequences:**
- Page becomes 5000+ lines of JSX in a single component
- Users cannot find specific settings without extensive scrolling
- Mobile users may never discover sections below the fold
- The page load renders all sections even if the user only needs one

**Prevention:** Implement the profile as a **tabbed or segmented page**:
1. Top-level tabs: "Profile" | "Activity" | "Billing" | "Settings"
2. Each tab renders only its relevant sections
3. URL hash or query param tracks active tab (e.g., `/mypage?tab=billing`)
4. Or: use a sidebar navigation within the profile page itself (sub-navigation pattern)
5. Hashimoto explicitly says "these don't all need to be on one screen" — lean into that

**Phase address:** Profile enrichment phase. Design the tab/section architecture BEFORE adding new content.

---

### Pitfall 9: Sidebar State Persistence Across Pages

**What goes wrong:** If the sidebar open/close state is managed as local component state (`useState`), it resets to the default on every page navigation. A user who collapses the sidebar on the homepage will find it expanded again when they navigate to `/shop` and back. This creates a janky, untrustworthy feel.

**Prevention:**
- Store sidebar state in a React Context (similar to the existing `useAuth` and `useI18n` patterns in `Providers.tsx`)
- Or use `localStorage` for persistence (matching the existing pattern used for `sekai_recent_chats` and `chatCount_*`)
- The sidebar context should be added to `Providers.tsx` alongside existing providers

**Phase address:** Sidebar implementation phase. Add state management before building the sidebar UI.

---

### Pitfall 10: "Recently Updated" Sort Conflicts with Existing "Popular" Default

**What goes wrong:** Hashimoto says characters should be displayed with recently updated ones prioritized. The current `popular` sort (page.tsx lines 167-177) already includes a recency boost for characters updated within 7 days. If a new "recently updated" sort is added as a separate sort option, users may not realize the default `popular` already factors in recency. If the default is changed to pure recency, popular evergreen characters disappear from the top of the page, hurting discoverability.

**Prevention:**
- Do NOT add a separate "Recently Updated" sort option. Instead, enhance the existing `popular` sort to weight recency more heavily (already partially implemented)
- Add a visible "Recently Updated" badge/tag on character cards (the `isUpdated` flag already exists in CharacterCard, line 169)
- The "recently updated characters prioritized" behavior should be the default algorithm, not a user-selected sort mode
- If a dedicated sort is needed, label it clearly: "New & Updated" rather than just "Updated" to avoid confusion with the already-existing "Newest" sort

**Phase address:** Search/sort refinement phase. Verify the sort algorithm produces sensible results with the mock data before shipping.

---

### Pitfall 11: Floating Skeleton Buttons Accidentally Capture Touch Events Over Chat

**What goes wrong:** When chat header actions (back, favorite, profile, etc.) become floating overlay buttons on the chat canvas, they occupy tap target area over the character image and chat interaction zone. On mobile, a user trying to tap the character or interact with the chat accidentally hits a floating button. The "skeleton/ghost" design makes buttons semi-transparent, so users may not see them before accidentally tapping.

**Prevention:**
- Place floating buttons in the corners/edges with adequate spacing from the character center area
- Use a minimum 44x44px touch target (current buttons are `p-2` with 20px icons = 36px total, below the recommendation)
- Make floating buttons auto-hide after 3 seconds of inactivity and reappear on touch/tap
- Or: group all actions behind a single floating action button that expands into a radial menu on tap

**Phase address:** Chat immersion phase. Test on actual mobile device touch interactions.

---

## Minor Pitfalls

---

### Pitfall 12: FAB Visibility Logic Needs Update

**What goes wrong:** The CreateCharacterFAB (line 12) currently hides on chat pages only. Hashimoto says it should also hide for non-logged-in users. The existing check is pathname-based. Adding an auth check requires importing `useAuth` into the FAB component, which currently has no auth dependency.

**Prevention:** Add `const { isLoggedIn } = useAuth()` to the FAB and include `if (!isLoggedIn) return null`. Simple but must not be forgotten when implementing the "hide FAB when not logged in" requirement. This is a one-line change but affects the user's first impression of the site.

**Phase address:** Can be done in any phase. Low effort, high impact for Hashimoto's concern about non-logged-in users accidentally hitting the FAB.

---

### Pitfall 13: Search Bar Position Conflicts with GlobalNav on Scroll

**What goes wrong:** The current GlobalNav hides on scroll-down and shows on scroll-up (lines 26-38). If the search bar is moved to "the very top" (YouTube-style), it either: (a) lives inside GlobalNav and hides with it (losing search access on scroll), or (b) lives below GlobalNav and creates a double-header effect (nav + search = 128px of fixed UI at top).

**Prevention:**
- Integrate the search bar INTO the GlobalNav component, replacing the navigation links (which move to the sidebar per Pitfall 1)
- The GlobalNav becomes: [Logo] [Search Bar -- full width] [User Avatar]
- On scroll-down, the entire bar hides. On scroll-up, it returns with the search bar.
- On mobile, the search bar could collapse to an icon that expands on tap
- This matches the YouTube pattern Hashimoto referenced

**Phase address:** Sidebar + search phase. Must be co-designed with the navigation restructure (Pitfall 1).

---

### Pitfall 14: Ad Banner Carousel Conflicts with Featured Carousel

**What goes wrong:** The current homepage has a `FeaturedCarousel` (page.tsx line 239) showing top-5 characters by view count. Hashimoto wants an ad banner carousel in roughly the same position. If both exist, the top of the homepage becomes two consecutive carousels with different content types, creating a "carousel fatigue" zone where users scroll past both.

**Prevention:**
- Replace the FeaturedCarousel with the ad banner carousel. The featured characters should be discoverable through the "popular" sort and ranking page instead.
- Or: integrate featured characters AS one of the ad banner slides (mix promotional banners with featured character spotlights)
- The ranking page (which Hashimoto also requested) is where the "top characters" content should live, not the homepage carousel

**Phase address:** Homepage redesign phase. Decide carousel content strategy before implementation.

---

## Phase-Specific Warnings

| Phase Topic | Likely Pitfall | Mitigation |
|---|---|---|
| Left sidebar introduction | Triple navigation conflict (Pitfall 1) | Restructure nav hierarchy before building sidebar. Desktop: sidebar primary, top bar utility. Mobile: bottom tab primary, sidebar as drawer. |
| Left sidebar introduction | Content width collapse (Pitfall 7) | Test at 1366px. Make sidebar collapsible. |
| Left sidebar introduction | State persistence (Pitfall 9) | Add sidebar context to Providers.tsx |
| Search unification | Genre-to-tag migration breaks filters (Pitfall 4) | Change filter logic from AND to OR, or implement tag suggestions in search dropdown |
| Search unification | Ambiguous unified results (Pitfall 5) | Show result type sections in search dropdown |
| Search unification | Search bar position (Pitfall 13) | Integrate into GlobalNav, replacing nav links |
| Chat immersion | Header removal destroys actions (Pitfall 2) | Relocate every action as floating skeleton button, not removal |
| Chat immersion | Comment relocation degrades UX (Pitfall 6) | Use floating trigger + bottom sheet panel, not page-bottom placement |
| Chat immersion | Floating buttons capture touch (Pitfall 11) | 44px targets, corner placement, auto-hide on inactivity |
| Creator page | Route collision (Pitfall 3) | Use `/c/[slug]` or `/creators/[slug]` for public pages |
| Profile enrichment | Information overload (Pitfall 8) | Tab-based layout: Profile / Activity / Billing / Settings |
| Homepage redesign | Sort confusion (Pitfall 10) | Enhance existing popular sort, do not add conflicting sort option |
| Homepage redesign | Double carousel (Pitfall 14) | Replace FeaturedCarousel with ad banner; move rankings to dedicated page |
| Any phase | FAB visibility (Pitfall 12) | Add `!isLoggedIn` check to CreateCharacterFAB |

---

## Dependency Chain

The pitfalls above are not independent. Several must be resolved together or in a specific order:

```
Pitfall 1 (Nav restructure) ──must precede──> Pitfall 13 (Search bar in nav)
                            ──must precede──> Pitfall 7 (Content width)
                            ──must precede──> Pitfall 9 (Sidebar state)

Pitfall 2 (Header removal) ──must co-design──> Pitfall 6 (Comment relocation)
                           ──must co-design──> Pitfall 11 (Touch targets)

Pitfall 3 (Route collision) ──must precede──> Creator page implementation
                           ──must precede──> Any navigation link updates

Pitfall 4 (Genre to tags)  ──must co-design──> Pitfall 5 (Unified search results)
```

Implication: The sidebar/navigation restructure (Pitfalls 1, 7, 9, 13) should be Phase 1. Chat immersion (Pitfalls 2, 6, 11) should be a single phase. Route architecture (Pitfall 3) must be resolved before creator page work begins.

---

## Sources

- Direct audit of existing codebase:
  - `/src/app/layout.tsx` — current layout structure with GlobalNav + MobileTabBar + FAB
  - `/src/components/GlobalNav.tsx` — navigation links, isActive logic, scroll-hide behavior
  - `/src/components/MobileTabBar.tsx` — bottom tab navigation with isActive checks
  - `/src/app/page.tsx` — homepage with GENRE_TABS, search modes, filter logic, FeaturedCarousel
  - `/src/app/user/chat/[id]/page.tsx` — chat page header with all social action buttons
  - `/src/components/ChatInterface.tsx` — existing floating button pattern (chat log toggle)
  - `/src/app/creator/page.tsx` — Creator Studio dashboard at /creator route
  - `/src/app/mypage/page.tsx` — existing 8-section profile page
  - `/src/components/CreateCharacterFAB.tsx` — FAB visibility logic
  - `/src/components/CharacterCard.tsx` — character card with social stats
- `.planning/feedback/feadback3-v3-hashimoto.md` — Hashimoto v3 feedback (source of all requirements)
- `.planning/PROJECT.md` — project context and current milestone scope
- YouTube, FANZA, candy.ai — referenced by Hashimoto as design references for sidebar pattern
- [Apple HIG: Navigation](https://developer.apple.com/design/human-interface-guidelines/navigation) — tab bar and sidebar coexistence patterns
- [Material Design: Navigation drawer](https://m3.material.io/components/navigation-drawer/overview) — drawer + bottom nav coexistence guidelines
