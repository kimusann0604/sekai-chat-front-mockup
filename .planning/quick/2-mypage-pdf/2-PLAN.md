---
phase: quick
plan: 2
type: execute
wave: 1
depends_on: []
files_modified:
  - src/lib/api.ts
  - src/lib/i18n.ts
  - src/components/CreatorForm.tsx
autonomous: true
requirements: [QUICK-2]

must_haves:
  truths:
    - "Creator can see a PDF upload section in the character creation form"
    - "Creator can select PDF files from file picker"
    - "Creator can see uploaded PDF file names listed with remove buttons"
    - "PDF upload section appears below the image upload area in the left column"
  artifacts:
    - path: "src/lib/api.ts"
      provides: "pdfUrls field on Character interface"
      contains: "pdfUrls"
    - path: "src/lib/i18n.ts"
      provides: "Japanese and English i18n strings for PDF upload"
      contains: "pdfUpload"
    - path: "src/components/CreatorForm.tsx"
      provides: "PDF upload UI with state, handlers, and file list"
      contains: "pdfInputRef"
  key_links:
    - from: "src/components/CreatorForm.tsx"
      to: "src/lib/api.ts"
      via: "Character type import includes pdfUrls"
      pattern: "pdfUrls"
    - from: "src/components/CreatorForm.tsx"
      to: "src/lib/i18n.ts"
      via: "t() calls for PDF upload strings"
      pattern: "creator\\.upload\\.pdf"
---

<objective>
Add PDF upload functionality to CreatorForm for character setting documents and worldbuilding materials.

Purpose: Allow creators to attach PDF files (setting resources, lore documents) when creating or editing characters.
Output: CreatorForm with PDF upload section below the image upload grid in the left column.
</objective>

<execution_context>
@/Users/kimurahotaka/.claude/get-shit-done/workflows/execute-plan.md
@/Users/kimurahotaka/.claude/get-shit-done/templates/summary.md
</execution_context>

<context>
@src/components/CreatorForm.tsx
@src/lib/api.ts
@src/lib/i18n.ts

<interfaces>
<!-- Key types and contracts the executor needs. -->

From src/lib/api.ts:
```typescript
export interface Character {
  id: number;
  name: string;
  profile: string;
  personality: string;
  voiceSetting: 'male' | 'female' | 'neutral';
  extendedSettings?: string;
  imageUrl: string;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
  tagline?: string;
  tags?: string[];
  priceType?: 'free' | 'paid';
  price?: number;
  thumbnailUrl?: string;
  // ... other optional fields
}
```

From src/components/CreatorForm.tsx:
```typescript
interface CreatorFormProps {
  initialData?: Character;
  onSubmit: (data: Omit<Character, 'id' | 'createdAt' | 'updatedAt'>) => void;
  t: (key: string) => string;
  submitLabel?: string;
  locale?: Locale;
}
```

Existing patterns to follow:
- Image upload uses: `useRef<HTMLInputElement>`, `useState<string[]>`, hidden `<input type="file">`, click handler on styled div
- Thumbnail upload uses same pattern but single file
- Constants: `MAX_FILE_SIZE = 5 * 1024 * 1024`, `ACCEPTED_TYPES = ['image/png', ...]`
- File validation: type check + size check before processing
- `URL.createObjectURL(file)` for previews (images) -- for PDFs, store file name instead
</interfaces>
</context>

<tasks>

<task type="auto">
  <name>Task 1: Add Character.pdfUrls field and i18n strings</name>
  <files>src/lib/api.ts, src/lib/i18n.ts</files>
  <action>
1. In `src/lib/api.ts`, add an optional `pdfUrls?: string[]` field to the `Character` interface, placed after `thumbnailUrl?`. This field stores URLs/names of uploaded PDF documents.

2. In `src/lib/i18n.ts`, add PDF upload i18n strings under `creator.upload` namespace in both `ja` and `en` objects:

Japanese (`ja.creator.upload`):
```
pdfUpload: 'PDF資料',
pdfUploadHint: '設定資料・世界観ドキュメント（PDF, 各10MB以下・最大3ファイル）',
pdfAdd: 'PDFを追加',
pdfDragDrop: 'ドラッグ&ドロップまたはクリックしてPDFを選択',
pdfMaxFiles: '最大3ファイルまで',
```

English (`en.creator.upload`):
```
pdfUpload: 'PDF Documents',
pdfUploadHint: 'Setting materials & worldbuilding docs (PDF, max 10MB each, up to 3 files)',
pdfAdd: 'Add PDF',
pdfDragDrop: 'Drag & drop or click to select PDF files',
pdfMaxFiles: 'Up to 3 files',
```
  </action>
  <verify>
    <automated>cd /Users/kimurahotaka/Documents/sekai-chat-front-mockup && npx tsc --noEmit 2>&1 | head -30</automated>
  </verify>
  <done>Character interface has pdfUrls field; both ja and en translations include all 5 PDF upload strings under creator.upload namespace</done>
</task>

<task type="auto">
  <name>Task 2: Add PDF upload UI to CreatorForm</name>
  <files>src/components/CreatorForm.tsx</files>
  <action>
