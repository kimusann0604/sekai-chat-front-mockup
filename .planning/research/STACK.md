# Technology Stack

**Project:** Sekai Chat — Frontend Mockup
**Researched:** 2026-03-10
**Mode:** Brownfield (existing Next.js 14 + Tailwind CSS 3 project)

---

## Existing Stack (Do Not Replace)

| Technology | Current Version | Status |
|------------|----------------|--------|
| Next.js | ^14.0.0 | Keep — do NOT upgrade to 15 mid-mockup |
| React | ^18.2.0 | Keep |
| TypeScript | ^5.0.0 | Keep |
| Tailwind CSS | ^3.4.0 | Keep — do NOT upgrade to v4 mid-project |
| framer-motion | ^11.0.0 | Keep, use as primary animation layer |
| Autoprefixer | ^10.4.0 | Keep |

**Decision:** Stay on Next.js 14 + Tailwind v3 for the duration of this mockup. Tailwind v4 introduces CSS-first config (no tailwind.config.js), breaking changes to gradient class names, and arbitrary value syntax — the migration cost outweighs any mockup benefit. The existing config already establishes the design system. Upgrade is a post-launch decision for the real app.

---

## Recommended Stack (Add These)

### UI Component Library

| Technology | Version | Purpose | Confidence |
|------------|---------|---------|-----------|
| shadcn/ui | latest (CLI v4) | Component primitives — dialogs, tabs, badges, tooltips, dropdowns | HIGH |
| Radix UI (via shadcn) | Automatic | Accessibility, keyboard navigation, ARIA | HIGH |
| lucide-react | ^0.577.0 | Icon system — tree-shakable, aligns with shadcn defaults | HIGH |

**Why shadcn/ui:** It generates component source into your repo (you own the code). It is built on Radix UI primitives (full accessibility for free) and uses Tailwind for all styling — zero new CSS paradigm. With an existing Tailwind setup this is drop-in. Shadcn's chart component wraps Recharts with automatic dark mode via CSS variables. The CLI is now at v4 and supports every component including charts.

**Why NOT:** MUI (opinionated design system, fights Tailwind), Chakra UI (separate theming system, unnecessary overhead for a mockup), Ant Design (enterprise aesthetic conflicts with dark adult platform aesthetic).

**Installation:**
```bash
npx shadcn@latest init
npx shadcn@latest add button card badge dialog tabs tooltip
npx shadcn@latest add chart
```

---

### Animation Library

| Technology | Version | Purpose | Confidence |
|------------|---------|---------|-----------|
| framer-motion | ^11.0.0 | Already installed — character animations, page transitions, micro-interactions | HIGH |
| motion (new package name) | 12.x | Optional upgrade path — framer-motion is now `motion`, backward compatible | MEDIUM |

**Why framer-motion (keep existing):** Already in package.json at ^11.0.0. The library was rebranded to `motion` and the new canonical package is `npm install motion`, but `framer-motion` still ships and is at v12.35.2. For this mockup, staying on ^11.0.0 is correct — the existing character animation CSS keyframes and the CharacterAnimation component already work. Add framer-motion `motion` components only for page transitions and entrance animations on new screens.

**Key use cases:**
- `AnimatePresence` + `motion.div` for chat message entrance animations
- `layout` prop for smooth chat list reordering
- `whileHover` / `whileTap` for character cards on the discovery page
- `animate` for loading skeleton pulses on the creator dashboard

**What NOT to use:** CSS-only animations for interactive, stateful transitions. The existing CSS keyframes (`sway`, `blink`, `talk`) are correct for continuous idle animations — keep those. Use framer-motion for event-driven transitions only.

---

### Dashboard Charts

| Technology | Version | Purpose | Confidence |
|------------|---------|---------|-----------|
| shadcn/ui Chart (Recharts) | Recharts ^3.8.0 | KPI dashboard — impressions, conversation counts, earnings | HIGH |

**Why shadcn Chart + Recharts:** shadcn/ui ships a Chart component that wraps Recharts with the project's CSS variable theming baked in. This means dark mode, brand colors, and tooltip styles match the rest of the UI without extra configuration. Recharts at 3.8.0 (latest) is the most downloaded React chart library (~9.5M weekly downloads vs Chart.js's 5.6M). It is SVG-based, composable with JSX, and tree-shakes well.

**Specific chart types needed:**
- `AreaChart` — impressions over time (creator KPI dashboard)
- `BarChart` — conversation counts per character
- `LineChart` — earnings trend

**Why NOT Tremor:** Tremor is built on Recharts but abstracts away the Recharts API, preventing access to lower-level customization. It has 139K weekly downloads vs Recharts' 9.5M — much smaller community. Adding Tremor when shadcn already provides chart primitives on Recharts is redundant.

