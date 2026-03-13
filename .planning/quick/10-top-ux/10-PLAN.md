---
phase: quick-10
plan: 10
type: execute
wave: 1
depends_on: []
files_modified:
  - src/app/page.tsx
  - src/lib/i18n.ts
autonomous: true
requirements: []

must_haves:
  truths:
    - "Search input has radio toggle to switch between character name search and tag search"
    - "Genre tabs expanded to ~11 categories with expand/collapse toggle"
    - "Tag filter chip section is collapsible with show/hide toggle button"
  artifacts:
    - path: "src/app/page.tsx"
      provides: "Search radio, expanded genre tabs with toggle, collapsible tag section"
    - path: "src/lib/i18n.ts"
      provides: "i18n keys for new genre tabs, radio labels, tag toggle labels"
  key_links:
    - from: "src/app/page.tsx"
      to: "src/lib/i18n.ts"
      via: "t() calls for genre labels, radio labels, toggle labels"
      pattern: "t\\('genre\\.|t\\('browse\\."
---

<objective>
Improve TOP page exploration UX: add search mode radio toggle (character name / tag), expand genre tabs to ~11 categories with expand/collapse, and make tag filter chips collapsible.

Purpose: Make the TOP page discovery experience richer. Users can choose how to search (by name or by tag), browse more genre categories at a glance, and optionally drill into tag-level filtering.
Output: Updated page.tsx with new UI controls and i18n.ts with new translation keys.
</objective>

<execution_context>
@/Users/kimurahotaka/.claude/get-shit-done/workflows/execute-plan.md
@/Users/kimurahotaka/.claude/get-shit-done/templates/summary.md
</execution_context>

<context>
@src/app/page.tsx
@src/lib/i18n.ts
@src/lib/api.ts

Current state:
- Search input searches across name, tagline, creatorName, and tags simultaneously
- GENRE_TABS has 5 entries: all, school, romance, cool, fantasy
- Tag filter chips are always visible in the sticky filter bar
- Existing tags across characters: 学園, アイドル, 甘え, お姉さん, クール, 知的, ツンデレ, 格闘, 熱血, 文学, 癒し, メランコリー, 恋愛, 照れ屋, 健気, 純情, 小悪魔, いたずら, ギャップ
</context>

<tasks>

<task type="auto">
  <name>Task 1: Add i18n keys for expanded genres, search radio, and tag toggle</name>
  <files>src/lib/i18n.ts</files>
  <action>
Add new genre keys to both ja and en `genre` objects. Expand from 5 to 11 genre categories:

```
existing: all, school, romance, cool, fantasy
new: idol, tsundere, healing, devilish, action, mature
```

ja keys to add:
```
idol: 'アイドル',
tsundere: 'ツンデレ',
healing: '癒し系',
devilish: '小悪魔',
action: 'アクション',
mature: 'お姉さん',
showMore: 'もっと見る',
showLess: '閉じる',
```

en keys to add:
```
idol: 'Idol',
tsundere: 'Tsundere',
healing: 'Healing',
devilish: 'Devilish',
action: 'Action',
mature: 'Mature',
showMore: 'Show More',
showLess: 'Show Less',
```

Add search radio labels to both ja and en `browse` objects:
```
ja:
  searchByName: 'キャラ名',
  searchByTag: 'タグ',

en:
  searchByName: 'Name',
  searchByTag: 'Tag',
```

Add tag section toggle labels to both ja and en `browse` objects:
```
ja:
  showTags: 'タグで絞り込む',
  hideTags: 'タグを閉じる',

en:
  showTags: 'Filter by tags',
  hideTags: 'Hide tags',
```

Note: Keep existing genre.showAll key (already exists for "View All" link below grid). The new showMore/showLess are for genre tab expand/collapse toggle.
  </action>
  <verify>grep -c "idol\|tsundere\|healing\|devilish\|action\|mature\|searchByName\|searchByTag\|showTags\|hideTags\|showMore.*genre\|showLess.*genre" src/lib/i18n.ts should show multiple matches (at least 20 across ja and en)</verify>
  <done>All new i18n keys exist in both ja and en translation objects</done>
</task>

<task type="auto">
  <name>Task 2: Implement search radio, expanded genre tabs with toggle, and collapsible tags</name>
  <files>src/app/page.tsx</files>
  <action>
**1. Expand GENRE_TABS constant** from 5 to 11 entries:

