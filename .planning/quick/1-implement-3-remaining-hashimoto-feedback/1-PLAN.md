---
phase: quick-hashimoto-feedback
plan: 1
type: execute
wave: 1
depends_on: []
files_modified:
  - src/components/CreatorForm.tsx
  - src/app/user/chat/[id]/page.tsx
  - src/app/creator/page.tsx
  - src/app/creator/edit/[id]/page.tsx
autonomous: true
requirements: [HASH-THUMB, HASH-COMMENT, HASH-DELETE]
must_haves:
  truths:
    - "Creator form shows a thumbnail upload section below the character images section"
    - "User can type and send comments on the chat page"
    - "Delete button no longer appears on creator dashboard cards"
    - "Edit page has a danger zone section with delete button and modal confirmation"
  artifacts:
    - path: "src/components/CreatorForm.tsx"
      provides: "Thumbnail upload UI section"
      contains: "thumbnailUpload"
    - path: "src/app/user/chat/[id]/page.tsx"
      provides: "Functional comment input with send button and posted comments"
      contains: "commentSend"
    - path: "src/app/creator/page.tsx"
      provides: "Dashboard cards without delete button"
    - path: "src/app/creator/edit/[id]/page.tsx"
      provides: "Danger zone section with delete confirmation modal"
      contains: "dangerZone"
  key_links:
    - from: "src/components/CreatorForm.tsx"
      to: "thumbnailInputRef / handleThumbnailChange"
      via: "onClick triggers hidden input, onChange calls existing handler"
      pattern: "thumbnailInputRef"
    - from: "src/app/creator/edit/[id]/page.tsx"
      to: "api.deleteCharacter"
      via: "modal confirm triggers delete then router.push('/creator')"
      pattern: "api\\.deleteCharacter"
---

<objective>
Implement 3 remaining Hashimoto feedback items: (1) thumbnail upload UI in CreatorForm, (2) functional comment input on chat page, (3) move delete from dashboard cards to edit page danger zone.

Purpose: Complete the final Hashimoto feedback fixes for polish and UX correctness.
Output: Updated CreatorForm.tsx, chat/[id]/page.tsx, creator/page.tsx, creator/edit/[id]/page.tsx
</objective>

<execution_context>
@.planning/quick/1-implement-3-remaining-hashimoto-feedback/1-PLAN.md
</execution_context>

<context>
@src/components/CreatorForm.tsx
@src/app/user/chat/[id]/page.tsx
@src/app/creator/page.tsx
@src/app/creator/edit/[id]/page.tsx
@src/lib/i18n.ts

<interfaces>
From src/components/CreatorForm.tsx (already wired, needs JSX only):
```typescript
// These already exist in the component -- do NOT re-create them:
const [thumbnail, setThumbnail] = useState<string>(initialData?.thumbnailUrl || '');
const thumbnailInputRef = useRef<HTMLInputElement>(null);
const handleThumbnailChange = (e: React.ChangeEvent<HTMLInputElement>) => { ... };
```

From src/lib/api.ts:
```typescript
async deleteCharacter(id: number): Promise<boolean>;
```

i18n keys already available (do NOT add new ones):
- creator.upload.thumbnail, creator.upload.thumbnailHint, creator.upload.thumbnailUpload
- creator.editPage.dangerZone, creator.editPage.dangerDesc, creator.editPage.deleteCharacter
- creator.editPage.deleteConfirmTitle, creator.editPage.deleteConfirmText, creator.editPage.deleteConfirmButton
- user.chat.commentSend, user.chat.commentPlaceholder
- common.cancel
</interfaces>
</context>

<tasks>

<task type="auto">
  <name>Task 1: Add thumbnail upload UI + functional comments + move delete to edit page</name>
  <files>src/components/CreatorForm.tsx, src/app/user/chat/[id]/page.tsx, src/app/creator/page.tsx, src/app/creator/edit/[id]/page.tsx</files>
  <action>
**1. CreatorForm.tsx -- Add thumbnail upload JSX section**

Insert a thumbnail upload section AFTER the closing `</div>` of the left column (the `lg:col-span-2` div, line ~284) and BEFORE the right column (`lg:col-span-3` div, line ~287). Actually, since the thumbnail is logically separate from the multi-image gallery, place it as a new section BELOW the entire 2-column grid (after the closing `</div>` of the `grid grid-cols-1 lg:grid-cols-5` div at line ~465) and ABOVE the submit button (line ~468).

Add this JSX block:

```jsx
{/* Thumbnail upload section */}
<div className="border border-gray-200 rounded-xl p-6 bg-white">
  <label className="block text-sm font-medium text-gray-700 mb-1">
    {t('creator.upload.thumbnail')}
  </label>
  <p className="text-xs text-gray-400 mb-3">{t('creator.upload.thumbnailHint')}</p>

  <div className="flex items-center gap-4">
    {/* Thumbnail preview */}
    {thumbnail ? (
      <div className="relative w-20 h-20 rounded-lg overflow-hidden border border-gray-200 flex-shrink-0 group">
        <img src={thumbnail} alt="Thumbnail" className="w-full h-full object-cover" />
        <button
          type="button"
          onClick={() => setThumbnail('')}
          className="absolute top-0.5 right-0.5 w-5 h-5 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    ) : (
      <div
        onClick={() => thumbnailInputRef.current?.click()}
        className="w-20 h-20 rounded-lg border-2 border-dashed border-gray-300 hover:border-teal-400 cursor-pointer flex items-center justify-center transition-colors"
      >
        <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      </div>
    )}

    {/* Upload button */}
    <button
      type="button"
      onClick={() => thumbnailInputRef.current?.click()}
      className="text-sm text-teal-600 hover:text-teal-700 font-medium transition-colors"
    >
      {t('creator.upload.thumbnailUpload')}
    </button>
  </div>

  {/* Hidden file input for thumbnail */}
  <input
    ref={thumbnailInputRef}
    type="file"
    accept=".png,.jpg,.jpeg,.gif"
    onChange={handleThumbnailChange}
    className="hidden"
  />
</div>
```

