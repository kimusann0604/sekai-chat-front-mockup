# Feature Landscape: Hashimoto v3 Feedback Implementation

**Domain:** C2C NSFW anime character AI chat platform (frontend mockup) -- v1.2 UI/UX overhaul
**Researched:** 2026-03-16
**Reference platforms:** YouTube (sidebar navigation, search UX), FANZA (sidebar, circle/creator pages), Candy AI (sidebar, character chat), Character.AI (unified search, tags, creator discovery), OnlyFans (creator profiles, user account management)
**Focus:** Hashimoto v3 feedback items -- left sidebar, unified search, chat immersion, profile, creator page

---

## Table Stakes

Features that Hashimoto explicitly requested. These are non-negotiable for v1.2 -- the entire milestone exists to deliver these.

### TOP PAGE: Navigation & Layout Overhaul

| Feature | Why Required | Complexity | Current State | Notes |
|---------|-------------|------------|---------------|-------|
| Left sidebar menu | Hashimoto explicitly requested YouTube/FANZA/candy.ai style. Standard pattern on content platforms with multiple navigation sections. YouTube uses: Home, Shorts, Subscriptions, You (profile/history/playlists). Candy AI uses: character list on left. FANZA uses: category tree + user menu. | **Med** | No sidebar. Horizontal top nav only (GlobalNav.tsx). | Collapsible to icon-only rail on desktop. On mobile, hidden behind hamburger or replaced by bottom tab bar (MobileTabBar.tsx already exists). Contains: Home, Favorites, History, Ranking, Shop, Creator Studio. |
| Prominent search bar (top of page) | "YouTube style -- search bar visible immediately at top." Every search-centric platform (YouTube, Google, FANZA, Character.AI) places search at the very top. Current placement is below the carousel, violating users' scanning expectations. | **Low** | Search bar exists but positioned below FeaturedCarousel. Search mode tabs (name/tag/creator) already implemented. | Move to absolute top (in header area or immediately below logo). Must be the first interactive element a user sees. |
| Unified search (character + creator + tag) | Hashimoto: "Search should be unified. Characters, creators, and tags all searchable from one bar." Character.AI added tag search + creator search in 2025 updates. Search mode pills (name/tag/creator) already exist -- this is about making them feel unified, not separate. | **Low** | Already implemented as three separate search modes with pill toggles. Functional but feels fragmented. | Redesign as a single search input with autocomplete that shows mixed results: characters, creators, tags in grouped sections. Add search scope refinement as secondary action (filter chips), not primary toggle. |
| Move "Recent Chats" into sidebar | Hashimoto: "History doesn't belong on the top page -- put it in the left menu." YouTube puts History in the sidebar under "You" section. | **Low** | Recent Chats section rendered inline on top page (page.tsx lines 299-334). | Move to sidebar as a collapsible section. Show last 3-5 chats with character avatars. Remove from top page entirely. |
| Ranking moved to dedicated page | Hashimoto: "Ranking should have its own page, accessed via sidebar. Not at the top of homepage every time." | **Med** | FeaturedCarousel on top page shows top 5 by viewCount with ranking badges. | Create /ranking page with full ranking list. Sidebar link to it. Keep a smaller promotional link or banner on homepage, but not the full carousel. |
| Ad banner carousel (replacing ranking carousel) | Hashimoto: "Where ranking is now, show ad banners instead. Auto-sliding, position indicators visible." Standard on FANZA, YouTube homepage. | **Med** | FeaturedCarousel component exists with infinite scroll, dot indicators, and auto-scroll capability -- can be repurposed. | Repurpose FeaturedCarousel as ad/promotional banner area. Smaller height than current. Auto-advance timer. Mock ad content (creator promotions, new character spotlights). |
| Genre tabs removed, tags unified | Hashimoto: "Genres should become tags. Remove genre tabs." Current genre tabs are redundant with tag filtering. | **Low** | GENRE_TABS constant in page.tsx (11 genre categories). Tag filter chips also exist separately. | Remove GENRE_TABS entirely. Promote tag chips as the primary filtering mechanism. Popular tags displayed as quick-filter buttons. |
| Remove free text from character cards | Hashimoto: "Card text is too much. Remove the free text field. Let thumbnails do the talking." | **Low** | CharacterCard.tsx shows: creator name, character name, tagline (line-clamp-1), tags, social stats. Tagline is the "free text." | Remove tagline display from card. Keep: creator name, character name, tags (up to 3), social stats. Simpler, cleaner card. |
| Recently updated characters prioritized | Hashimoto: "Default display should prioritize recently added/updated characters." | **Low** | Already partially implemented -- popular sort gives 7-day boost to recently updated. But not aggressive enough. | Make "recently updated" the primary sort, not a boost factor within "popular." Updated characters always appear first. |
| Hide FAB for non-logged-in users | Hashimoto: "Character creation button shouldn't appear for non-logged-in users. Accidental clicks cause distrust." | **Low** | CreateCharacterFAB.tsx always renders (hidden only on chat pages). No auth check. | Add `if (!isLoggedIn) return null;` check in CreateCharacterFAB. Trivial change. |