```typescript
const GENRE_TABS = [
  { key: 'all', labelKey: 'genre.all', tags: [] as string[] },
  { key: 'school', labelKey: 'genre.school', tags: ['学園', 'アイドル'] },
  { key: 'romance', labelKey: 'genre.romance', tags: ['恋愛', '照れ屋', '甘え', '純情', '健気'] },
  { key: 'cool', labelKey: 'genre.cool', tags: ['クール', '知的', 'お姉さん', 'ツンデレ'] },
  { key: 'fantasy', labelKey: 'genre.fantasy', tags: ['ファンタジー', '小悪魔', 'メランコリー', '文学', '癒し'] },
  { key: 'idol', labelKey: 'genre.idol', tags: ['アイドル', '学園'] },
  { key: 'tsundere', labelKey: 'genre.tsundere', tags: ['ツンデレ', '熱血', '格闘'] },
  { key: 'healing', labelKey: 'genre.healing', tags: ['癒し', '健気', '純情', '照れ屋'] },
  { key: 'devilish', labelKey: 'genre.devilish', tags: ['小悪魔', 'いたずら', 'ギャップ'] },
  { key: 'action', labelKey: 'genre.action', tags: ['格闘', '熱血'] },
  { key: 'mature', labelKey: 'genre.mature', tags: ['お姉さん', '知的', 'クール'] },
];
```

**2. Add state variables:**

```typescript
type SearchMode = 'name' | 'tag';
const [searchMode, setSearchMode] = useState<SearchMode>('name');
const [genreExpanded, setGenreExpanded] = useState(false);
const [tagsVisible, setTagsVisible] = useState(false);
```

**3. Update search filter logic** in the `filteredCharacters` useMemo. Replace the current text search block:

```typescript
if (searchQuery.trim()) {
  const q = searchQuery.trim().toLowerCase();
  if (searchMode === 'name') {
    result = result.filter((c) =>
      c.name.toLowerCase().includes(q) ||
      (c.tagline?.toLowerCase().includes(q)) ||
      (c.creatorName?.toLowerCase().includes(q))
    );
  } else {
    // tag mode: match against tags only
    result = result.filter((c) =>
      c.tags?.some(tag => tag.toLowerCase().includes(q))
    );
  }
}
```

Add `searchMode` to the useMemo dependency array.

**4. Update search input UI** -- Add radio buttons below the search input:

After the existing search `<div className="mb-3">` block's closing `</div>`, but INSIDE the same container, add a radio button row:

```tsx
{/* Search mode radio */}
<div className="flex items-center gap-4 mt-2">
  <label className="flex items-center gap-1.5 cursor-pointer">
    <input
      type="radio"
      name="searchMode"
      checked={searchMode === 'name'}
      onChange={() => setSearchMode('name')}
      className="w-3.5 h-3.5 text-teal-500 accent-teal-500"
    />
    <span className="text-xs text-gray-600">{t('browse.searchByName')}</span>
  </label>
  <label className="flex items-center gap-1.5 cursor-pointer">
    <input
      type="radio"
      name="searchMode"
      checked={searchMode === 'tag'}
      onChange={() => setSearchMode('tag')}
      className="w-3.5 h-3.5 text-teal-500 accent-teal-500"
    />
    <span className="text-xs text-gray-600">{t('browse.searchByTag')}</span>
  </label>
</div>
```

Also update the search placeholder to be dynamic based on searchMode:
```tsx
placeholder={searchMode === 'name' ? t('browse.searchPlaceholder') : t('browse.searchByTag')}
```
(The existing browse.searchPlaceholder works for name mode. For tag mode, use the searchByTag label or a simple tag hint.)

Actually, better approach: keep the same placeholder structure but change text. Add two more i18n keys or conditionally show:
```tsx
placeholder={searchMode === 'name' ? t('browse.searchPlaceholder') : (locale === 'ja' ? 'タグで検索...' : 'Search by tag...')}
```

Wait -- let's add proper i18n keys instead. In Task 1, also add:
```
ja: searchTagPlaceholder: 'タグで検索...'
en: searchTagPlaceholder: 'Search by tag...'
```

Then use: `placeholder={searchMode === 'name' ? t('browse.searchPlaceholder') : t('browse.searchTagPlaceholder')}`

**5. Update genre tabs section** -- Show first 5 by default, toggle to show all 11:

```tsx
{/* Genre tabs */}
{!loading && (
  <div className="max-w-7xl mx-auto px-4 mb-4">
    <h2 className="text-sm font-semibold text-gray-700 mb-2">{t('genre.sectionTitle')}</h2>
    <div className="flex flex-wrap gap-2 pb-1">
      {(genreExpanded ? GENRE_TABS : GENRE_TABS.slice(0, 5)).map((tab) => (
        <button
          key={tab.key}
          onClick={() => setActiveGenre(tab.key)}
          className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            activeGenre === tab.key
              ? 'bg-teal-500 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          {t(tab.labelKey)}
        </button>
      ))}
      {/* Expand/collapse toggle */}
      <button
        onClick={() => setGenreExpanded(!genreExpanded)}
        className="whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium border border-gray-200 text-gray-500 hover:bg-gray-100 transition-colors flex items-center gap-1"
      >
        {genreExpanded ? t('genre.showLess') : t('genre.showMore')}
        <svg
          className={`w-3 h-3 transition-transform ${genreExpanded ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
    </div>
  </div>
)}
```

Key change: `flex-wrap gap-2` instead of `overflow-x-auto scrollbar-hide` so expanded tabs wrap to multiple lines. Collapse hides tabs 6-11.

**6. Make tag filter section collapsible** -- In the sticky filter bar, wrap the tag chip section with a toggle button:

Replace the existing tag chips block (`{allTags.length > 0 && (...)}`) with:

```tsx
{/* Tag filter toggle + collapsible chips */}
{allTags.length > 0 && (
  <>
    <button
      onClick={() => setTagsVisible(!tagsVisible)}
      className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors flex items-center gap-1 ${
        tagsVisible || selectedTags.length > 0
          ? 'bg-teal-50 text-teal-700 border border-teal-200'
          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
      }`}
    >
      {tagsVisible ? t('browse.hideTags') : t('browse.showTags')}
      {selectedTags.length > 0 && (
        <span className="bg-teal-500 text-white rounded-full w-4 h-4 text-[10px] flex items-center justify-center">
          {selectedTags.length}
        </span>
      )}
      <svg
        className={`w-3 h-3 transition-transform ${tagsVisible ? 'rotate-180' : ''}`}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </button>
    {tagsVisible && (
      <div className="flex gap-2 overflow-x-auto md:flex-wrap w-full md:w-auto scrollbar-hide">
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => handleTagToggle(tag)}
            className={`rounded-full px-3 py-1 text-xs border cursor-pointer whitespace-nowrap transition-colors ${
              selectedTags.includes(tag)
                ? 'border-teal-500 bg-teal-50 text-teal-700'
                : 'border-gray-200 text-gray-500 hover:border-teal-400'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>
    )}
  </>
)}
```

When tags have active selections but section is collapsed, show a badge count on the toggle button so users know filters are active.
  </action>
  <verify>
    <automated>cd /Users/kimurahotaka/Documents/sekai-chat-front-mockup && npx next lint src/app/page.tsx 2>&1 | head -20</automated>
  </verify>
  <done>
    - Search input has radio toggle below it for "キャラ名" / "タグ" switching
    - Search in name mode filters by name/tagline/creatorName; tag mode filters by tags only
    - Genre tabs section shows 5 by default with "もっと見る" button; expanded shows all 11 with "閉じる" button
    - Tag filter chips hidden by default behind "タグで絞り込む" toggle button
    - Active tag count badge shown on toggle when tags selected but section collapsed
  </done>
</task>

</tasks>

<verification>
- Visit http://localhost:3000 and verify:
  1. Search radio buttons appear below search input (キャラ名 / タグ)
  2. Switching to tag mode and typing a tag name filters correctly
  3. Genre section shows 5 tabs initially with "もっと見る" button
  4. Clicking "もっと見る" expands to show all 11 genre tabs
  5. Tag filter chips are hidden by default
  6. Clicking "タグで絞り込む" reveals tag chips
  7. Selected tag count badge appears on toggle when tags are active but section collapsed
</verification>

<success_criteria>
- Search mode radio toggle works correctly between name and tag search
- Genre tabs expand from 5 to 11 with smooth toggle
- Tag section is collapsible with active filter count indicator
- All text is bilingual (ja/en) via i18n
- No TypeScript or lint errors
</success_criteria>

<output>
After completion, create `.planning/quick/10-top-ux/10-SUMMARY.md`
</output>