**Why NOT Chart.js:** Canvas-based (harder to style with CSS variables), React wrapper (react-chartjs-2) is a separate package, not integrated with the shadcn theming system.

**Installation:**
```bash
npx shadcn@latest add chart
npm install recharts
```

---

### File Upload UI

| Technology | Version | Purpose | Confidence |
|------------|---------|---------|-----------|
| react-dropzone | ^15.0.0 | Multi-image upload zone for character sketch uploads | HIGH |

**Why react-dropzone:** The PROJECT.md requirement is "make it immediately obvious that multiple images/sketches can be uploaded." react-dropzone provides the drag-and-drop primitive (11.2KB gzipped) with a hook API, making it trivial to build a custom multi-file upload grid that shows image thumbnails. The UI code stays in your component — react-dropzone handles only the drag event logic.

**Implementation pattern:** Wrap a custom `MultiUploadZone` component around `useDropzone`. Show dropped images as a thumbnail grid with remove buttons. Add a "+" zone overlay that stays visible to encourage adding more images. This pattern matches the multi-upload UI pattern used by OnlyFans and comparable creator platforms.

**Why NOT Uppy:** Uppy solves a different problem — chunked resumable uploads to real backends. For a frontend mockup with no backend, Uppy's plugin system (Transloadit, S3, Companion) is entirely unnecessary overhead.

**Installation:**
```bash
npm install react-dropzone
```

---

### Video / Animation Display

| Technology | Version | Purpose | Confidence |
|------------|---------|---------|-----------|
| HTML5 `<video>` (native) | N/A | Primary character video display — no external library needed for mockup | HIGH |
| react-player | ^3.4.0 | Fallback if external video URLs are used | MEDIUM |

**Why native video:** The PROJECT.md specifies a large video/animation area as the centerpiece. For a frontend mockup showing character video files from `public/`, the native Next.js Image component (already used in CharacterAnimation) and a `<video autoPlay loop muted playsInline>` tag are sufficient. Zero bundle cost. Full control over styling.

**Why NOT react-player as primary:** react-player at 3.4.0 (now maintained by Mux) adds ~70KB when the mockup only needs to play local `.mp4` or `.webm` files sitting in `public/characters/`. Add react-player only if the spec requires embedding YouTube/Vimeo content.

**Character display recommendation:** Replace the current `CharacterAnimation` (static image with CSS animation) with a `<video>` element for characters that have video files, falling back to the current image approach. This directly demonstrates the "moving" character experience the dev agency needs to see.

---

### Theme System (Dark Mode)

| Technology | Version | Purpose | Confidence |
|------------|---------|---------|-----------|
| next-themes | ^0.4.x | Dark mode toggle without flash on hydration | HIGH |
| Tailwind `dark:` variant | Built-in | Class-based dark mode styling | HIGH |

**Why next-themes:** The platform design references (OnlyFans, Pornhub) are dark-theme-first. next-themes integrates with the Next.js App Router (which this project uses), injects a pre-hydration script to prevent flash, and requires only wrapping `layout.tsx` with `ThemeProvider`. shadcn/ui is built to work with next-themes out of the box.

**Configuration:** Set `darkMode: 'class'` in `tailwind.config.js`. This is already partially established by the existing CSS variable system — extend it to add dark variants.

**Installation:**
```bash
npm install next-themes
```

---

### Form Management

| Technology | Version | Purpose | Confidence |
|------------|---------|---------|-----------|
| react-hook-form | ^7.x | Character profile setup form, pricing settings, personality fields | HIGH |
| zod | ^3.x | Schema validation for character creation form fields | HIGH |
| @hookform/resolvers | ^3.x | Connects zod schema to react-hook-form | HIGH |

**Why react-hook-form + zod:** The creator character profile setup and upload flow contain multiple fields (name, personality, backstory, pricing tiers, voice setting). react-hook-form's uncontrolled input model means no re-render on every keystroke — important for a mockup that must feel fast. Zod schemas define field shapes once and serve as ground truth for TypeScript types. This combination is the 2025 standard for Next.js forms.

**Why NOT plain useState per field:** The existing CreatorForm.tsx uses this pattern and it will not scale to the full profile setup form with 8-10 fields. Converting to react-hook-form also makes forms inspectable for the dev agency.

**Installation:**
```bash
npm install react-hook-form zod @hookform/resolvers
```

---

### State Management

| Technology | Version | Purpose | Confidence |
|------------|---------|---------|-----------|
| Zustand | ^5.x | Cross-page state for mock user session, selected character, payment status | MEDIUM |
| React Context (built-in) | N/A | Locale/i18n state — already used via useI18n hook, keep it | HIGH |

**Why Zustand:** The mockup needs UI state that persists across page navigations (e.g., user has "paid" for a character, active character selection, creator profile identity). The existing `api.ts` uses in-memory module scope for character state — Zustand formalizes this pattern with a hook API. At ~1KB it adds negligible bundle cost.

