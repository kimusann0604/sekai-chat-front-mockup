# Codebase Structure

**Analysis Date:** 2026-03-10

## Directory Layout

```
sekai-chat-front-mockup/
├── src/
│   ├── app/                        # Next.js App Router pages (file-system routing)
│   │   ├── layout.tsx              # Root layout — wraps all pages
│   │   ├── page.tsx                # Landing page "/"
│   │   ├── creator/
│   │   │   ├── page.tsx            # Creator dashboard "/creator"
│   │   │   ├── upload/
│   │   │   │   └── page.tsx        # Create new character "/creator/upload"
│   │   │   ├── edit/[id]/
│   │   │   │   └── page.tsx        # Edit character "/creator/edit/:id"
│   │   │   └── preview/[id]/
│   │   │       └── page.tsx        # Preview character "/creator/preview/:id"
│   │   └── user/
│   │       ├── page.tsx            # Character selection "/user"
│   │       └── chat/[id]/
│   │           └── page.tsx        # Chat screen "/user/chat/:id"
│   ├── components/                 # Shared React components
│   │   ├── CharacterAnimation.tsx  # Animated character display (sway, blink, talk)
│   │   ├── CharacterCard.tsx       # Character card — creator and user modes
│   │   ├── ChatInterface.tsx       # Full chat UI with message list and input
│   │   ├── CreatorForm.tsx         # Character creation/edit form
│   │   └── LanguageSwitcher.tsx    # JA/EN toggle button
│   ├── lib/                        # Utilities and data layer
│   │   ├── api.ts                  # Character types, in-memory store, API facade
│   │   └── i18n.ts                 # useI18n hook, translation strings
│   └── styles/
│       └── globals.css             # Tailwind base, component utilities, animations
├── public/
│   └── characters/
│       └── sample1.gif             # Sample character image asset
├── .planning/                      # Project planning docs (not shipped)
│   ├── codebase/                   # Auto-generated codebase analysis
│   ├── research/                   # Research findings
│   ├── PROJECT.md
│   ├── REQUIREMENTS.md
│   ├── ROADMAP.md
│   └── STATE.md
├── Dockerfile                      # Container definition
├── next.config.js                  # Next.js config (image domains, strict mode)
├── tailwind.config.js              # Tailwind theme and content paths
├── tsconfig.json                   # TypeScript config (strict, @/* path alias)
├── postcss.config.js               # PostCSS for Tailwind
└── package.json                    # Dependencies and npm scripts
```

## Directory Purposes

**`src/app/`:**
- Purpose: All routable pages using Next.js App Router file-system conventions
- Contains: `page.tsx` files, route segments, dynamic `[id]` folders
- Key files: `src/app/layout.tsx` (root), `src/app/page.tsx` (landing)

**`src/components/`:**
- Purpose: Shared presentation components used across multiple pages
- Contains: Self-contained `.tsx` files, all marked `'use client'`
- Key files: `src/components/ChatInterface.tsx` (most complex), `src/components/CharacterCard.tsx` (dual-mode)

**`src/lib/`:**
- Purpose: Non-UI logic — data access and i18n
- Contains: `api.ts` exports the `Character` interface, `Conversation` interface, and `api` object; `i18n.ts` exports the `useI18n` hook and `Locale` type
- Key files: `src/lib/api.ts`, `src/lib/i18n.ts`

**`src/styles/`:**
- Purpose: Global stylesheet imported once at root layout
- Contains: Tailwind directives, CSS custom properties (design tokens), reusable component class definitions (`.btn-gradient`, `.card`, `.input-field`, etc.), character animation keyframes

**`public/characters/`:**
- Purpose: Static character image assets served at `/characters/<filename>`
- Contains: GIF/PNG/JPG character images referenced by `Character.imageUrl`
- Generated: No — manually added
- Committed: Yes

## Key File Locations

**Entry Points:**
- `src/app/layout.tsx`: Root HTML shell, global CSS import
- `src/app/page.tsx`: Landing screen with role-selection routing

**Configuration:**
- `next.config.js`: Next.js settings — image domains, React strict mode
- `tsconfig.json`: TypeScript strict mode, `@/*` path alias mapping to `./src/*`
- `tailwind.config.js`: Tailwind content glob, custom theme tokens

**Core Logic:**
- `src/lib/api.ts`: All data types, mock data seed, CRUD methods, conversation/response logic
- `src/lib/i18n.ts`: Translation strings (JA + EN), `useI18n` hook implementation

**Testing:**
- Not present — no test files or test runner configured

## Naming Conventions

**Files:**
- Page files: always named `page.tsx` (Next.js App Router convention)
- Component files: PascalCase matching the exported component name — e.g., `CharacterCard.tsx`, `ChatInterface.tsx`
- Library files: camelCase — e.g., `api.ts`, `i18n.ts`
- Style files: `globals.css` (single global file)

**Directories:**
- Route segments: lowercase, matching URL path — e.g., `creator/`, `user/`, `upload/`
- Dynamic segments: bracket notation — e.g., `[id]/`
- Feature grouping: role-based — `creator/` for creator flows, `user/` for user flows

**Exports:**
- Components: single default export per file matching filename
- Library: named exports for types/interfaces, single named `api` object, single named `useI18n` hook

## Where to Add New Code

**New page/route:**
- Create directory under `src/app/` following the URL path
- Add `page.tsx` with `'use client'` directive
- Import `useI18n` from `@/lib/i18n` and `api` from `@/lib/api`
- Example path for a new settings page: `src/app/settings/page.tsx`

**New shared component:**
- Add `PascalCase.tsx` to `src/components/`
- Mark with `'use client'` at top
- Accept translation function `t: (key: string) => string` as a prop if i18n is needed
- Example: `src/components/VoicePlayer.tsx`

**New API method or data type:**
- Add interface or method to `src/lib/api.ts`
- Place new interfaces above the `api` object
- Add mock fallback logic in the catch block if adding a new fetch method

**New translation strings:**
- Add keys to both `ja` and `en` objects in `src/lib/i18n.ts`
- Use dot-notation in components: `t('section.key')`

**New character image asset:**
- Place file in `public/characters/`
- Reference as `/characters/<filename>` in `Character.imageUrl`

**New utility/helper:**
- Add to `src/lib/` as a new file if unrelated to API or i18n
- Or add as a named export within existing lib files if closely related

## Special Directories

**`.planning/`:**
- Purpose: Project planning, requirements, roadmap, and auto-generated codebase analysis docs
- Generated: Partially (codebase subdirectory auto-generated by tooling)
- Committed: Yes

**`.next/`:**
- Purpose: Next.js build cache and compiled output
- Generated: Yes — by `next build` / `next dev`
- Committed: No (in `.gitignore`)

**`public/`:**
- Purpose: Static assets served at root URL with no processing
- Generated: No
- Committed: Yes

---

*Structure analysis: 2026-03-10*
