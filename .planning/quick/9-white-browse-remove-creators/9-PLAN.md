---
phase: quick-9
plan: 1
type: execute
wave: 1
depends_on: []
files_modified: [src/app/page.tsx]
autonomous: true
requirements: [QUICK-9]

must_haves:
  truths:
    - "Featured Creators Ranking section is no longer visible on TOP page"
    - "Browse Characters avatar row appears between Recent Chats and Genre tabs with white/light styling"
    - "Browse Characters section no longer has dark bg-gray-900 background"
    - "rankedCreators useMemo block no longer exists in source"
  artifacts:
    - path: "src/app/page.tsx"
      provides: "Updated TOP page layout"
      contains: "browseScrollRef"
  key_links:
    - from: "Browse Characters section"
      to: "/user/chat/{id}"
      via: "Link component on each avatar"
      pattern: "href=.*user/chat"
---

<objective>
Remove the "Featured Creators Ranking" section and restyle the "Browse Characters" avatar row from dark to white theme, repositioning it after Recent Chats and before Genre tabs.

Purpose: Simplify TOP page layout by removing creator ranking and making the browse characters row consistent with the white/light design language.
Output: Updated src/app/page.tsx with cleaner section ordering.
</objective>

<execution_context>
@/Users/kimurahotaka/.claude/get-shit-done/workflows/execute-plan.md
@/Users/kimurahotaka/.claude/get-shit-done/templates/summary.md
</execution_context>

<context>
@src/app/page.tsx
</context>

<tasks>

<task type="auto">
  <name>Task 1: Remove creators ranking, restyle and reposition browse characters</name>
  <files>src/app/page.tsx</files>
  <action>
Make the following changes to src/app/page.tsx:

1. **Delete the "Browse Characters Section" (L245-286)** -- the entire `{!loading && characters.length > 0 && (` block with `bg-gray-900 rounded-xl` container that renders browseScrollRef avatars.

2. **Delete the "Featured Creators Ranking" section (L325-388)** -- the entire `{!loading && rankedCreators.length > 0 && (` block that renders ranked creator cards with medals/hearts.

3. **Delete the `rankedCreators` useMemo block (L181-208)** -- the entire `const rankedCreators = useMemo(() => { ... }, [characters]);` block that aggregates creator stats. This variable is no longer referenced after removing the ranking section.

4. **Insert a new white-themed "Browse Characters" section AFTER the Recent Chats section (after L323) and BEFORE the Genre tabs section (currently L390)**. The new section should be:

```jsx
{/* Browse Characters */}
{!loading && characters.length > 0 && (
  <div className="max-w-7xl mx-auto px-4 mb-6">
    <h2 className="text-sm font-semibold text-gray-700">{t('browseCharacters.title')}</h2>
    <p className="text-gray-500 text-xs mb-3">{t('browseCharacters.subtitle')}</p>
    <div className="relative">
      <div
        ref={browseScrollRef}
        className="flex gap-4 overflow-x-auto scrollbar-hide pb-2"
      >
        {characters.map((character) => (
          <Link
            key={character.id}
            href={`/user/chat/${character.id}`}
            className="flex-shrink-0 flex flex-col items-center gap-1.5 w-16"
          >
            <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-gray-200">
              <img
                src={character.thumbnailUrl || character.imageUrl}
                alt={character.name}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-gray-900 text-xs text-center truncate w-full">{character.name}</span>
          </Link>
        ))}
      </div>
      <button
        onClick={() => {
          browseScrollRef.current?.scrollBy({ left: 200, behavior: 'smooth' });
        }}
        className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 shadow-lg flex items-center justify-center"
      >
        <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  </div>
)}
```

Key style changes from the old dark version:
- Container: no `bg-gray-900 rounded-xl py-5 px-4` wrapper -- just `max-w-7xl mx-auto px-4 mb-6` (matches Recent Chats section pattern)
- Title: `text-sm font-semibold text-gray-700` (was `text-white font-bold text-base`)
- Subtitle: `text-gray-500 text-xs mb-3` (was `text-gray-400 text-sm mb-3`)
- Avatar border: `border-gray-200` (was `border-gray-700`)
- Character name: `text-gray-900 text-xs` (was `text-white text-xs`)
- Scroll button: unchanged (`bg-white/90 shadow-lg`)
- browseScrollRef and Link behavior: unchanged

5. **Keep i18n keys as-is** -- do not remove browseCharacters.title, browseCharacters.subtitle, creators.rankingTitle, etc. from i18n.ts. Only page.tsx is modified.

Final section order in the returned JSX should be:
1. Featured carousel
2. Recent Chats
3. Browse Characters (white theme, NEW position)
4. Genre tabs
5. Search/filter/sort controls
6. Character grid
  </action>
  <verify>
    <automated>cd /Users/kimurahotaka/Documents/sekai-chat-front-mockup && npx next lint --file src/app/page.tsx 2>&1 | head -20</automated>
  </verify>
  <done>
- Featured Creators Ranking section completely removed from page.tsx
- rankedCreators useMemo block completely removed from page.tsx
- Browse Characters section now appears between Recent Chats and Genre tabs
- Browse Characters uses white/light styling (text-gray-700 title, text-gray-900 names, border-gray-200 avatars, no dark background)
- browseScrollRef horizontal scroll and Link navigation preserved
- No TypeScript errors
  </done>
</task>

</tasks>

<verification>
- `grep -c 'rankedCreators' src/app/page.tsx` returns 0
- `grep -c 'rankingTitle' src/app/page.tsx` returns 0
- `grep -c 'bg-gray-900' src/app/page.tsx` returns 0
- `grep -c 'browseScrollRef' src/app/page.tsx` returns at least 2 (ref declaration + usage)
- `grep -c 'border-gray-200' src/app/page.tsx` confirms new white avatar border
- Section order verified: Featured carousel -> Recent Chats -> Browse Characters -> Genre tabs
</verification>

<success_criteria>
TOP page renders without the creator ranking section, browse characters row uses white/light theme consistent with surrounding sections, and appears in correct position between Recent Chats and Genre tabs.
</success_criteria>

<output>
After completion, create `.planning/quick/9-white-browse-remove-creators/9-SUMMARY.md`
</output>