**Why NOT Jotai:** Both are valid. Zustand's centralized store model maps more naturally to the "mock session state" concept (a single object representing what the mock user has done). Jotai's atomic model optimizes for fine-grained reactivity — unnecessary for a mockup.

**Why NOT Redux:** Extreme overkill for a frontend mockup. Setup cost alone exceeds the benefit.

**Installation:**
```bash
npm install zustand
```

---

## Alternatives Considered

| Category | Recommended | Alternative | Why Not |
|----------|-------------|-------------|---------|
| Component library | shadcn/ui | MUI | MUI is component-styled (conflicst with Tailwind utility classes); shadcn outputs Tailwind code you own |
| Component library | shadcn/ui | Chakra UI | Chakra has its own theming system; redundant with Tailwind already in place |
| Charts | Recharts via shadcn | Tremor | Tremor abstracts Recharts without adding value; 70x less popular; shadcn Chart gives same result |
| Charts | Recharts via shadcn | Chart.js | Canvas-based; no Tailwind CSS variable integration; requires separate React wrapper |
| Animation | framer-motion | GSAP | GSAP has a more complex API; framer-motion is already installed; React-first |
| Animation | framer-motion | react-spring | Smaller community; framer-motion has better layout animation support |
| File upload | react-dropzone | Uppy | Uppy solves backend upload chunking; for UI-only mockup this is out of scope |
| Video | native `<video>` | react-player | react-player adds 70KB for a use case (local file playback) that native video handles natively |
| State | Zustand | Jotai | Centralized mock session state fits Zustand's model; Jotai's atomic granularity is unnecessary |
| State | Zustand | Redux | Setup cost unjustifiable for a frontend mockup |
| Dark mode | next-themes | Custom CSS | next-themes eliminates hydration flash for free; manual approach requires duplicating that logic |
| Framework | Next.js 14 (keep) | Upgrade to 15 | Breaking changes in caching defaults; React 19 dependency; migration cost has no mockup value |
| CSS | Tailwind v3 (keep) | Upgrade to v4 | v4 requires CSS-first config migration, gradient class renames, PostCSS plugin swap; zero mockup benefit |

---

## Installation Summary

Add these packages to the existing project:

```bash
# UI Components + Icons
npx shadcn@latest init
npx shadcn@latest add button card badge dialog tabs tooltip sheet separator avatar
npx shadcn@latest add chart

# Chart engine (shadcn chart peer dependency)
npm install recharts

# File upload UI
npm install react-dropzone

# Dark mode
npm install next-themes

# Forms
npm install react-hook-form zod @hookform/resolvers

# State management
npm install zustand

# Icons (already implicit via shadcn, but install explicitly for custom use)
npm install lucide-react
```

**Do NOT install:**
- `npm install motion` (framer-motion v12 rename) — existing ^11 is sufficient
- Tremor, MUI, Chakra, Ant Design — conflicts with existing stack
- Uppy — backend upload tooling, out of scope
- react-player — native video is sufficient for mockup

---

## Configuration Notes

### tailwind.config.js — Add dark mode class support

```js
module.exports = {
  darkMode: 'class',   // ADD THIS LINE
  content: [...],
  theme: { extend: { ... } },
  plugins: [],
}
```

### layout.tsx — Wrap with ThemeProvider

```tsx
import { ThemeProvider } from 'next-themes';

export default function RootLayout({ children }) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
```

**Note:** `suppressHydrationWarning` on `<html>` is required by next-themes to prevent React hydration warnings from the theme class injection.

### Default theme

Set `defaultTheme="dark"` — the design references (OnlyFans, Pornhub) are dark-first. The existing CSS variable system should be extended to define dark-mode overrides using `dark:` Tailwind classes on components.

---

## Sources

- shadcn/ui changelog: https://ui.shadcn.com/docs/changelog
- shadcn/ui charts docs: https://www.shadcn.io/charts
- Recharts GitHub: https://github.com/recharts/recharts
- Motion (framer-motion) docs: https://motion.dev/docs/react
- react-dropzone npm: https://react-dropzone.js.org/
- react-player GitHub: https://github.com/cookpete/react-player
- next-themes GitHub: https://github.com/pacocoursey/next-themes
- Tailwind CSS v4 upgrade guide: https://tailwindcss.com/docs/upgrade-guide
- Next.js 15 upgrade guide: https://nextjs.org/docs/app/guides/upgrading/version-15
- Recharts npm trends vs Chart.js vs Tremor: https://npmtrends.com/@tremor/react-vs-chart.js-vs-d3-vs-echarts-vs-plotly.js-vs-recharts
- React UI libs comparison 2025: https://makersden.io/blog/react-ui-libs-2025-comparing-shadcn-radix-mantine-mui-chakra
