# Architecture

**Analysis Date:** 2026-03-10

## Pattern Overview

**Overall:** Single-Page Application (SPA) with Next.js App Router — client-side rendered pages backed by an in-memory mock data layer with an optional real API fallback.

**Key Characteristics:**
- All pages use `'use client'` — there are no server components in the current codebase
- Data layer (`src/lib/api.ts`) is a module-level in-memory store that doubles as a fetch-with-fallback wrapper
- i18n state (`src/lib/i18n.ts`) is managed via a React hook using `useState`, meaning locale resets on navigation
- No global state management library — state is local to each page component and passed down via props
- Two discrete user roles drive the routing split: **Creator** (`/creator/*`) and **User** (`/user/*`)

## Layers

**Pages (Route Layer):**
- Purpose: Owns route-level state, loads data on mount, and composes UI from components
- Location: `src/app/`
- Contains: `page.tsx` files per route — one per screen
- Depends on: `src/lib/api.ts`, `src/lib/i18n.ts`, `src/components/`
- Used by: Next.js router (file-system routing)

**Components (Presentation Layer):**
- Purpose: Reusable UI units; receive all data and callbacks as props
- Location: `src/components/`
- Contains: React components for shared UI (chat, cards, forms, animations, language toggle)
- Depends on: `src/lib/api.ts` (for TypeScript types only in most cases), `src/lib/i18n.ts` (for `Locale` type)
- Used by: Pages in `src/app/`

**Library (Data & Utilities Layer):**
- Purpose: API abstraction and i18n logic
- Location: `src/lib/`
- Contains: `api.ts` (data types, mock store, fetch wrappers), `i18n.ts` (translation hook)
- Depends on: Nothing internal
- Used by: Pages and some components

**Styles (Global CSS Layer):**
- Purpose: Tailwind base, reusable CSS component classes, CSS custom properties, character animations
- Location: `src/styles/globals.css`
- Contains: Design tokens as CSS variables, Tailwind `@layer components` utility classes, keyframe animations
- Depends on: Nothing
- Used by: `src/app/layout.tsx` (imported once at root)

## Data Flow

**Creator: Creating a character:**
1. User navigates to `/creator/upload` — `UploadPage` renders `CreatorForm`
2. `CreatorForm` manages local form state via `useState`; on submit, calls `onSubmit` callback
3. `UploadPage.handleSubmit` calls `api.createCharacter(data)` which pushes to the module-level `characters` array
4. Router navigates back to `/creator` (dashboard)
5. `CreatorDashboard` re-mounts, calls `api.getAllCharacters()`, renders updated list via `CharacterCard`

**Creator: Edit flow:**
1. `/creator/edit/[id]` fetches character via `api.getCharacter(id)` on mount
2. Pre-populates `CreatorForm` with `initialData`
3. On submit, calls `api.updateCharacter(id, data)` which mutates the in-memory array
4. Preview page (`/creator/preview/[id]`) loads the same character and renders `ChatInterface` for testing
5. Publish button calls `api.publishCharacter(id)` (sets `isPublished: true`)

**User: Chat flow:**
1. `/user` page calls `api.getCharacters()` (published only), renders `CharacterCard` list
2. User clicks "Start Chat" — navigates to `/user/chat/[id]`
3. `ChatPage` fetches character by ID, renders `ChatInterface`
4. `ChatInterface` displays a greeting on mount, then each user message triggers `api.getResponse(id, input, locale)`
5. Response is a keyword-matched reply from static `conversations` map, or a random default
6. Web Speech API (`SpeechSynthesisUtterance`) speaks the response; `CharacterAnimation` animates with `isTalking` state

**State Management:**
- No global store. Locale state lives inside `useI18n()` hook instances per page — it does not persist across navigation.
- Character data persists only as long as the module is loaded (module-level `let characters` array in `api.ts`); resets on full page reload.
- Chat message history is local to `ChatInterface` component state — lost on unmount.

## Key Abstractions

**`Character` interface:**
- Purpose: Core domain model for all character data
- Examples: `src/lib/api.ts` (lines 3–14)
- Pattern: Plain TypeScript interface; passed as props throughout the component tree

**`api` object:**
- Purpose: Single facade for all data operations — tries real HTTP first, falls back to in-memory mock
- Examples: `src/lib/api.ts` (line 86+)
- Pattern: Object literal with async methods; fetch-with-catch fallback pattern

**`useI18n()` hook:**
- Purpose: Provides `locale`, `toggleLocale`, and `t(key)` translation function to any component
- Examples: `src/lib/i18n.ts`
- Pattern: Custom React hook returning state + callback; `t()` uses dot-notation key traversal over a nested `translations` object

**`ChatInterface` component:**
- Purpose: Shared chat UI used in both the User chat view and Creator preview
- Examples: `src/components/ChatInterface.tsx`
- Pattern: Self-contained component that owns message list state and calls `api.getResponse()` directly; accepts `character`, `locale`, `onToggleLocale`, and `t` props

**`CharacterCard` component:**
- Purpose: Dual-mode card rendering a character — adapts based on `mode: 'creator' | 'user'` prop
- Examples: `src/components/CharacterCard.tsx`
- Pattern: Conditional rendering inside single component rather than two separate components

## Entry Points

**Root Layout:**
- Location: `src/app/layout.tsx`
- Triggers: All route navigation — wraps every page
- Responsibilities: Sets HTML lang attribute, imports global CSS, defines page `<title>`

**Landing Page:**
- Location: `src/app/page.tsx`
- Triggers: Browser visit to `/`
- Responsibilities: Role selection — routes users to `/creator` or `/user`

**Creator Dashboard:**
- Location: `src/app/creator/page.tsx`
- Triggers: Navigation to `/creator`
- Responsibilities: Loads all characters, renders management grid, handles delete

**User Character Select:**
- Location: `src/app/user/page.tsx`
- Triggers: Navigation to `/user`
- Responsibilities: Loads published characters, renders selection grid

## Error Handling

**Strategy:** Minimal — errors are silently swallowed in the API layer; missing entities show static fallback text in the UI.

**Patterns:**
- `api` methods wrap `fetch` calls in `try/catch` with empty catch blocks; any network failure silently falls back to in-memory data
- Character not found renders `<p className="text-gray-500">Character not found</p>` inline — no error boundary
- No toast notifications or user-visible error states for CRUD failures
- File size validation in `CreatorForm` uses `alert()` (browser dialog)

## Cross-Cutting Concerns

**Logging:** None — no logging library or `console.*` calls in production paths.

**Validation:** Client-side only. `CreatorForm` enforces `required` on character name and uses `maxLength={500}` on profile. Image size checked with `file.size > 5MB` guard. No server-side validation.

**Authentication:** Not implemented. No auth guards on any route. Any visitor can access creator or user flows.

---

*Architecture analysis: 2026-03-10*
