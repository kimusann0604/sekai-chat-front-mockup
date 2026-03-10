# Architecture Patterns

**Domain:** C2C NSFW anime character interaction platform frontend mockup
**Researched:** 2026-03-10
**Confidence:** HIGH (based on direct codebase inspection + Next.js App Router docs)

---

## Current State Assessment

The existing codebase is a working Next.js 14 App Router project with a clean two-role structure. It is NOT a blank slate — significant scaffold exists. Decisions below reflect both what exists and what must be built.

### What Exists (Do Not Restructure)

```
src/app/
  layout.tsx                    ← Root layout (minimal, correct)
  page.tsx                      ← Landing page / role selector
  creator/
    page.tsx                    ← Creator dashboard (character list)
    upload/page.tsx             ← New character form
    edit/[id]/page.tsx          ← Edit character form
    preview/[id]/page.tsx       ← Creator preview of character chat
  user/
    page.tsx                    ← User browse/discovery
    chat/[id]/page.tsx          ← Chat interaction page

src/components/
  CharacterAnimation.tsx        ← Animated character display (sway, talk, blink)
  CharacterCard.tsx             ← Card component, mode="creator"|"user"
  ChatInterface.tsx             ← Chat layout (character panel + message thread)
  CreatorForm.tsx               ← Character creation/edit form
  LanguageSwitcher.tsx          ← JA/EN toggle button

src/lib/
  api.ts                        ← Mock API (in-memory store + fetch fallback)
  i18n.ts                       ← Custom i18n hook (useI18n, locale state)

src/styles/
  globals.css                   ← Design tokens, Tailwind @layer components
```

### What Is Missing Per PROJECT.md Requirements

| Missing Page/Feature | Location to Add | Notes |
|---------------------|-----------------|-------|
| Creator KPI dashboard with per-character graphs | `creator/page.tsx` (expand existing) or new `creator/analytics/page.tsx` | Impressions, conversations, revenue |
| Multi-image upload UI | `src/components/CreatorForm.tsx` (replace single-image input) | Must show it accepts multiple files |
| User payment/paywall page | `user/payment/[id]/page.tsx` (new) | Shown before chat, click-through mock |
| Character detail/profile page | `user/character/[id]/page.tsx` (new) | Preview before paying |
| Mobile chat layout optimization | `src/components/ChatInterface.tsx` (extend existing) | Current `h-48 lg:h-full` for mobile is shallow |

---

## Recommended Architecture

### Page / Route Structure (Complete Target State)

```
/                               ← Landing (role selector)
/creator                        ← Creator dashboard + KPI summary cards
/creator/upload                 ← New character: multi-image upload + profile form
/creator/edit/[id]              ← Edit character (same form, pre-filled)
/creator/preview/[id]           ← Creator-side preview of chat experience
/creator/analytics/[id]         ← Per-character KPI deep-dive (impressions, conversations)
/user                           ← Browse/discovery (character grid)
/user/character/[id]            ← Character profile page (bio, sample images, pricing)
/user/payment/[id]              ← Payment wall (mock: pricing, pay button)
/user/chat/[id]                 ← Chat interaction (eroge layout)
```

**Route naming convention:** Keep flat segments (no route groups). The existing `creator/` and `user/` segments are clear, readable, and already functional — do not wrap them in route group parentheses. Route groups (`(creator)`, `(user)`) would add complexity without benefit for a mockup.

**Dynamic segment `[id]`:** Used consistently across both roles. The id is the character id in `api.ts`. Keep this convention.

---

## Component Boundaries

### Component Map

```
Page Components (src/app/**/page.tsx)
    │
    ├── Layout Shell
    │     └── Header (sticky, per-page inline — no shared layout component currently)
    │
    ├── Feature Components (src/components/)
    │     ├── CharacterCard       — used by: creator/page, user/page
    │     ├── CharacterAnimation  — used by: ChatInterface, (future) user/character/[id]
    │     ├── ChatInterface       — used by: user/chat/[id], creator/preview/[id]
    │     ├── CreatorForm         — used by: creator/upload, creator/edit/[id]
    │     └── LanguageSwitcher   — used by: every page header
    │
    ├── NEW Feature Components (to build)
    │     ├── KPIDashboard        — used by: creator/page (inline or modal panel)
    │     ├── KPIChart            — used by: KPIDashboard, creator/analytics/[id]
    │     ├── MultiImageUpload    — replaces single-image section in CreatorForm
    │     ├── PaymentWall         — used by: user/payment/[id]
    │     ├── CharacterProfile    — used by: user/character/[id]
    │     └── ChatSidebar         — refactored out of ChatInterface for mobile control
    │
    └── Utility (src/lib/)
          ├── api.ts              — mock data + fetch fallback (CHARACTER source of truth)
          ├── i18n.ts             — locale state + t() translation function
          └── mockData.ts (new)  — static chart data, pricing tiers, payment mock state
```

