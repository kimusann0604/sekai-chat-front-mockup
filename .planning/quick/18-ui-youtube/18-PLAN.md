---
phase: quick-18
plan: 01
type: execute
wave: 1
depends_on: []
files_modified:
  - src/components/profile/ContentTabs.tsx
  - src/components/profile/SettingsList.tsx
  - src/components/profile/ProfileTabs.tsx
  - src/app/mypage/page.tsx
  - src/lib/i18n.tsx
autonomous: true
requirements: [YOUTUBE-UI-RESTRUCTURE]

must_haves:
  truths:
    - "MyPage shows content tabs (History, Favorites, Liked) prominently right after profile header and points section -- these are the main visual focus"
    - "Settings tabs (basic info, login, payment, creator, usage, comments, purchases) appear in a separate collapsible section below the content area"
    - "Content tabs use YouTube-style pill/chip styling (rounded, filled active state) distinct from the old underline tabs"
    - "Default active tab is chatHistory (content section), not basic (settings)"
    - "Settings section is visually separated with a section header and expandable accordion-style navigation"
  artifacts:
    - path: "src/components/profile/ContentTabs.tsx"
      provides: "YouTube-style pill tab bar for content tabs (chatHistory, favorites, liked)"
      min_lines: 30
    - path: "src/components/profile/SettingsList.tsx"
      provides: "Settings navigation with collapsible sections for account management tabs"
      min_lines: 40
    - path: "src/app/mypage/page.tsx"
      provides: "Restructured MyPage with content tabs on top and settings section below"
  key_links:
    - from: "src/app/mypage/page.tsx"
      to: "src/components/profile/ContentTabs.tsx"
      via: "import and render after PointsSection"
      pattern: "ContentTabs"
    - from: "src/app/mypage/page.tsx"
      to: "src/components/profile/SettingsList.tsx"
      via: "import and render below content area"
      pattern: "SettingsList"
---

<objective>
Restructure MyPage to separate content tabs from settings tabs, creating a YouTube-style two-section layout. Content tabs (History, Favorites, Liked) get prominent pill-style tabs right after the profile header. Settings tabs (basic info, login, payment, etc.) move to a collapsible section below.

Purpose: Users primarily visit MyPage to browse their content (history, favorites, liked). Settings are secondary. This restructuring mirrors YouTube's channel page pattern where content is front-and-center and account settings are tucked away.
Output: New ContentTabs component, new SettingsList component, restructured MyPage layout.
</objective>

<execution_context>
@/Users/kimurahotaka/.claude/get-shit-done/workflows/execute-plan.md
@/Users/kimurahotaka/.claude/get-shit-done/templates/summary.md
</execution_context>

<context>
@src/app/mypage/page.tsx
@src/components/profile/ProfileTabs.tsx
@src/lib/i18n.tsx

<interfaces>
<!-- Key types and contracts the executor needs -->

From src/components/profile/ProfileTabs.tsx:
```typescript
interface ProfileTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  isCreator: boolean;
}

interface TabDef {
  id: string;
  labelKey: string;
  creatorOnly?: boolean;
}

// Current tab order (all 10 in one flat bar):
const tabs: TabDef[] = [
  { id: 'basic', labelKey: 'myProfile.tabs.basicInfo' },
  { id: 'login', labelKey: 'myProfile.tabs.loginInfo' },
  { id: 'payment', labelKey: 'myProfile.tabs.payment' },
  { id: 'creator', labelKey: 'myProfile.tabs.creatorSettings', creatorOnly: true },
  { id: 'usage', labelKey: 'myProfile.tabs.serviceUsage' },
  { id: 'chatHistory', labelKey: 'myProfile.tabs.chatHistory' },
  { id: 'favorites', labelKey: 'myProfile.tabs.favorites' },
  { id: 'liked', labelKey: 'myProfile.tabs.liked' },
  { id: 'comments', labelKey: 'myProfile.tabs.comments' },
  { id: 'purchases', labelKey: 'myProfile.tabs.purchases' },
];
```

From src/app/mypage/page.tsx:
```typescript
// Current page layout (simplified):
// 1. Profile Header (avatar, name, username)
// 2. PointsSection
// 3. ProfileTabs (single bar with all 10 tabs)
// 4. Tab Content (conditional renders)
// 5. Account Footer (language, help, logout, delete)
// Default activeTab = 'basic'
```

Existing i18n keys (ja) under myProfile.tabs:
- basicInfo: '基本情報'
- loginInfo: 'ログイン情報'
- payment: 'お支払い'
- creatorSettings: 'クリエイター設定'
- serviceUsage: 'サービス利用状況'
- chatHistory: 'チャット履歴'
- favorites: 'お気に入り'
- liked: 'いいね'
- comments: 'コメント'
- purchases: '購入履歴'
</interfaces>
</context>