**2. src/app/user/chat/[id]/page.tsx -- Make comment input functional**

Add local state for comments near the other social feature states (around line 21):
```typescript
const [commentText, setCommentText] = useState('');
const [postedComments, setPostedComments] = useState<string[]>([]);
```

Replace the comment section content (lines 136-151, inside the `showCommentSection && (...)` block). The new content should:
- Show `character.commentPreview` if it exists (same as now)
- Show any `postedComments` as additional comment bubbles, each in a `bg-teal-50` rounded-lg p-3 with text-sm
- Replace the `readOnly` input with a flex row containing:
  - An `<input>` (NOT readOnly) bound to `commentText` with `onChange` and `onKeyDown` (Enter to send)
  - A send button (teal bg, white text) that calls a `handleSendComment` function

Add a `handleSendComment` function:
```typescript
const handleSendComment = () => {
  const trimmed = commentText.trim();
  if (!trimmed) return;
  setPostedComments(prev => [...prev, trimmed]);
  setCommentText('');
};
```

The send button should use `t('user.chat.commentSend')` as text. Disable it when `commentText.trim()` is empty.

**3. src/app/creator/page.tsx -- Remove delete button from dashboard cards**

Delete the entire delete button block (lines 373-388): the `{/* Delete icon (small, top-right) */}` button element. This removes the trash icon from the card header area.

**4. src/app/creator/edit/[id]/page.tsx -- Add danger zone section with modal**

Add a `showDeleteModal` state: `const [showDeleteModal, setShowDeleteModal] = useState(false);`

Add the `api` import if not already present (it IS already imported on line 7).

After the `</div>` that closes the `card p-8` div (line 74), add a danger zone section:

```jsx
{/* Danger Zone */}
<div className="mt-8 border border-red-200 rounded-xl p-6 bg-red-50/50">
  <h3 className="text-lg font-bold text-red-700 mb-1">{t('creator.editPage.dangerZone')}</h3>
  <p className="text-sm text-gray-600 mb-4">{t('creator.editPage.dangerDesc')}</p>
  <button
    type="button"
    onClick={() => setShowDeleteModal(true)}
    className="px-4 py-2 rounded-lg border border-red-300 text-red-600 hover:bg-red-100 hover:border-red-400 text-sm font-medium transition-colors"
  >
    {t('creator.editPage.deleteCharacter')}
  </button>
</div>
```

After the closing `</main>` tag, add a delete confirmation modal:

```jsx
{/* Delete confirmation modal */}
{showDeleteModal && (
  <div
    className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center"
    onClick={(e) => { if (e.target === e.currentTarget) setShowDeleteModal(false); }}
  >
    <div className="bg-white rounded-2xl max-w-sm w-full mx-4 p-6 shadow-2xl">
      <div className="text-center mb-4">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-red-100 mb-3">
          <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-gray-900">{t('creator.editPage.deleteConfirmTitle')}</h3>
        <p className="text-sm text-gray-600 mt-2">{t('creator.editPage.deleteConfirmText')}</p>
      </div>
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => setShowDeleteModal(false)}
          className="flex-1 py-2.5 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50 text-sm font-medium transition-colors"
        >
          {t('common.cancel')}
        </button>
        <button
          type="button"
          onClick={async () => {
            await api.deleteCharacter(id);
            router.push('/creator');
          }}
          className="flex-1 py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-medium transition-colors"
        >
          {t('creator.editPage.deleteConfirmButton')}
        </button>
      </div>
    </div>
  </div>
)}
```

Note: The modal must be placed inside the outer `<div className="min-h-screen bg-gray-50">` wrapper, after `</main>`.
  </action>
  <verify>
    <automated>cd /Users/kimurahotaka/Documents/sekai-chat-front-mockup && npx next build 2>&1 | tail -20</automated>
  </verify>
  <done>
    - CreatorForm shows thumbnail upload section (preview + select button + hidden input) below the 2-column grid and above submit
    - Chat page comment input is not readOnly, has local state, send button, and posted comments render as bubbles
    - Creator dashboard cards no longer have delete button
    - Edit page has red-bordered danger zone section with delete button that opens a modal with cancel/confirm actions
  </done>
</task>

</tasks>

<verification>
- `npx next build` completes without errors
- Visit /creator/upload -- thumbnail section visible below form grid with upload button
- Visit /user/chat/1 -- click comment icon, type text, send button enabled, click send, comment appears
- Visit /creator -- no trash icon on character cards
- Visit /creator/edit/1 -- danger zone section at bottom, click delete opens modal, cancel dismisses, confirm deletes and redirects
</verification>

<success_criteria>
- All 4 files modified without build errors
- Thumbnail upload UI wired to existing state/handler
- Comment input is interactive (type, send, see posted comments)
- Delete moved from dashboard cards to edit page with modal confirmation
</success_criteria>

<output>
After completion, create `.planning/quick/1-implement-3-remaining-hashimoto-feedback/1-SUMMARY.md`
</output>