### CHAT PAGE: Immersion Overhaul

| Feature | Why Required | Complexity | Current State | Notes |
|---------|-------------|------------|---------------|-------|
| Remove chat header | Hashimoto: "No header during chat. Maximize immersion." Visual novel games and immersive chat UIs (SillyTavern VN mode) hide chrome to keep focus on the character. Iguchi also suggested auto-hiding header on scroll. | **Med** | Chat page (chat/[id]/page.tsx) has a full sticky header with back arrow, character name, social action buttons (profile, favorite, like, comment, shop). | Remove the entire header bar. Social action buttons must be relocated to overlay on the chat space itself. Back navigation via a subtle overlay button or swipe gesture. |
| Skeleton-style overlay buttons on chat space | Hashimoto: "Buttons like favorites, likes should be skeleton-style (outline/transparent) overlaid on chat space. Minimize system UI appearance." | **Med** | Social buttons are in the opaque header bar. Chat log toggle is already an overlay button (white/90 bg). | Place all action buttons (back, profile, favorite, like, comment, shop) as semi-transparent overlay buttons on the chat viewport. Use outline/stroke icons with translucent backgrounds. Position: top-left for back, top-right cluster for actions. |
| Character intro collapsible (initially collapsed) | Hashimoto: "Character intro below chat should be collapsed by default. Click to expand." | **Low** | Character info section renders fully open below ChatInterface in a white block with profile, personality, backstory, pricing. | Wrap in a collapsible accordion. Show just a header row ("Character Info" + expand chevron) by default. Click to reveal full content. |
| Comments moved below chat, toggle with char-intro | Hashimoto: "Comments go below chat. Toggle between character intro and comments -- can show either or neither." | **Med** | Comments are in the header's dropdown section. Character info is always below. They are independent. | Create a tabbed/toggle section below chat with two states: "Character Info" and "Comments." Default: both collapsed. Tapping one opens it and collapses the other. Tapping the active one collapses it (neither shown). |

### PROFILE PAGE: Comprehensive Overhaul

| Feature | Why Required | Complexity | Current State | Notes |
|---------|-------------|------------|---------------|-------|
| Comprehensive profile page | Hashimoto specified 8 sections that must be accessible: basic info, login info, credit card, creator settings, service usage, chat history, comment history, purchase history. Standard for any service with payment. | **High** | MyPage (mypage/page.tsx) has: profile section, subscription, recent chats, favorites, chat stats, fan rank, creator link, settings, account. Missing: login info, credit card, creator settings detail, comment history, purchase history. | Redesign as a tabbed or sidebar-navigation profile page. Left rail: section list. Main area: active section content. Sections grouped logically per UX best practices (block-by-block editing, 5-7 items per group). |
| Basic info section | Username, avatar, display name, other platform-collected info. | **Low** | Partially exists (username, email, memberSince, editProfile button). | Expand with editable fields: display name, avatar upload, bio text, birthday (optional). |
| Login info section | Password, email, linked social accounts. | **Low** | Email shown in profile section. No password or social links UI. | New section: email (editable), password change flow (mock), linked accounts (Google, Twitter, etc.). |
| Credit card / payment section | Registered payment methods, billing address. | **Med** | No credit card management UI exists. | New section: saved cards list (masked numbers), add card button, default card selector. Mock only. |
| Creator settings section | Bank account for payouts, creator-specific config. | **Med** | Creator link exists as a CTA banner. No inline creator settings. | New section: payout bank info (mock fields), creator display name, creator bio, revenue share display. Only visible for users who are also creators. |
| Service usage section | Subscription status, plan details, next billing date. | **Low** | Subscription section exists with plan badge and upgrade/manage CTA. | Expand: show next billing date, usage limits, subscription history. |
| Chat history section | All past chat sessions, not just recent. | **Med** | Recent chats (last 5) shown as horizontal scroll. | Full paginated list of all chat sessions. Show character name, avatar, last message, date, message count. Search/filter capability. |
| Comment history section | All comments the user has posted. | **Med** | No comment history exists anywhere. | New section: list of user's comments with character name, comment text, date, link back to character. |
| Purchase history section | All transactions -- character purchases, gifts, subscriptions. | **Med** | No purchase history UI exists. | New section: transaction list with date, item, amount, status. Filter by type (purchase/gift/subscription). Color-coded status indicators. |