Add a PDF upload section to CreatorForm, placed BELOW the existing image upload area within the left column (`lg:col-span-2` div), after the hidden file input for images (line ~283).

**Constants** (add near existing constants at top):
```typescript
const MAX_PDFS = 3;
const MAX_PDF_SIZE = 10 * 1024 * 1024; // 10MB
const ACCEPTED_PDF_TYPES = ['application/pdf'];
```

**State** (add after existing thumbnail state):
```typescript
const [pdfs, setPdfs] = useState<{ name: string; url: string }[]>([]);
const pdfInputRef = useRef<HTMLInputElement>(null);
```

If `initialData?.pdfUrls` exists, initialize pdfs from those URLs (extract filename from URL path).

**Handler** (add after handleThumbnailChange):
```typescript
const handlePdfChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  if (e.target.files) {
    const fileArray = Array.from(e.target.files);
    const validFiles = fileArray.filter(f => {
      if (!ACCEPTED_PDF_TYPES.includes(f.type)) return false;
      if (f.size > MAX_PDF_SIZE) return false;
      return true;
    });
    setPdfs(prev => {
      const remaining = MAX_PDFS - prev.length;
      const toAdd = validFiles.slice(0, remaining);
      return [...prev, ...toAdd.map(f => ({ name: f.name, url: URL.createObjectURL(f) }))];
    });
    e.target.value = '';
  }
};

const removePdf = (index: number) => {
  setPdfs(prev => prev.filter((_, i) => i !== index));
};
```

**Include pdfUrls in handleSubmit**: In the `onSubmit()` call object, add:
```typescript
pdfUrls: pdfs.length > 0 ? pdfs.map(p => p.url) : undefined,
```

**JSX** -- Add below the image upload hidden input (after line ~283), still inside the `lg:col-span-2` div. Render a bordered section matching the thumbnail upload section style:

```jsx
{/* PDF upload section */}
<div className="mt-6 border border-gray-200 rounded-xl p-4 bg-white">
  <label className="block text-sm font-medium text-gray-700 mb-1">
    {t('creator.upload.pdfUpload')}
  </label>
  <p className="text-xs text-gray-400 mb-3">{t('creator.upload.pdfUploadHint')}</p>

  {/* PDF file list */}
  {pdfs.length > 0 && (
    <div className="space-y-2 mb-3">
      {pdfs.map((pdf, index) => (
        <div key={index} className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2 border border-gray-100">
          {/* PDF icon */}
          <svg className="w-5 h-5 text-red-500 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zM14 3.5L18.5 8H14V3.5zM6 20V4h7v5a1 1 0 001 1h5v10H6z"/>
            <text x="7" y="17" fontSize="5" fontWeight="bold" fill="currentColor">PDF</text>
          </svg>
          <span className="text-sm text-gray-700 truncate flex-1">{pdf.name}</span>
          <button
            type="button"
            onClick={() => removePdf(index)}
            className="w-5 h-5 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-colors flex-shrink-0"
          >
            <svg className="w-3 h-3 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      ))}
    </div>
  )}

  {/* Add PDF button / drop zone */}
  {pdfs.length < MAX_PDFS && (
    <div
      onClick={() => pdfInputRef.current?.click()}
      className="border-2 border-dashed border-gray-300 hover:border-teal-400 rounded-lg p-4 text-center cursor-pointer transition-colors"
    >
      <svg className="w-8 h-8 mx-auto text-gray-400 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
      </svg>
      <p className="text-xs text-gray-500">{t('creator.upload.pdfAdd')}</p>
    </div>
  )}

  {/* Hidden PDF file input */}
  <input
    ref={pdfInputRef}
    type="file"
    accept=".pdf"
    multiple
    onChange={handlePdfChange}
    className="hidden"
  />
</div>
```

Use a simple document icon (SVG path) in red-500 to visually distinguish PDFs from images. Each listed PDF shows its filename with a remove (X) button. The add-more dashed box matches the existing image upload add-more pattern.
  </action>
  <verify>
    <automated>cd /Users/kimurahotaka/Documents/sekai-chat-front-mockup && npx tsc --noEmit 2>&1 | head -30 && npx next build 2>&1 | tail -10</automated>
  </verify>
  <done>CreatorForm renders a PDF upload section below images in the left column. Users can click to select PDFs, see file names listed, remove individual PDFs, and pdfUrls is included in the form submission data. Build completes without errors.</done>
</task>

</tasks>

<verification>
1. `npx tsc --noEmit` passes with no type errors
2. `npx next build` completes successfully
3. Visual check: Navigate to /mypage -> My Characters tab -> click "+" to create character -> PDF upload section visible below images in left column
</verification>

<success_criteria>
- Character interface includes optional pdfUrls field
- CreatorForm shows PDF upload section with file picker, file list with names, and remove buttons
- PDF section placed below image upload in left column, styled consistently with thumbnail section
- i18n strings present for both Japanese and English
- Form submission includes pdfUrls in the data payload
- Project builds without errors
</success_criteria>

<output>
After completion, create `.planning/quick/2-mypage-pdf/2-SUMMARY.md`
</output>