<tasks>

<task type="auto">
  <name>Task 1: Create ContentTabs and SettingsList components</name>
  <files>src/components/profile/ContentTabs.tsx, src/components/profile/SettingsList.tsx, src/lib/i18n.tsx</files>
  <action>
1. **Create `src/components/profile/ContentTabs.tsx`:**
   - 'use client' directive
   - Import `useI18n` from `@/lib/i18n`
   - Props: `{ activeTab: string; onTabChange: (tab: string) => void }`
   - Define 3 content tabs with icons:
     - `{ id: 'chatHistory', labelKey: 'myProfile.tabs.chatHistory', icon: ClockIcon }` (inline SVG: clock/history icon)
     - `{ id: 'favorites', labelKey: 'myProfile.tabs.favorites', icon: StarIcon }` (inline SVG: star icon)
     - `{ id: 'liked', labelKey: 'myProfile.tabs.liked', icon: HeartIcon }` (inline SVG: heart icon)
   - Render as a horizontal row of pill/chip-style buttons (NOT underline tabs):
     - Container: `flex gap-2 px-1` (no border-bottom, no underline styling)
     - Each button: `px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-1.5`
     - Active state: `bg-gray-900 text-white` (dark filled pill, YouTube-style)
     - Inactive state: `bg-gray-100 text-gray-600 hover:bg-gray-200`
     - Icon is 16x16 (`w-4 h-4`) rendered inline before text
   - Export as named export `ContentTabs`

2. **Create `src/components/profile/SettingsList.tsx`:**
   - 'use client' directive
   - Import `useI18n` from `@/lib/i18n`
   - Props: `{ activeSettingsTab: string | null; onSettingsTabChange: (tab: string | null) => void; isCreator: boolean }`
   - Define settings tab items:
     - `{ id: 'basic', labelKey: 'myProfile.tabs.basicInfo', icon: UserIcon }` (inline SVG)
     - `{ id: 'login', labelKey: 'myProfile.tabs.loginInfo', icon: LockIcon }` (inline SVG)
     - `{ id: 'payment', labelKey: 'myProfile.tabs.payment', icon: CreditCardIcon }` (inline SVG)
     - `{ id: 'creator', labelKey: 'myProfile.tabs.creatorSettings', creatorOnly: true, icon: PaletteIcon }` (inline SVG)
     - `{ id: 'usage', labelKey: 'myProfile.tabs.serviceUsage', icon: ChartIcon }` (inline SVG)
     - `{ id: 'comments', labelKey: 'myProfile.tabs.comments', icon: ChatBubbleIcon }` (inline SVG)
     - `{ id: 'purchases', labelKey: 'myProfile.tabs.purchases', icon: ShoppingBagIcon }` (inline SVG)
   - Render inside a `<section className="card">`:
     - Section header: `<button>` that toggles expand/collapse of the settings list, styled as:
       - `w-full flex items-center justify-between p-4` with a gear icon (inline SVG, w-5 h-5) + `t('myProfile.settings.title')` as `text-base font-semibold text-gray-900`
       - Chevron icon on right side that rotates 180deg when expanded (`transition-transform duration-200`)
     - Use local `useState<boolean>(false)` for `isExpanded`
     - When expanded, show the list of settings items:
       - Each item is a `<button>` with `w-full flex items-center gap-3 px-4 py-3 text-sm text-left transition-colors`
       - Icon (w-5 h-5 text-gray-400) + label text
       - Active item: `bg-teal-50 text-teal-700 font-medium` with teal-colored icon
       - Inactive: `text-gray-700 hover:bg-gray-50`
       - Right chevron icon on each item (text-gray-300)
       - If `activeSettingsTab === item.id`, this item is highlighted AND the corresponding tab content is shown
     - Clicking an item calls `onSettingsTabChange(item.id)`. Clicking the same item again calls `onSettingsTabChange(null)` to collapse it
     - Filter out `creatorOnly` items when `isCreator` is false
   - Export as named export `SettingsList`

3. **Add i18n keys** to both `ja` and `en` sections in `src/lib/i18n.tsx`:
   - Under `myProfile` add:
     - `settings: { title: 'アカウント設定'/'Account Settings' }`
   - Under `myProfile.tabs` (both languages), verify all existing keys are present (they should be from task 17)
  </action>
  <verify>
    <automated>cd /Users/kimurahotaka/Documents/sekai-chat-front-mockup && npx tsc --noEmit 2>&1 | head -30</automated>
  </verify>
  <done>ContentTabs renders 3 pill-style content tabs with icons. SettingsList renders a collapsible accordion with 7 settings items. Both components compile without TypeScript errors. New i18n key for settings section title added in both languages.</done>