### Component Responsibility Boundaries

| Component | Owns | Does NOT Own |
|-----------|------|--------------|
| `CharacterCard` | Card display, action buttons per mode | Navigation (uses Link), data fetching |
| `CharacterAnimation` | Visual animation state (sway, blink, talk) | Character data fetching |
| `ChatInterface` | Message state, send/receive flow, layout split | Character data (receives via prop) |
| `CreatorForm` | Form state, validation, file previews | Submission routing (callback to page) |
| `KPIDashboard` | Chart rendering, mock stats display | Real data (all values are static mock) |
| `PaymentWall` | Pricing display, CTA button, mock confirmation | Real payment (button navigates to chat) |
| `api.ts` | Mock Character data, in-memory store | UI state, locale |
| `i18n.ts` | Locale state, translation lookup | Persistence (locale resets on reload — by design for mockup) |

---

## Data Flow Direction

```
mockData (api.ts in-memory array)
    │
    ↓ async fetch (with fetch fallback pattern)
Page Component (useEffect + useState)
    │
    ↓ props
Feature Component
    │
    ↓ callbacks (onSubmit, onDelete, etc.)
Page Component → router.push() or state update
```

**Key pattern:** All pages fetch their own data. No global state store. No Context API. Data flows down via props, actions flow up via callbacks. This is correct for a mockup — do not introduce Redux, Zustand, or React Context.

**Mock API pattern to preserve:**
```typescript
// api.ts pattern: try real API, fallback to in-memory mock
async getCharacters(): Promise<Character[]> {
  try {
    const res = await fetch(`${API_URL}/api/characters`);
    if (res.ok) return res.json();
  } catch { /* silent */ }
  return characters.filter(c => c.isPublished); // fallback
}
```
Keep this. It lets the mockup run standalone AND alongside a real backend.

**New mockData.ts for static chart data:**
```typescript
// src/lib/mockData.ts
export const getMockKPIs = (characterId: number) => ({
  impressions: [/* 30 days of numbers */],
  conversations: [/* 30 days of numbers */],
  revenue: [/* 30 days of numbers */],
  totalRevenue: 42800, // yen
  totalFans: 127,
});

export const getPricingTiers = (characterId: number) => ({
  basic: { price: 500, label: '基本プラン', perks: ['テキストチャット', '月30回'] },
  premium: { price: 1500, label: 'プレミアム', perks: ['無制限チャット', '音声', '限定画像'] },
});
```

---

## Layout Patterns

### Two Core Layout Types

**1. Content Pages (creator dashboard, user browse)**
```
┌─────────────────────────────────────────┐
│ HEADER (sticky, 64px)                   │
│ [← back]  [Page Title]      [+ Button]  │
├─────────────────────────────────────────┤
│ MAIN (max-w-6xl mx-auto px-4 py-8)      │
│                                         │
│ ┌──────┐ ┌──────┐ ┌──────┐             │
│ │ Card │ │ Card │ │ Card │             │  ← 3-col grid desktop
│ └──────┘ └──────┘ └──────┘             │
│ ┌──────────────────────────┐            │
│ │ Card                     │           │  ← 1-col mobile
│ └──────────────────────────┘           │
└─────────────────────────────────────────┘
```

**2. Chat/Immersive Pages (chat, preview)**
```
Desktop:
┌─────────────────────────────────────────┐
│ HEADER (sticky, 80px)                   │
├─────────────────────────────────────────┤
│ ┌───────────────────┐ ┌───────────────┐ │
│ │                   │ │ CHAT HEADER   │ │
│ │  CHARACTER PANEL  │ ├───────────────┤ │
│ │  (50% width)      │ │ MESSAGE FEED  │ │
│ │  animation,       │ │               │ │
│ │  image fill       │ │               │ │
│ │                   │ ├───────────────┤ │
│ └───────────────────┘ │ INPUT + SEND  │ │
│                       └───────────────┘ │
└─────────────────────────────────────────┘

Mobile:
┌────────────────────┐
│ HEADER             │
├────────────────────┤
│ CHARACTER PANEL    │
│ (full width, 50vh) │  ← NOT 48px (h-48 must be revisited)
├────────────────────┤
│ CHAT HEADER        │
├────────────────────┤
│ MESSAGE FEED       │
│ (flex-1, scroll)   │
├────────────────────┤
│ INPUT + SEND       │
└────────────────────┘
```

