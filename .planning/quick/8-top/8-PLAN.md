---
phase: quick-8
plan: 1
type: execute
wave: 1
depends_on: []
files_modified:
  - src/app/page.tsx
  - src/lib/i18n.ts
autonomous: true
requirements: [QUICK-8]

must_haves:
  truths:
    - "Circular character avatars appear in a horizontal scrollable row between FeaturedCarousel and Featured Creators sections"
    - "Section has title and subtitle text in correct locale"
    - "Tapping an avatar navigates to /user/chat/[id]"
    - "Right-edge scroll button is visible and functional"
  artifacts:
    - path: "src/app/page.tsx"
      provides: "Browse Characters horizontal avatar row section"
      contains: "browseCharacters"
    - path: "src/lib/i18n.ts"
      provides: "i18n keys for browseCharacters section"
      contains: "browseCharacters"
  key_links:
    - from: "src/app/page.tsx"
      to: "/user/chat/[id]"
      via: "Link href on avatar tap"
      pattern: "href.*user/chat"
    - from: "src/app/page.tsx"
      to: "src/lib/i18n.ts"
      via: "t('browseCharacters.*')"
      pattern: "browseCharacters\\."
---

<objective>
Add a "Browse by Characters" (キャラから探す) section to the TOP page with circular character avatars in a horizontal scroll row.

Purpose: Provide quick visual character discovery via avatar thumbnails, matching the dark-background section design from the screenshot reference.
Output: New section in page.tsx between FeaturedCarousel and Featured Creators, with bilingual i18n support.
</objective>

<execution_context>
@/Users/kimurahotaka/.claude/get-shit-done/workflows/execute-plan.md
@/Users/kimurahotaka/.claude/get-shit-done/templates/summary.md
</execution_context>

<context>
@src/app/page.tsx
@src/lib/i18n.ts
@src/lib/api.ts (Character type — has id, name, thumbnailUrl, imageUrl)

<interfaces>
From src/lib/api.ts:
```typescript
export interface Character {
  id: number;
  name: string;
  thumbnailUrl?: string;
  imageUrl: string;
  // ... other fields
}
```

From src/lib/i18n.ts:
```typescript
export function useI18n(): {
  locale: Locale;
  t: (key: string) => string;
  // ...
}
```

Current page.tsx state available:
- `characters: Character[]` — all loaded characters
- `loading: boolean` — loading state
- `locale`, `t` from `useI18n()`
</interfaces>
</context>

<tasks>

<task type="auto">
  <name>Task 1: Add i18n keys and Browse Characters section</name>
  <files>src/lib/i18n.ts, src/app/page.tsx</files>
  <action>
1. In src/lib/i18n.ts, add a new `browseCharacters` namespace in BOTH ja and en translation objects:

```
ja:
  browseCharacters: {
    title: 'キャラから探す',
    subtitle: '気になる子をタップしてみよう',
  }

en:
  browseCharacters: {
    title: 'Browse Characters',
    subtitle: 'Tap a character to start chatting',
  }
```

Place these after the `recentChats` namespace in both locales.

2. In src/app/page.tsx, add a new section between the FeaturedCarousel block (ends ~line 240) and the Recent Chats section (starts ~line 243). The section should:

- Use `bg-gray-900` dark background with rounded-xl, `py-5 px-4` padding, wrapped in `max-w-7xl mx-auto px-4 mb-6`
- Title: `t('browseCharacters.title')` in `text-white font-bold text-base`
- Subtitle: `t('browseCharacters.subtitle')` in `text-gray-400 text-sm mb-3`
- Character row: `flex gap-4 overflow-x-auto scrollbar-hide pb-2` container with `relative` wrapper
- Each character: a Link to `/user/chat/${character.id}` with:
  - `flex-shrink-0 flex flex-col items-center gap-1.5 w-16` container
  - Circular avatar: `w-14 h-14 rounded-full overflow-hidden border-2 border-gray-700` with `<img>` using `character.thumbnailUrl || character.imageUrl`, `object-cover` class
  - Name: `text-white text-xs text-center truncate w-full`
- Use all characters (the existing `characters` state), not filtered
- Right scroll arrow button: Absolutely positioned at right edge of the scroll container, a white circle (`w-8 h-8 rounded-full bg-white/90 shadow-lg`) with `>` chevron SVG icon (text-gray-700). On click, scroll the container right by ~200px with smooth behavior. Use a ref for the scroll container.
- Add the scroll ref (e.g. `browseScrollRef`) using `useRef<HTMLDivElement>(null)` — add to existing imports (useRef is NOT currently imported, needs to be added to the import from 'react')
- Add `useRef` to the existing React import: `import { useEffect, useState, useMemo, useRef } from 'react';`
- Only render when `!loading && characters.length > 0`
- Hide the scrollbar using the existing `scrollbar-hide` utility class

The section structure:
```
<div className="max-w-7xl mx-auto px-4 mb-6">  {/* outer wrapper */}
  <div className="bg-gray-900 rounded-xl py-5 px-4">  {/* dark card */}
    <h2>title</h2>
    <p>subtitle</p>
    <div className="relative">  {/* scroll wrapper */}
      <div ref={browseScrollRef} className="flex gap-4 ...">  {/* scroll container */}
        {characters.map(c => (
          <Link ...>avatar + name</Link>
        ))}
      </div>
      <button ...>chevron</button>  {/* scroll right button */}
    </div>
  </div>
</div>
```
  </action>
  <verify>
    <automated>cd /Users/kimurahotaka/Documents/sekai-chat-front-mockup && npx next build 2>&1 | tail -5</automated>
  </verify>
  <done>
    - Dark-background "Browse Characters" section visible between FeaturedCarousel and Recent Chats
    - Circular avatars for all characters in horizontal scroll
    - Each avatar links to /user/chat/[id]
    - Right scroll button functional
    - i18n works for both ja and en locales
    - Build succeeds with no errors
  </done>
</task>

</tasks>

<verification>
- `npx next build` completes without errors
- The browseCharacters section renders between FeaturedCarousel and Recent Chats in the JSX
- i18n keys exist for both ja and en
- All character avatars are wrapped in Link to /user/chat/[id]
</verification>

<success_criteria>
- Dark-background section with circular character avatars appears on TOP page
- Horizontal scroll with right-arrow button works
- Tapping avatar navigates to chat page
- Bilingual title/subtitle renders correctly
- No build errors
</success_criteria>

<output>
After completion, create `.planning/quick/8-top/8-SUMMARY.md`
</output>