### CREATOR PAGE: New Feature

| Feature | Why Required | Complexity | Current State | Notes |
|---------|-------------|------------|---------------|-------|
| Public creator page | Hashimoto: "Users should be able to view a creator's page. Like FANZA circle pages." OnlyFans has public creator profiles with bio, content grid, subscription CTA. FANZA circles show all works by that circle, description, and links. | **High** | No public creator page exists. Creator dashboard is a private management tool only. Clicking "by CreatorName" on a character card does nothing. | New route: /creator/[id] (public). Layout: header banner, creator avatar, name, bio, verified badge, follower count, "Follow" button. Below: grid of all characters by this creator. Optional: creator's featured/pinned characters at top. |
| Creator favorites (follow) | Hashimoto: "Users should be able to favorite creators, not just characters." Standard on FANZA (follow circle), OnlyFans (subscribe), Character.AI (follow creator). | **Med** | Only character favoriting exists (heart icon on cards and chat page). No creator follow mechanism. | Add "Follow" / heart button on creator page. Followed creators appear in sidebar under "Favorite Creators" section. Creator cards in search results also show follow button. |

---

## Differentiators

Features that go beyond what Hashimoto explicitly requested but would create competitive advantage. Implement if time allows.

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| Search autocomplete with mixed results | When typing in search bar, show live dropdown with categorized results: matching characters (with thumbnails), matching creators, matching tags. YouTube and Character.AI both do this. Goes beyond Hashimoto's "unified search" request into a polished UX. | **Med** | Would need a mock autocomplete dropdown component. Pre-filter existing character/creator data on keystroke. |
| Saved search conditions (URL bookmarkable) | Hashimoto mentioned: "Save search conditions as URLs so users can bookmark filtered views." Like FANZA category URLs. | **Med** | Requires URL query params for all filter state (tags, sort, search query). useSearchParams in Next.js App Router. |
| Creator page analytics teaser | On the public creator page, show lightweight stats: total characters, total views, average rating. Builds trust and social proof like FANZA circle pages. | **Low** | Mock data only. Add stats row below creator bio. |
| Sidebar keyboard shortcut (Cmd+B or /) | Power user feature. YouTube supports keyboard shortcuts for navigation. Slash key focuses search. | **Low** | Event listener on keydown. Low effort, high polish signal. |
| Chat page swipe-to-go-back gesture (mobile) | Instead of a back button, support swipe-from-left-edge to return. Common in mobile apps. Enhances the "no header" immersive design. | **Med** | Touch event handling. Would need careful implementation to not conflict with chat scrolling. |
| Sidebar "Recently Updated" quick section | Below favorites in sidebar, show 3-5 recently updated characters as small avatar list. Aligns with Hashimoto's "recent updates priority" but in a persistent location. | **Low** | Pull from same data source as main grid sort. Small avatar + name list in sidebar. |
| Profile page: export data | "Download my data" button in profile. GDPR/privacy compliance signal. Even as a mock button, it shows the platform takes privacy seriously. | **Low** | Mock button that shows a toast "Data export initiated." |

---

## Anti-Features

Features to explicitly NOT build per Hashimoto's "defer" items or scope constraints.