</task>

<task type="auto">
  <name>Task 2: Restructure MyPage layout with two-section tab architecture</name>
  <files>src/app/mypage/page.tsx, src/components/profile/ProfileTabs.tsx</files>
  <action>
1. **Rewrite MyPage layout in `src/app/mypage/page.tsx`:**
   - Remove the `ProfileTabs` import (it will no longer be used directly)
   - Add imports: `ContentTabs` from `@/components/profile/ContentTabs`, `SettingsList` from `@/components/profile/SettingsList`
   - Change state management:
     - Change default `activeTab` from `'basic'` to `'chatHistory'` (content-first)
     - Add `const [activeSettingsTab, setActiveSettingsTab] = useState<string | null>(null)`
   - When user selects a content tab: `setActiveTab(tab)` AND `setActiveSettingsTab(null)` (close any open settings)
   - When user selects a settings tab: `setActiveSettingsTab(tab)` (content tab stays visually selected but content area shows settings content)
   - When user deselects settings tab (clicks same one): `setActiveSettingsTab(null)` (go back to content view)
   - New layout order in the `<main>` element (keep profile header and PointsSection as-is):
     ```
     1. Page title (h1)
     2. Profile Header section (avatar, name -- unchanged)
     3. PointsSection (unchanged)
     4. ContentTabs (new -- pill tabs for chatHistory/favorites/liked)
     5. Content area (shows content tab content OR settings tab content):
        - If activeSettingsTab is null: show content based on activeTab
          - activeTab === 'chatHistory' && <ChatHistoryTab />
          - activeTab === 'favorites' && <FavoritesTab />
          - activeTab === 'liked' && <LikedTab />
        - If activeSettingsTab is not null: show settings tab content
          - activeSettingsTab === 'basic' && <BasicInfoTab />
          - activeSettingsTab === 'login' && <LoginInfoTab />
          - activeSettingsTab === 'payment' && <PaymentTab />
          - activeSettingsTab === 'creator' && isCreator && <CreatorSettingsTab />
          - activeSettingsTab === 'usage' && <ServiceUsageTab />
          - activeSettingsTab === 'comments' && <CommentsTab />
          - activeSettingsTab === 'purchases' && <PurchaseHistoryTab />
     6. SettingsList (new -- collapsible accordion for settings navigation)
     7. Account Footer section (language toggle, help, terms, logout, delete -- unchanged)
     ```
   - Keep ALL existing imports for tab content components (BasicInfoTab, LoginInfoTab, etc.)
   - Keep ALL existing functionality: login overlay, delete dialog, creator toggle, logout handler
   - Update the creator toggle handler: if toggling creator off and `activeSettingsTab === 'creator'`, set `activeSettingsTab` to null

2. **Keep `src/components/profile/ProfileTabs.tsx` as-is** (do NOT delete -- other code may reference it, but it will no longer be rendered in MyPage). Simply add a comment at the top: `// Legacy: replaced by ContentTabs + SettingsList in MyPage layout`
  </action>
  <verify>
    <automated>cd /Users/kimurahotaka/Documents/sekai-chat-front-mockup && npx tsc --noEmit 2>&1 | head -20 && echo "--- Build check ---" && npx next build 2>&1 | tail -20</automated>
  </verify>
  <done>MyPage renders ContentTabs (pill-style, 3 content tabs) prominently after profile header. SettingsList appears below as a collapsible accordion. Default view is chatHistory. Content and settings navigation work independently. All existing tab content components still render correctly. Build succeeds with no errors.</done>
</task>

</tasks>

<verification>
- `npx tsc --noEmit` passes (no type errors)
- `npx next build` succeeds
- Navigate to /mypage: default view shows chatHistory content with pill tabs visible
- Content tabs (History, Favorites, Liked) are styled as dark pills, not underline tabs
- Clicking each content tab switches the content area
- Settings section below shows "Account Settings" header with expand/collapse
- Expanding settings shows list of 7 items (8 if creator mode on) with icons
- Clicking a settings item shows corresponding settings content in the content area
- Clicking same settings item again collapses back to content view
- Creator toggle still works -- hides creator settings item when off
- Login overlay, delete dialog, language toggle, logout all still work
- No visual regression to profile header or points section
</verification>

<success_criteria>
- Content tabs (chatHistory, favorites, liked) are visually prominent with YouTube-style pill/chip styling
- Settings tabs are in a separate collapsible section below the content area
- Default view is chatHistory (not basic info)
- Content and settings navigation work independently without conflicts
- All 10 original tab contents are still accessible
- No regressions to existing functionality
</success_criteria>

<output>
After completion, create `.planning/quick/18-ui-youtube/18-SUMMARY.md`
</output>