**Current mobile issue to fix:** `className="lg:w-1/2 h-48 lg:h-full"` on the character panel gives only 192px on mobile — too shallow for the eroge aesthetic. Replace with `h-[50vh] lg:h-full`.

### KPI Dashboard Layout (OnlyFans-inspired)

```
┌─────────────────────────────────────────────────────────┐
│ HEADER                                                   │
├─────────────────────────────────────────────────────────┤
│ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌────────────┐  │
│ │ Total    │ │ Active   │ │ This Mo  │ │ Avg Conv   │  │
│ │ Revenue  │ │ Fans     │ │ Revenue  │ │ per Fan    │  │
│ │ ¥428,000 │ │ 127      │ │ ¥38,000  │ │ 4.2 / mo  │  │
│ └──────────┘ └──────────┘ └──────────┘ └────────────┘  │  ← KPI stat cards
├─────────────────────────────────────────────────────────┤
│ CHARACTER GRID (same as existing, but with inline stats) │
│ ┌───────────────────┐  ┌───────────────────┐            │
│ │ [character image] │  │ [character image] │            │
│ │ Name              │  │ Name              │            │
│ │ 👁 1,240 impressions│ │ 👁 890 impressions  │           │
│ │ 💬 304 chats      │  │ 💬 201 chats      │            │
│ │ [Edit] [Preview]  │  │ [Edit] [Preview]  │            │
│ └───────────────────┘  └───────────────────┘            │
└─────────────────────────────────────────────────────────┘
```

### Payment Wall Layout (OnlyFans-style)

```
┌────────────────────────────────────┐
│ HEADER                             │
├────────────────────────────────────┤
│                                    │
│ [Character Image - blurred/teased] │
│                                    │
│ Character Name                     │
│ Brief bio excerpt                  │
│                                    │
│ ┌─────────────────────────────┐    │
│ │ BASIC     ¥500 / month      │    │
│ │ • テキストチャット           │    │
│ │ • 月30回まで                │    │
│ │ [プランを選ぶ]              │    │
│ └─────────────────────────────┘    │
│ ┌─────────────────────────────┐    │
│ │ PREMIUM   ¥1,500 / month ✓ │    │
│ │ • 無制限チャット             │    │
│ │ • 音声あり / 限定画像        │    │
│ │ [このプランで始める]  ←CTA  │    │
│ └─────────────────────────────┘    │
│                                    │
└────────────────────────────────────┘
```

---

## Suggested Build Order (Phase Dependencies)

Build order is determined by what each component depends on.

### Tier 1 — Foundation (no dependencies, build first)

These can be built in any order within the tier.

1. **`src/lib/mockData.ts`** — Static KPI numbers, pricing tiers. Everything else depends on having mock data.
2. **`MultiImageUpload` component** — Self-contained file input replacement. No dependencies beyond existing CSS tokens.
3. **Mobile chat fix** — Single-line CSS change in `ChatInterface.tsx`. Zero-risk, high-visibility.

### Tier 2 — New Pages (depend on Tier 1 + existing api.ts)

4. **`user/character/[id]/page.tsx`** — Character profile detail page. Uses existing `CharacterAnimation` and `CharacterCard` patterns. Depends on `Character` type from api.ts.
5. **`user/payment/[id]/page.tsx`** — Payment wall. Uses `mockData.ts` for pricing tiers. No other dependencies. Navigates to `/user/chat/[id]` on CTA click.

### Tier 3 — Creator KPIs (depend on Tier 1 + Tier 2 patterns established)

6. **`KPIChart` component** — Lightweight chart (use Tailwind-only bar chart or integrate a minimal library). Depends on `mockData.ts`.
7. **`creator/analytics/[id]/page.tsx`** — Per-character deep-dive. Depends on `KPIChart`.
8. **Extend `creator/page.tsx`** — Add KPI stat cards at top, add inline impression/conversation counts to `CharacterCard` in creator mode. Depends on `KPIChart` and `mockData.ts`.

### Tier 4 — Polish (depend on all above)

9. **Multi-image display in character profile** — After `MultiImageUpload` exists, the `user/character/[id]` can show a gallery.
10. **Dark theme audit** — Verify all new pages follow the existing design token system (`--primary`, `--secondary`, teal/pink gradient).

### Dependency Graph

```
mockData.ts ──────────────────────────┐
                                      ↓
api.ts ────────────────────────→ KPIDashboard / KPIChart
   ↓                                  ↓
Character type ─→ CharacterCard → creator/page (enhanced)
                                      ↓
                                creator/analytics/[id]

MultiImageUpload → CreatorForm (replace image section)
                               ↓
                         creator/upload / creator/edit/[id]

user/character/[id] → user/payment/[id] → user/chat/[id]
      ↑                      ↑
CharacterAnimation       mockData.ts (pricing)
```

