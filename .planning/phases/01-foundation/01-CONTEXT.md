# Phase 1: Foundation - Context

**Gathered:** 2026-03-10
**Status:** Ready for planning

<domain>
## Phase Boundary

Every screen in the app renders with a consistent dark theme, adapts to desktop and mobile viewports, uses real character images, and blocks underage access. This phase establishes the visual foundation and responsive infrastructure that all subsequent phases build on.

</domain>

<decisions>
## Implementation Decisions

### Dark Theme Color System
- Base background: dark gray (#1a1a2e ~ #2d2d44) — OnlyFans-style, not pure black
- Accent colors: keep existing pink (#FF6B9D) as main CTA and teal (#14B8A6) as sub-accent — both pop well on dark backgrounds
- Text color: off-white (#E5E7EB ~ #F3F4F6) — easy on the eyes, balanced contrast
- Card boundaries: subtle gray borders (not background-color differentiation) — clean separation like OnlyFans
- Existing CSS component classes (`.card`, `.btn-gradient`, `.btn-outline`, `.input-field`, `.textarea-field`) must be rewritten for dark theme
- CSS custom properties in `:root` must be updated to dark palette
- `body` class changed from `bg-white` to dark background

### Age Verification Gate
- Full-screen block — no content visible behind the gate
- Simple button method: "はい、18歳以上です" / "いいえ" buttons
- Gate content: site logo + warning text ("このサイトは18歳以上向けです") + yes/no buttons — DLsite/Pornhub standard layout
- Persistence: localStorage — once confirmed, skip on subsequent visits in same browser
- "いいえ" button redirects away from the site (e.g., Google)

### Character Assets
- User will provide actual character images at a later date
- For now, proceed with existing `public/characters/sample1.gif` as placeholder
- Support mixed formats: PNG, GIF, JPG — code should handle all three
- Images can be swapped in later without code changes (referenced by path in data)

### Responsive Strategy
- Mobile-first approach — design for mobile, scale up to desktop
- Mobile navigation: bottom tab bar (app-like, thumb-friendly)
- Desktop navigation: top navbar or sidebar (decided in Phase 2 when global nav is built)
- Primary breakpoint: 768px (Tailwind `md`) — below is mobile, above is desktop
- Content max-width: 1280px (`max-w-7xl`) on desktop
- Both 375px (mobile) and 1440px (desktop) must render without horizontal scroll or broken layout

### Claude's Discretion
- Exact dark gray hex values within the #1a1a2e ~ #2d2d44 range
- Loading skeleton design for Phase 1 placeholder screens
- Exact spacing, padding, and typography scale
- Character animation CSS adjustments for dark theme
- Age gate transition animation (fade in/out)
- Bottom tab bar icon choices and styling

</decisions>

<specifics>
## Specific Ideas

- Dark theme should feel like OnlyFans creator pages — sophisticated dark, not gamer/neon
- Age gate should feel like DLsite's age verification — professional, not scary
- Bottom tab bar for mobile is an important UX decision — the app should feel native, not like a website
- Character images will be provided by the user — the system should make it trivially easy to swap them in (just drop files in `public/characters/`)

</specifics>

<code_context>
## Existing Code Insights

### Reusable Assets
- `CharacterAnimation.tsx`: Has sway/blink/talk CSS animations — needs dark theme color adjustment
- `CharacterCard.tsx`: Dual-mode (creator/user) card — needs dark theme restyling
- `ChatInterface.tsx`: Full chat UI — will need dark theme in Phase 5, but foundation colors apply
- `CreatorForm.tsx`: Form component — dark theme inputs needed
- CSS component classes (`.btn-gradient`, `.card`, `.input-field`, etc.): Must be rewritten for dark palette
- Framer Motion (^11.0.0): Installed but unused — available for age gate animations

### Established Patterns
- `'use client'` on all interactive components
- `useI18n` hook for all text — age gate text should use this pattern
- `@/*` path alias for imports
- CSS custom properties in `:root` + Tailwind custom tokens — both need dark theme values
- Data fetching via `src/lib/api.ts` with mock fallback

### Integration Points
- `src/app/layout.tsx`: Root layout — dark theme body class and age gate wrapper go here
- `src/styles/globals.css`: All CSS custom properties and component classes live here
- `tailwind.config.js`: Custom color tokens need dark theme additions
- `public/characters/`: Character image directory
- `src/lib/i18n.ts`: Age gate translation strings need to be added here

</code_context>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope

</deferred>

---

*Phase: 01-foundation*
*Context gathered: 2026-03-10*
