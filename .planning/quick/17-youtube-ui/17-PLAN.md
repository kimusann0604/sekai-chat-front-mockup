---
phase: quick-17
plan: 01
type: execute
wave: 1
depends_on: []
files_modified:
  - src/components/profile/ProfileTabs.tsx
  - src/components/profile/FavoritesTab.tsx
  - src/components/profile/LikedTab.tsx
  - src/lib/i18n.tsx
  - src/app/mypage/page.tsx
autonomous: true
requirements: [YOUTUBE-UI-01]

must_haves:
  truths:
    - "MyPage has YouTube-style tab navigation with Likes, History, Favorites tabs alongside existing tabs"
    - "Favorites tab shows character cards from useFavorites hook with thumbnail, name, creator"
    - "Liked tab shows mock liked characters in the same card format"
    - "Chat History tab already exists and continues to work"
    - "Tabs are scrollable horizontally on mobile, switching content below"
  artifacts:
    - path: "src/components/profile/FavoritesTab.tsx"
      provides: "Favorites tab content using useFavorites + api.getCharacters"
      min_lines: 40
    - path: "src/components/profile/LikedTab.tsx"
      provides: "Liked characters tab content with mock data"
      min_lines: 40
    - path: "src/components/profile/ProfileTabs.tsx"
      provides: "Updated tab bar including favorites/liked tabs"
  key_links:
    - from: "src/components/profile/FavoritesTab.tsx"
      to: "src/hooks/useFavorites.ts"
      via: "useFavorites() hook import"
      pattern: "useFavorites"
    - from: "src/components/profile/FavoritesTab.tsx"
      to: "src/lib/api.ts"
      via: "api.getCharacters() to resolve favorite IDs to Character objects"
      pattern: "api\\.getCharacters"
    - from: "src/app/mypage/page.tsx"
      to: "src/components/profile/FavoritesTab.tsx"
      via: "import and render when activeTab === 'favorites'"
      pattern: "FavoritesTab"
---

<objective>
Add YouTube-style content tabs (Favorites, Liked) to MyPage alongside the existing profile tabs. Each tab shows character cards in a grid layout. Favorites tab integrates with the existing useFavorites hook; Liked tab uses mock data. The existing ChatHistory tab already serves as the "History" equivalent.

Purpose: Give users quick access to their liked, favorited, and history content directly from MyPage, matching YouTube's library-style UX pattern.
Output: Two new tab components + updated tab bar + i18n keys.
</objective>

<execution_context>
@/Users/kimurahotaka/.claude/get-shit-done/workflows/execute-plan.md
@/Users/kimurahotaka/.claude/get-shit-done/templates/summary.md
</execution_context>

<context>
@src/app/mypage/page.tsx
@src/components/profile/ProfileTabs.tsx
@src/components/profile/ChatHistoryTab.tsx
@src/hooks/useFavorites.ts
@src/lib/api.ts
@src/lib/i18n.tsx

<interfaces>
<!-- Key types and contracts the executor needs -->

From src/hooks/useFavorites.ts:
```typescript
export function useFavorites(): {
  favorites: number[];           // Array of character IDs
  toggleFavorite: (id: number) => void;
  isFavorited: (id: number) => boolean;
}
```

From src/lib/api.ts:
```typescript
export interface Character {
  id: number;
  name: string;
  imageUrl: string;
  thumbnailUrl?: string;
  creatorName?: string;
  tagline?: string;
  likeCount?: number;
  viewCount?: number;
  tags?: string[];
  // ... more fields
}

export const api = {
  getCharacters(): Promise<Character[]>;
  // ...
}
```

From src/components/profile/ProfileTabs.tsx:
```typescript
interface TabDef {
  id: string;
  labelKey: string;
  creatorOnly?: boolean;
}

const tabs: TabDef[] = [
  { id: 'basic', labelKey: 'myProfile.tabs.basicInfo' },
  { id: 'login', labelKey: 'myProfile.tabs.loginInfo' },
  { id: 'payment', labelKey: 'myProfile.tabs.payment' },
  { id: 'creator', labelKey: 'myProfile.tabs.creatorSettings', creatorOnly: true },
  { id: 'usage', labelKey: 'myProfile.tabs.serviceUsage' },
  { id: 'chatHistory', labelKey: 'myProfile.tabs.chatHistory' },
  { id: 'comments', labelKey: 'myProfile.tabs.comments' },
  { id: 'purchases', labelKey: 'myProfile.tabs.purchases' },
];
```

Existing i18n keys (ja):
- `sidebar.favoritesList` = 'お気に入りリスト'
- `sidebar.likedCharacters` = 'いいねしたキャラ'
- `mypage.favorites` = 'お気に入りキャラクター'
- `mypage.noFavorites` = 'お気に入りはまだありません'
</interfaces>
</context>

<tasks>

<task type="auto">
  <name>Task 1: Create FavoritesTab and LikedTab components</name>
  <files>src/components/profile/FavoritesTab.tsx, src/components/profile/LikedTab.tsx, src/lib/i18n.tsx</files>
  <action>