| Anti-Feature | Why Avoid | Source | What to Do Instead |
|--------------|-----------|--------|-------------------|
| Detailed tag/sort refinement UI | Hashimoto explicitly said: "Tag and sort details are deferred -- we'll do this after things are more solidified." | Hashimoto v3 feedback | Keep current simple tag chips and sort dropdown. Do not build advanced faceted search, multi-level tag hierarchies, or complex sort combinations. |
| Fan rank system design | Hashimoto: "Fan rank needs proper design discussion first. Defer." | Hashimoto v3 feedback | Keep existing fan rank display in profile as-is. Do not expand or redesign the fan rank mechanics. |
| Creator-to-user conversion flow design | Hashimoto noted "How to guide users to become creators needs separate discussion." | Hashimoto v3 feedback | Keep FAB (for logged-in users only) and creator link in profile. Do not build an onboarding wizard or creator recruitment flow. |
| In-platform points/currency system | Hashimoto mentioned "T-Point style system is reportedly difficult." | Hashimoto v3 feedback | Do not build a virtual currency or points wallet UI. Stick with direct yen pricing. |
| Dark mode toggle | Exists in settings as "Coming Soon" disabled toggle. Not part of this milestone. | Scope | Leave as-is. Do not implement dark mode. |
| Real-time notification system | Not requested by any reviewer for v1.2. | Scope | No bell icon, no notification panel, no push notification settings. |
| User social feed / timeline | Not a requirement. Sekai Chat is character-interaction focused, not social-graph focused. | Architecture | Not included. |
| Scrolling tagline text on character cards | Hashimoto: "If text overflows, scrollable text might be annoying. Don't bother if not easy." Decision: remove tagline entirely (simpler). | Hashimoto v3 feedback | Remove tagline from cards entirely per the "remove free text" directive. |

---

## Feature Dependencies

```
LEFT SIDEBAR (prerequisite for many features)
  |
  +---> Move "Recent Chats" into sidebar
  +---> Move "Ranking" link to sidebar  ---> Ranking dedicated page
  +---> "Favorite Creators" section in sidebar ---> Creator page + Creator follow
  +---> "Favorites" section in sidebar (characters)
  |
SEARCH BAR RELOCATION (top of page)
  +---> Unified search redesign
  +---> (Optional) Autocomplete dropdown
  |
GENRE REMOVAL
  +---> Tag unification (genre tabs become tag chips)
  |
CHAT HEADER REMOVAL
  +---> Skeleton overlay buttons (must exist before header is removed)
  +---> Collapsible character intro
  +---> Comments section toggle (below chat)
  |
PROFILE PAGE REDESIGN
  +---> New sections (login info, credit card, creator settings, histories)
  +---> Tabbed/sidebar navigation within profile
  |
CREATOR PAGE (new route)
  +---> Creator follow/favorite button
  +---> Character grid filtered by creator
  +---> Creator page link from character cards ("by CreatorName" becomes clickable)
```

### Critical Path

The dependencies suggest this implementation order:

1. **Left sidebar** -- Prerequisite for moving recent chats, ranking, favorites. Affects page.tsx layout structure globally.
2. **Search bar relocation + unified search** -- Can be done in parallel with sidebar since search is in header area.
3. **Ad banner carousel + ranking page** -- Requires sidebar (for ranking link). Carousel repurposes existing FeaturedCarousel.
4. **Top page cleanup** (genre removal, card simplification, FAB auth check, update sort) -- Small independent changes, batch together.
5. **Chat page overhaul** (header removal, skeleton buttons, collapsible intro, comments toggle) -- Self-contained refactor of chat/[id]/page.tsx and ChatInterface.tsx.
6. **Creator page** (new route + creator follow) -- New feature, no blocking dependencies except sidebar for "Favorite Creators."
7. **Profile page redesign** -- Largest single feature. Can be done last since it's self-contained in mypage/page.tsx.

---

## MVP Recommendation

**Phase 1: Layout Foundation** (sidebar + search + top page cleanup)
1. Left sidebar menu with collapsible desktop rail
2. Search bar moved to top, unified search UX
3. Genre tabs removed, tag chips promoted
4. Character card tagline removed
5. Recent chats moved to sidebar
6. FAB hidden for non-logged-in users
7. Recently updated sort as default

**Phase 2: Content Pages** (ranking + ad banner + chat overhaul)
1. Ranking dedicated page (/ranking)
2. Ad banner carousel on homepage
3. Chat header removal + skeleton overlay buttons
4. Character intro collapsible
5. Comments/intro toggle below chat

**Phase 3: New Features** (creator page + profile)
1. Public creator page (/creator/[id])
2. Creator follow/favorite
3. Comprehensive profile page with all 8 sections

