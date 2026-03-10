# Coding Conventions

**Analysis Date:** 2026-03-10

## Naming Patterns

**Files:**
- React components: PascalCase `.tsx` files (e.g., `CharacterCard.tsx`, `ChatInterface.tsx`)
- Page files: lowercase `page.tsx` following Next.js App Router convention
- Library/utility modules: camelCase `.ts` files (e.g., `api.ts`, `i18n.ts`)
- Style files: camelCase `globals.css`

**Functions:**
- React component functions: PascalCase matching the filename (e.g., `function CharacterCard`, `function ChatInterface`)
- Event handlers: `handle` prefix + PascalCase noun/action (e.g., `handleSend`, `handleDelete`, `handleSubmit`, `handleImageChange`, `handlePublish`, `handleKeyDown`)
- Async data loaders inside `useEffect`: named `load` (consistent across all pages)
- Custom hooks: `use` prefix (e.g., `useI18n`)

**Variables:**
- State variables: camelCase noun (e.g., `characters`, `loading`, `isTalking`, `imagePreview`)
- Boolean states: `is`/`has` prefix (e.g., `isBlinking`, `isTalking`, `isPublished`, `loading`)
- Refs: camelCase + `Ref` suffix (e.g., `messagesEndRef`)

**Types:**
- Interfaces for component props: `[ComponentName]Props` suffix (e.g., `CharacterCardProps`, `ChatInterfaceProps`, `CreatorFormProps`, `CharacterAnimationProps`)
- Interfaces for data models: plain noun, exported from `src/lib/api.ts` (e.g., `Character`, `Conversation`)
- Type aliases: PascalCase (e.g., `Locale`, `TranslationValue`)
- Union string literals as types (e.g., `'male' | 'female' | 'neutral'`, `'creator' | 'user'`, `'user' | 'character'`)

## Code Style

**Formatting:**
- No Prettier config present — formatting is unenforced by tooling
- Consistent 2-space indentation used throughout all source files
- Single quotes for strings in TSX/TS; template literals for dynamic strings
- Trailing commas in multi-line objects and arrays

**Linting:**
- No `.eslintrc` config found; `next lint` is available in `package.json` scripts
- TypeScript strict mode enabled (`"strict": true` in `tsconfig.json`)
- `skipLibCheck: true` and `noEmit: true` are set

## TypeScript Strictness

- `strict: true` — all strict checks active (nullability, type narrowing, etc.)
- Explicit return types omitted on component functions (inferred)
- Explicit prop types via `interface` on every component
- Optional fields marked with `?` (e.g., `onDelete?: () => void`, `submitLabel?: string`, `isTalking?: boolean`)
- Type assertions used sparingly: `as 'male' | 'female' | 'neutral'` only in form handlers

## Import Organization

**Order (observed pattern):**
1. React and Next.js core imports (`'use client'` directive first, then `react`, `next/navigation`, `next/link`, `next/image`)
2. Internal lib imports using `@/lib/` alias
3. Internal component imports using `@/components/` alias
4. Relative sibling imports (e.g., `./CharacterAnimation`)

**Path Aliases:**
- `@/*` maps to `./src/*` — used for all cross-directory imports
- Relative imports (`./ComponentName`) used only for imports within `src/components/`

**Example:**
```typescript
'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { useI18n } from '@/lib/i18n';
import { api, Character } from '@/lib/api';
import CreatorForm from '@/components/CreatorForm';
import LanguageSwitcher from '@/components/LanguageSwitcher';
```

## Client Component Directive

- All interactive components and pages declare `'use client';` at the top of the file
- `src/app/layout.tsx` is the only server component (no `'use client'` directive)
- Every file in `src/components/` and all pages with state/hooks use `'use client'`

## Component Design

**Props Pattern:**
- Props interface defined immediately before the component function in the same file
- Props are destructured in the function signature
- Translation function `t: (key: string) => string` is passed as a prop to all components that need localized text (never imported directly)