1. **Create `src/components/profile/FavoritesTab.tsx`:**
   - 'use client' directive
   - Import `useFavorites` from `@/hooks/useFavorites`, `api` and `Character` from `@/lib/api`, `useI18n` from `@/lib/i18n`, `useState`/`useEffect` from 'react', `Link` from 'next/link'
   - On mount, call `api.getCharacters()` to get all characters. Use `useFavorites()` to get the `favorites` array (number[])
   - Filter characters whose `id` is in `favorites` array to get `favoriteCharacters: Character[]`
   - Show a responsive grid (grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4) of character cards
   - Each card: Link to `/user/chat/{id}`, aspect-[3/4] rounded-xl overflow-hidden thumbnail image with hover scale effect, character name (text-sm font-medium), creator name (text-xs text-gray-500), like count with heart icon (text-xs text-gray-400)
   - Empty state: centered message using `t('myProfile.favorites.empty')` with a Heart icon
   - Wrap in a `<div className="card p-6">` container with section title `t('myProfile.favorites.title')`

2. **Create `src/components/profile/LikedTab.tsx`:**
   - 'use client' directive
   - Same card grid layout as FavoritesTab
   - Use mock data: 6 liked characters using existing character images from /characters/ (1-1 through 1-6 蒼井セイラ variants) with mock names, creator names, and like counts
   - Each card identical in structure to FavoritesTab cards (Link to `/user/chat/{id}`, thumbnail, name, creator, like count)
   - Empty state (not shown by default since mock data exists): `t('myProfile.liked.empty')`
   - Wrap in `<div className="card p-6">` with section title `t('myProfile.liked.title')`

3. **Add i18n keys** to both `ja` and `en` sections in `src/lib/i18n.tsx`:
   - Under `myProfile.tabs` add:
     - `favorites`: ja='お気に入り', en='Favorites'
     - `liked`: ja='いいね', en='Liked'
   - Under `myProfile` add new sections:
     - `favorites: { title: 'お気に入りキャラクター'/'Favorite Characters', empty: 'お気に入りはまだありません'/'No favorites yet' }`
     - `liked: { title: 'いいねしたキャラクター'/'Liked Characters', empty: 'いいねしたキャラクターはまだいません'/'No liked characters yet' }`
  </action>
  <verify>
    <automated>cd /Users/kimurahotaka/Documents/sekai-chat-front-mockup && npx tsc --noEmit 2>&1 | head -30</automated>
  </verify>
  <done>FavoritesTab renders a grid of favorited characters from useFavorites hook. LikedTab renders a grid of mock liked characters. Both have i18n support for ja/en. TypeScript compiles without errors.</done>
</task>

<task type="auto">
  <name>Task 2: Integrate new tabs into ProfileTabs and MyPage</name>
  <files>src/components/profile/ProfileTabs.tsx, src/app/mypage/page.tsx</files>
  <action>
1. **Update `src/components/profile/ProfileTabs.tsx`:**
   - Add two new TabDef entries to the `tabs` array, inserted AFTER 'chatHistory' and BEFORE 'comments':
     - `{ id: 'favorites', labelKey: 'myProfile.tabs.favorites' }`
     - `{ id: 'liked', labelKey: 'myProfile.tabs.liked' }`
   - Result order: basic, login, payment, creator, usage, chatHistory, favorites, liked, comments, purchases
   - No other changes needed -- the horizontal scroll tab bar already handles overflow

2. **Update `src/app/mypage/page.tsx`:**
   - Add imports: `import { FavoritesTab } from '@/components/profile/FavoritesTab';` and `import { LikedTab } from '@/components/profile/LikedTab';`
   - In the tab content render section (after `{activeTab === 'chatHistory' && <ChatHistoryTab />}`), add:
     - `{activeTab === 'favorites' && <FavoritesTab />}`
     - `{activeTab === 'liked' && <LikedTab />}`
  </action>
  <verify>
    <automated>cd /Users/kimurahotaka/Documents/sekai-chat-front-mockup && npx tsc --noEmit 2>&1 | head -20 && echo "--- Build check ---" && npx next build 2>&1 | tail -20</automated>
  </verify>
  <done>ProfileTabs shows Favorites and Liked tabs in the tab bar. Clicking each tab renders the corresponding component. Existing tabs unaffected. Build succeeds.</done>
</task>

</tasks>

<verification>
- `npx tsc --noEmit` passes (no type errors)
- `npx next build` succeeds
- Navigate to /mypage, tabs are visible and scrollable
- Click "Favorites" tab: shows grid of favorited characters (or empty state if none favorited)
- Click "Liked" tab: shows grid of mock liked characters
- Click "Chat History" tab: existing chat history still works
- All other existing tabs still function correctly
</verification>

<success_criteria>
- MyPage tab bar includes "Favorites" and "Liked" tabs
- FavoritesTab renders character cards from useFavorites data
- LikedTab renders character cards from mock data
- Cards are in a responsive grid with thumbnails, names, creator names
- Empty states shown with appropriate i18n messages
- Both ja and en translations work
- No regressions to existing tabs
</success_criteria>

<output>
After completion, create `.planning/quick/17-youtube-ui/17-SUMMARY.md`
</output>