**Rationale:** Phase 1 establishes the new layout paradigm that everything else builds on. Phase 2 fills in content features that depend on the new layout. Phase 3 is additive new pages that don't block anything else.

---

## Complexity Estimates

| Feature Area | Total Items | Low | Med | High | Estimated Effort |
|-------------|------------|-----|-----|------|-----------------|
| Top page (sidebar, search, cleanup) | 10 | 6 | 4 | 0 | ~2-3 days |
| Chat page overhaul | 4 | 1 | 3 | 0 | ~1-2 days |
| Profile page redesign | 9 | 3 | 5 | 1 | ~2-3 days |
| Creator page (new) | 2 | 0 | 1 | 1 | ~1-2 days |
| **Total** | **25** | **10** | **13** | **2** | **~6-10 days** |

---

## Confidence Assessment

| Finding | Confidence | Source |
|---------|------------|--------|
| YouTube sidebar structure (Home, Shorts, Subs, You, History) | HIGH | Multiple sources + direct platform observation |
| Sidebar collapsible-to-rail is standard pattern | HIGH | NN/g article on vertical navigation, YouTube implementation, Navbar Gallery examples |
| FANZA circle page = creator public profile with works grid | MEDIUM | Inferred from Hashimoto's direct reference + general marketplace patterns. Could not access FANZA directly for detailed layout verification. |
| Candy AI uses sidebar for character list on left | MEDIUM | TheAIHunter review describes "characters on the left" dashboard layout |
| Character.AI unified search with autocomplete, tags, creator search | HIGH | C.AI Help Center community updates (Feb-Aug 2025) document these features rolling out |
| OnlyFans creator profile layout (bio, content grid, subscribe CTA) | HIGH | Multiple creator guides (Supercreator, CreatorHero, Sakura Agency) |
| Profile page UX patterns (tabbed sections, block-by-block editing) | HIGH | UXPin, Eleken, SetProduct, Subframe design guides |
| Visual novel "immersive" chat = no header, overlay buttons | MEDIUM | SillyTavern VN mode docs, game UI patterns (BOTW dialog design), general immersive UI patterns |

---

## Sources

- [Left-Side Vertical Navigation on Desktop -- NN/g](https://www.nngroup.com/articles/vertical-nav/)
- [8+ Best Sidebar Menu Design Examples of 2026 -- Navbar Gallery](https://www.navbar.gallery/blog/best-side-bar-navigation-menu-design-examples)
- [YouTube Swaps Subscriptions and You Tabs -- FindArticles](https://www.findarticles.com/youtube-swaps-subscriptions-and-you-tabs/)
- [YouTube Visible Nav Drawer Redesign -- 9to5Google](https://9to5google.com/2019/05/02/youtube-visible-nav-drawer/)
- [Candy AI Review 2026 -- TheAIHunter](https://www.theaihunter.com/t/candy-ai/)
- [Character.AI Community Update March 2025 -- C.AI Help Center](https://support.character.ai/hc/en-us/articles/35409588582683-Community-Update-March-2025)
- [Character.AI Community Update August 2025 -- C.AI Help Center](https://support.character.ai/hc/en-us/articles/40695559902747-Community-Update-August-2025)
- [How to Find Creators on Character.AI -- CAIBotList](https://caibotlist.com/blog/how-to-find-creators-on-character-ai)
- [Character.AI Categories -- Character Book](https://book.character.ai/character-book/character-attributes/categories)
- [OnlyFans Profile Setup Guide -- CreatorHero](https://www.creatorhero.com/blog/only-fans-profile-setup-guide-build-a-professional-creator-presence)
- [Payment History Page Design Examples -- Subframe](https://www.subframe.com/tips/payment-history-page-design-examples)
- [Profile Page UI Design -- UXPin](https://www.uxpin.com/studio/blog/profile-page-ui-design/)
- [Visual Novel (VN) Mode -- SillyTavern Docs](https://docs.sillytavern.app/usage/user-settings/visual-novel/)
- [Game UI and UX: In-Game Character Conversational Experiences -- UX Collective](https://uxdesign.cc/game-ui-and-ux-design-in-game-character-conversational-experiences-992e4f5f1f6f)
- [Sidebar Design for Web Apps: UX Best Practices 2026 -- ALF Design Group](https://www.alfdesigngroup.com/post/improve-your-sidebar-design-for-web-apps)