**Example:**
```typescript
interface CharacterCardProps {
  character: Character;
  mode: 'creator' | 'user';
  onDelete?: () => void;
  t: (key: string) => string;
}

export default function CharacterCard({ character, mode, onDelete, t }: CharacterCardProps) {
```

**Default Exports:**
- All components and pages use `export default function` — no named component exports
- Library items (`api`, `useI18n`, types) use named exports

**State:**
- `useState` for local component state
- `useCallback` for memoizing stable callbacks (used in `useI18n`)
- `useRef` for DOM references (e.g., `messagesEndRef`)
- No global state management — state is passed via props

## Data Fetching Pattern

All pages fetch data with a consistent pattern inside `useEffect`:

```typescript
const [data, setData] = useState<Type[]>([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  const load = async () => {
    const data = await api.someMethod();
    setData(data);
    setLoading(false);
  };
  load();
}, [dependency]);
```

Loading and empty states are rendered inline in JSX with ternary conditions.

## Error Handling

**API Layer (`src/lib/api.ts`):**
- `try/catch` used in async methods that call the real API endpoint
- On network failure, silently falls back to in-memory mock data — no error surfaced to UI
- Pattern:
```typescript
async getCharacters(): Promise<Character[]> {
  try {
    const res = await fetch(`${API_URL}/api/characters`);
    if (res.ok) return res.json();
  } catch {
    // Fallback to mock
  }
  return characters.filter(c => c.isPublished);
},
```

**Component Layer:**
- Not-found states render a simple centered message: `<p className="text-gray-500">Character not found</p>`
- No `try/catch` in component event handlers — errors are not surfaced to users
- No toast or notification system in use
- No error boundaries configured

**Validation:**
- File size validated inline with `alert()` before upload (`CreatorForm.tsx` line 29)
- HTML5 `required` attribute used for required form fields
- `maxLength` attribute for character-limited textareas

## Logging

- No logging framework used
- No `console.log`, `console.warn`, or `console.error` calls in source code
- Errors in API `catch` blocks are silently swallowed

## CSS and Styling

**Approach:** Tailwind CSS utility classes + custom component classes via `@layer components`

**Custom CSS component classes** (defined in `src/styles/globals.css`):
- `.btn-gradient` — primary action button
- `.btn-outline` — secondary/outline button
- `.card` — card container with hover shadow effect
- `.card-gradient` — gradient card header background
- `.input-field` — text input and select elements
- `.textarea-field` — textarea elements
- `.gradient-text` — teal-to-pink gradient text
- `.character-container`, `.character-blink`, `.character-talk` — animation classes

**Custom CSS variables** (defined in `:root`):
- `--primary`, `--primary-light`, `--secondary`, `--secondary-light`, `--teal`, `--background`, `--text-dark`, `--text-light`

**Tailwind custom tokens** (in `tailwind.config.js`):
- Extended `colors.primary`, `colors.secondary`, `colors.teal`
- `backgroundImage.gradient-primary`, `backgroundImage.gradient-card`
- `fontFamily.sans` with Inter as primary
- Custom `animation` and `keyframes`: `blink`, `sway`, `talk`

## Internationalization Pattern

All UI text is managed via the `useI18n` hook from `src/lib/i18n.ts`:

```typescript
const { locale, toggleLocale, t } = useI18n();
// t('creator.upload.name') returns localized string
```

- `t(key)` takes a dot-separated path into the translations object
- Missing keys return the key string itself as fallback
- `locale` is `'ja' | 'en'` — passed as prop to child components
- Translation function `t` is passed as a prop, not imported into child components

## Comments

- Inline section comments used in JSX for structural clarity (e.g., `{/* Header */}`, `{/* Chat Area */}`, `{/* CTA Buttons */}`)
- Code comments used for intent annotation (e.g., `// Fallback to mock`, `// Load initial greeting`, `// Get response`, `// Speak if voice is enabled`)
- No JSDoc/TSDoc on functions or components
- No formal documentation comment style enforced

---

*Convention analysis: 2026-03-10*