---

## Anti-Patterns to Avoid

### Anti-Pattern 1: Route Groups for Role Separation
**What:** Wrapping `creator/` and `user/` in `(creator)/` and `(user)/` route groups to share layouts.
**Why bad:** The existing pages each manage their own header inline. Adding a group layout would force header refactoring across all existing pages. Not worth it for a mockup.
**Instead:** Keep inline headers. If a shared header is needed, extract a `<PageHeader>` component and import it — don't restructure routes.

### Anti-Pattern 2: Global State Store
**What:** Adding Redux, Zustand, or React Context for character data.
**Why bad:** Overkill. All data is mock. useEffect + useState in each page is the correct pattern.
**Instead:** Keep per-page data loading. The mock API is synchronous in practice anyway.

### Anti-Pattern 3: Server Components for Chart Pages
**What:** Making KPI pages Server Components to fetch data server-side.
**Why bad:** All data is local/mock. Adding `async` Server Components buys nothing and breaks the `'use client'` pattern already established project-wide.
**Instead:** Keep all pages `'use client'`. Load mock data synchronously (no fetch, just import from `mockData.ts`).

### Anti-Pattern 4: Real Chart Library (heavy)
**What:** Installing Chart.js, Recharts, or D3 for KPI charts.
**Why bad:** This is a mockup. Heavy chart libraries add bundle weight and configuration complexity for what will be static data display.
**Instead:** Use Tailwind-only bar charts (flex + height percentages) or a minimal SVG path. If a library is needed, use `recharts` which is already ecosystem-common and tree-shakeable, OR consider framer-motion (already installed) for animated bar segments.

### Anti-Pattern 5: Breaking the `api.ts` Fallback Pattern
**What:** Hardcoding data directly in components instead of going through `api.ts`.
**Why bad:** The `api.ts` fetch-with-fallback pattern is the architecture's separation layer. Breaking it means the mockup can't be used alongside a real backend.
**Instead:** For new mock data (KPIs, pricing), add new functions to `api.ts` or use a companion `mockData.ts` that `api.ts` imports.

---

## Existing Design System

Do not deviate from these tokens. All new pages must use them.

| Token | Value | Usage |
|-------|-------|-------|
| `--primary` | `#1A2B3C` | Dark backgrounds, text |
| `--secondary` | `#FF6B9D` | Pink accent, CTAs, gradients |
| `--teal` | `#14B8A6` | Primary action color |
| `.btn-gradient` | teal→pink | Primary action buttons |
| `.btn-outline` | teal border | Secondary actions |
| `.card` | white, rounded-xl, shadow-lg | All card containers |
| `.input-field` | standard form input | All text inputs |
| `.gradient-text` | teal→pink | Hero text, character names |
| `character-container` | sway animation | Character image display |

---

## i18n Architecture Note

The current `useI18n()` hook holds locale in component state — it resets on page navigation. This is intentional for a mockup (no localStorage, no URL-based locale). All new pages and components must accept and propagate `t` and `locale` from this hook exactly as existing pages do.

**Pattern to follow:**
```typescript
// In every new page:
const { locale, toggleLocale, t } = useI18n();
// Pass t to child components that need translation
<NewComponent t={t} locale={locale} />
```

Do NOT introduce `next-intl`, `react-i18next`, or any i18n library. The custom hook is sufficient and already in place.

---

## Scalability Considerations (Mockup Scope)

This project is a frontend mockup only. Scalability concerns are limited to visual/UX scalability, not system load.

| Concern | Mockup Approach | If Going Real |
|---------|----------------|---------------|
| Many characters in grid | Virtual scroll or pagination not needed (mock has 2-5 chars) | Add `react-window` |
| Chart data volume | Static arrays of 30 numbers | Connect to analytics API |
| Locale persistence | State-only, resets on nav | Add `localStorage` or URL param |
| Image optimization | `unoptimized: true` in next.config.js | Remove flag, use real CDN URLs |

---

## Sources

- Next.js App Router Route Groups: https://nextjs.org/docs/app/api-reference/file-conventions/route-groups
- Next.js App Router Patterns 2026: https://dev.to/teguh_coding/nextjs-app-router-the-patterns-that-actually-matter-in-2026-146
- Enterprise Next.js App Router: https://medium.com/@vasanthancomrads/enterprise-patterns-with-the-next-js-app-router-ff4ca0ef04c4
- OnlyFans KPI Metrics: https://www.olys.ai/blog-posts/onlyfans-kpi-tracking-metrics-guide
- Feature-Sliced Design for Next.js: https://feature-sliced.design/blog/nextjs-app-router-guide
- Codebase direct inspection (HIGH confidence): all `src/` files read 2026-03-10
