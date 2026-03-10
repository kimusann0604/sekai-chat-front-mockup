# Domain Pitfalls

**Domain:** Frontend mockup for C2C NSFW anime character interaction platform
**Project:** Sekai Chat
**Researched:** 2026-03-10
**Consumer:** Dev agency handoff reference

---

## Critical Pitfalls

Mistakes that cause rewrites, dev agency confusion, or the mockup failing its purpose as a visual spec.

---

### Pitfall 1: Light Theme Codebase Masquerading as a Dark Platform

**What goes wrong:** The current project uses `bg-white`, `bg-gray-50`, and pastel teal/pink gradients throughout. Every reference platform (OnlyFans, Pornhub, Character.AI) uses a dark or near-black base. When the dev agency sees light-mode mockup screens and dark-mode reference screenshots simultaneously, they cannot reconcile which theme is authoritative.

**Why it happens:** Next.js and Tailwind scaffold to light defaults. The existing `primary` color (`#1A2B3C`) is intended as dark, but the body is `bg-white` and most page backgrounds are `bg-gray-50`. The mockup never actually renders in the intended dark aesthetic.

**Consequences:** Agency builds either a wrong-theme product or has to negotiate which screens are authoritative. Rework cost is high because theme affects every component — not just backgrounds.

**Warning signs:**
- Page bodies use `bg-white` or `bg-gray-50` as the base
- Cards use light `shadow` instead of subtle border glow on dark surface
- Text contrast classes use `text-gray-900` (assumes white background)
- Tailwind config has no `darkMode` strategy set

**Prevention:** Before building any feature screens, establish a single base dark background token (e.g., `#0d0d14` or similar deep navy/black) and apply it globally in `layout.tsx`. Lock all component defaults to dark-surface styles. Verify the rendered result against reference screenshots before starting any feature work.

**Phase address:** Phase 1 (foundation/design system setup). Non-negotiable before any feature mockup is built.

---

### Pitfall 2: Character Display Area Is Too Small on Mobile

**What goes wrong:** The current `ChatInterface.tsx` gives the character area `h-48` on mobile (`lg:w-1/2 h-48 lg:h-full`). 48 units (192px) renders the centerpiece character as a thumbnail. On mobile, the eroge/VN aesthetic requires the character to dominate the viewport — the "large character area" is the product's primary visual differentiator.

**Why it happens:** Responsive default instinct is to stack and shrink on mobile. Developers treat the character as secondary to the chat text, but for this product type it is the reverse — the character animation IS the experience.

**Consequences:** The mockup fails to communicate the intended immersive feel to the dev agency. Agency may ship a product where mobile is functionally a plain chat window with a small avatar, losing the eroge aesthetic entirely.

**Warning signs:**
- Mobile character area height set to fixed pixel values under 60vh
- Character image uses `object-contain` inside a small fixed container
- Chat messages start appearing above the fold on mobile without scrolling the character out of view
- The "narrow chat sidebar" becomes the main column on mobile

**Prevention:** On mobile, character area must occupy at minimum 55-65% of the viewport height (`min-h-[60vh]` or `h-[60dvh]`). Chat input must sit at the bottom of the viewport as a fixed/sticky bar. Chat messages scroll independently in the remaining space. Use `100dvh` (dynamic viewport height) to avoid iOS Safari address bar shrink issues.

**Phase address:** Phase covering the chat/interaction page layout. Must be validated on real device or browser DevTools mobile emulator before handoff.

---

### Pitfall 3: Single-Image Upload UI Does Not Communicate Multi-Image Intent

**What goes wrong:** The current `CreatorForm.tsx` renders a single `<input type="file">` inside one dashed border box. The PROJECT.md requirement states "multi-upload UI" that makes it "immediately obvious that multiple images/sketches can be uploaded." A single upload box communicates the opposite.

**Why it happens:** The simplest file input implementation is single-file. Without explicit UI scaffolding for multiple images (thumbnail grid, add-another slot, numbered upload zones), users and agency readers assume single-file upload is the intended flow.

**Consequences:** The dev agency references the mockup and builds a single-image upload system. The illustrator upload flow — which is the core differentiator for creators — is fundamentally wrong from day one.

**Warning signs:**
- `<input type="file">` without `multiple` attribute or explicit multi-slot UI
- Single preview area rather than a 3-6 slot thumbnail grid
- No numbered zones (e.g., "Pose 1 / Front", "Pose 2 / Side", "Pose 3 / NSFW variant")
- No visual affordance for "add more images"

**Prevention:** Design the upload zone as a grid of 3-6 image slots with visible empty states and plus-icon add buttons. Each slot should show accepted content type label (e.g., "Standing pose", "Close-up", "Full body"). Include a drag-target drop zone visually distinct from the slot grid. This must appear in the mockup itself, not just in spec comments.

**Phase address:** Creator character upload flow phase. Must be reviewed by a stakeholder before marking complete.

---

### Pitfall 4: Mock Data Does Not Stress-Test the Layout

**What goes wrong:** The current mock data uses 2 characters with short Japanese/English names. The layout is never tested with: very long character names, long biography text wrapping, 20+ characters in the discovery grid, characters with no image (broken img), or pricing strings. When the real product has 50+ creator-uploaded characters with varied content, the layout breaks in ways the mockup never revealed.

**Why it happens:** It is faster to write minimal mock data. Developers naturally use "happy path" data that makes their UI look clean.

**Consequences:** The dev agency's implementation appears correct during mockup review but breaks under realistic data conditions. Specifically: character card text overflow, creator dashboard KPI charts that look wrong with different scales, and the discovery grid with items of varying description length.

**Warning signs:**
- Mock character array contains 2-3 entries
- All mock names are similar length (under 15 characters)
- No mock entry tests with missing/broken image URL
- No mock entry with a very long personality description or profile
- Dashboard charts show only 2 data points

**Prevention:** Expand mock data to at minimum 8-10 characters with deliberate variation: one with a 60-character name, one with no image, one with a 400-character biography, two with identical names but different creators, and one with all optional fields empty. For KPI charts, mock at least 90 days of data with realistic spikes and zeroes.

**Phase address:** Any phase introducing new data-driven UI components. Add a "stress data pass" review step before handoff sign-off.

---

### Pitfall 5: Payment Gate Is a Dead End, Not a Flow

**What goes wrong:** The project requires a "click-through mock" payment page. The most common mistake is building a visually-styled form with a button that does nothing, or redirects to a generic success page with no character context. The agency cannot determine from this what the post-payment state looks like.

**Why it happens:** A payment page mockup feels "done" when it has card fields and a pay button. But its job in a mockup is to communicate the transition: what does the user see immediately after paying? What changes? Is there a loading state? A success animation before entering chat?

**Consequences:** Agency implements payment UI but must guess the post-payment transition. This is where UX typically breaks in adult platforms — the moment between paying and entering the chat is high-anxiety for users, and a jarring transition damages trust.

**Warning signs:**
- Payment button has no visible click handler or redirect in mockup
- No success/processing state shown
- Post-payment state is identical to pre-payment state (no confirmation, no "entering chat" transition)
- Pricing is hardcoded with no alternative tier visible

**Prevention:** Build the full payment flow as a 3-screen sequence: (1) Paywall/preview screen, (2) Payment form with processing state (spinner on button after click), (3) Transition/success state before entering chat. All three screens must be navigable in the mockup. The transition from payment confirmation to chat should be explicitly shown.

**Phase address:** User payment page phase. The flow must be walkable end-to-end before marking this phase done.

---

### Pitfall 6: Creator KPI Dashboard Has No Data Shape

**What goes wrong:** The PROJECT.md calls for "per-character graphs (impressions, conversations)" inspired by OnlyFans/Pornhub creator pages. The existing creator page (`/creator/page.tsx`) shows only a character card grid with no analytics at all. If a KPI dashboard is built as a future phase without prior agreement on what metrics exist, their time granularity, and their visual hierarchy, the agency will invent an arbitrary dashboard that does not match the product vision.

**Why it happens:** Dashboards are deferred because they seem like "just charts." In reality, the choice of which metrics are primary (revenue vs. conversations vs. impressions), the chart type (line vs. bar), and the time selector interaction all communicate product philosophy.

**Consequences:** Agency builds a generic chart grid. Stakeholder sees it and says "this isn't what I meant." Full redesign of the dashboard.

**Warning signs:**
- Dashboard phase scoped only as "add analytics" without specifying metric names, units, and chart types
- No mockup of the empty state (new creator with zero data)
- No mockup of how per-character breakdown is accessed (tab? expandable row? separate page?)

**Prevention:** Before implementing the dashboard, write a brief spec (even a comment block in code) naming each metric: metric name, unit, update frequency, chart type recommended, and whether it rolls up across all characters or is per-character. Mockup must include: overview section, per-character drill-down view, empty state, and a 30/90-day toggle.

**Phase address:** Creator KPI dashboard phase. Requires stakeholder sign-off on metric definitions before UI work starts.

---

### Pitfall 7: Aspect Ratio Collapse on the Character Video/Image Area

**What goes wrong:** Anime character art is typically portrait-oriented (roughly 3:4 or 2:3 ratio). When the character area uses `fill` + `object-contain` inside a flexbox container with unconstrained height, the image either letterboxes with excessive whitespace or the container collapses to zero height on certain viewport sizes. The current `CharacterAnimation.tsx` uses Next.js `Image` with `fill` inside a `relative w-full h-full` container — this works only when the parent has an explicit height.

**Why it happens:** `fill` mode in Next.js Image requires the parent to have a defined height (either fixed, or set via percentage of a height-constrained ancestor). In flex/grid layouts, `h-full` propagates up the chain and can resolve to zero if the chain reaches an unconstrained root.

**Consequences:** Character image does not render (invisible or collapsed area) on certain screen sizes or in certain layout combinations. The agency cannot trust the mockup as a reliable visual spec if the centerpiece component breaks.

**Warning signs:**
- Character container uses `h-full` without a guaranteed height ancestor
- On viewport resize, character area shrinks to near-zero
- Framer Motion animations on the character area cause layout reflow
- `aspect-ratio` CSS property not set on the character container

**Prevention:** Set an explicit `aspect-ratio` (e.g., `aspect-[3/4]`) on the character container and use `w-full` only. Do not rely on `h-full` propagation through flex chains for this element. Alternatively use a padding-top percentage hack as a fallback. Verify rendering at 375px, 768px, and 1280px widths before marking the component done.

**Phase address:** Chat/interaction page phase. Verify at all breakpoints before handoff.

---

### Pitfall 8: Hardcoded Japanese Text Bypasses the i18n System

**What goes wrong:** The existing `CreatorForm.tsx` contains hardcoded Japanese strings (`"クリックして画像を選択"`, `"ファイルサイズは5MB以下にしてください"`) and `alert()` calls with Japanese text. The `api.ts` file has hardcoded Japanese confirmation text in `conversations`. The `lib/i18n.ts` system exists but is bypassed by hardcodes.

**Why it happens:** Developers reach for the fastest string in the moment. Alert strings and placeholder text are easy to hardcode.

**Consequences:** The dev agency sees a mixture of hardcoded Japanese and i18n-translated strings and cannot determine which approach to follow. They may duplicate this inconsistency across the real product, causing a full i18n audit later.

**Warning signs:**
- Japanese strings in component files outside `lib/i18n.ts`
- `alert()` calls with Japanese content
- Placeholder text in HTML attributes not using the `t()` function
- Comment text in Japanese mixed with English

**Prevention:** Establish and enforce a single rule: zero Japanese strings outside `lib/i18n.ts`. Even for a mockup, this models the correct pattern for the dev agency. Replace the `alert()` calls with inline error states or toast components. Run a grep for all Japanese characters outside `lib/i18n.ts` as a pre-handoff check.

**Phase address:** Any phase. Catch on first code review pass. Do not defer.

---

## Moderate Pitfalls

---

### Pitfall 9: `'use client'` on Every Page Removes SSR Value

**What goes wrong:** Every page in the existing project has `'use client'` at the top. For a mockup, this is acceptable — but if the agency uses this project as a starting point (rather than reference-only), they inherit a fully client-rendered architecture inappropriate for SEO-sensitive discovery pages.

**Prevention:** Add a code comment at the top of pages that are client-only for mockup reasons: `// NOTE: 'use client' here for mockup interactivity. Real implementation should use RSC for this page.` This signals intent to the agency.

**Phase address:** Any phase. Add comments when building pages.

---

### Pitfall 10: In-Memory State Resets on Page Navigation

**What goes wrong:** `api.ts` uses a module-level `let characters: Character[]` array. In Next.js App Router, module state does not persist across navigations the way it appears in development (HMR resets the module). A creator uploads a character, navigates away, comes back — the character may or may not appear depending on whether the module was re-evaluated.

**Prevention:** For a mockup, pre-populate the mock array with enough representative data that no creation/persistence is needed to demonstrate the flow. Make the "create character" flow redirect to a static success state rather than relying on in-memory persistence.

**Phase address:** Creator upload flow phase. Address before walkthrough demos.

---

### Pitfall 11: No Age Verification / Content Warning Screen in the Mockup

**What goes wrong:** Adult platforms are legally and practically expected to show an age verification or content warning gate before showing NSFW content. If the mockup has no such screen, the dev agency has no visual spec for it and may not build it or may implement a generic one that does not match the platform aesthetic.

**Why it happens:** It feels like a "legal formality" — developers defer it or skip it in mockups. In reality, it is the first screen most users see and sets the tone for the entire experience.

**Consequences:** Missing from the agency handoff. Gets added late with mismatched styling.

**Prevention:** Add an age gate screen to the mockup as a mandatory flow entry point. Keep it simple: platform branding, a single confirmation button ("I am 18+"), and a styled decline path. It must use the established dark theme.

**Phase address:** Foundation/landing phase. Build before any user-facing content screens.

---

### Pitfall 12: Framer Motion Animations Are Invisible to Agency

**What goes wrong:** The project depends on `framer-motion` (v11) for character animation. CSS animations in `tailwind.config.js` (`blink`, `sway`, `talk`) are also defined. Animations cannot be communicated by static screenshots or code inspection alone. If the agency is handed a codebase, they may strip or override animations without understanding their purpose.

**Prevention:** Document each animation in a comment adjacent to its component: what it does, what triggers it, and what the intended effect is. For the character `sway` and `talk` animations specifically, note that they represent the character being "alive" vs. "speaking" — a distinction the agency must preserve in the real implementation.

**Phase address:** Character display component phase. Document before handoff.

---

## Minor Pitfalls

---

### Pitfall 13: `next: "^14.0.0"` in package.json While Next.js 15 Is Current

**What goes wrong:** The project pins `next: "^14.0.0"`. Next.js 15 introduced React 19 support, the `use cache` directive, and breaking changes to the `cookies()`/`headers()` async API. If the agency scaffolds a new project on Next.js 15 while using this mockup as reference, certain patterns (especially `'use client'` boundaries and `useRouter`) will behave differently.

**Prevention:** Add a `TECH-NOTES.md` or inline `package.json` comment noting the Next.js version in use and flagging that the agency's real build may target a different version. This is low-priority for a mockup but avoids a surprise conversation.

**Phase address:** Foundation. Note once, move on.

---

### Pitfall 14: `title` Metadata Exposes the Platform's Nature Publicly

**What goes wrong:** `layout.tsx` sets `title: 'Character Chat - NSFW AI Chat Platform'`. In a mockup delivered to a dev agency, this metadata is fine. If the project is ever deployed to a staging URL for stakeholder review (common practice), this title appears in browser tabs and link previews, potentially violating platform policies of the hosting provider (Vercel, Netlify, etc.).

**Prevention:** Use a neutral staging title that does not explicitly name the content type. Reserve explicit NSFW labeling for internal documentation only.

**Phase address:** Before any public deployment for review.

---

### Pitfall 15: Tailwind Content Config Missing `pages/` Alias

**What goes wrong:** `tailwind.config.js` includes `'./src/pages/**/*'` in the content array. This project uses the App Router and has no `pages/` directory. This is harmless but wastes a glob scan on every build and can confuse developers checking configuration.

**Prevention:** Remove the `pages/` glob from `content`. Keep only `app/` and `components/`. Minor, but signals a clean handoff.

**Phase address:** Foundation cleanup. Five-second fix.

---

## Phase-Specific Warnings

| Phase Topic | Likely Pitfall | Mitigation |
|---|---|---|
| Foundation / design system | Light theme defaults (Pitfall 1) | Establish dark base globally before any feature work |
| Landing + age gate | Missing content warning screen (Pitfall 11) | Build age gate as first user-visible screen |
| Creator upload flow | Single-image UI misleading agency (Pitfall 3) | Design multi-slot grid UI explicitly |
| Creator upload flow | In-memory state reset on navigation (Pitfall 10) | Pre-populate mock data, avoid relying on created state |
| Creator KPI dashboard | No data shape agreed (Pitfall 6) | Define metric names and chart types before building |
| User discovery / browse | Mock data not stressing layout (Pitfall 4) | Use 8-10 varied mock entries including edge cases |
| User payment flow | Dead-end payment page (Pitfall 5) | Build 3-screen flow: paywall, form+spinner, success |
| Chat / interaction page | Character area too small on mobile (Pitfall 2) | Use `60dvh` minimum, validate on 375px device width |
| Chat / interaction page | Aspect ratio collapse (Pitfall 7) | Use `aspect-ratio` CSS on container, verify all breakpoints |
| Any feature page | Hardcoded Japanese strings (Pitfall 8) | Grep and eliminate before handoff |
| Any animated component | Framer Motion intent invisible (Pitfall 12) | Add inline comments describing animation purpose |
| Pre-handoff | Metadata exposes content type publicly (Pitfall 14) | Neutralize title before deploying any staging URL |

---

## Sources

- Audit of existing codebase: `/src/app/`, `/src/components/`, `/src/lib/api.ts`, `/tailwind.config.js`
- PROJECT.md requirements and constraints
- [Design Handoff Pitfalls: Common Mistakes and How to Avoid Them](https://webdesignerdepot.com/design-handoff-pitfalls-common-mistakes-and-how-to-avoid-them/)
- [Building with Mock Data: Smart Front-End Strategy or Future Headache?](https://medium.com/lotuss-it/building-with-mock-data-smart-front-end-strategy-or-future-headache-548cafe95c7b)
- [Using Real Data in Mockups](https://medium.com/@uxsisters/using-real-data-in-mockups-61a4a2291126)
- [Fluid Width Video — CSS-Tricks](https://css-tricks.com/fluid-width-video/) — aspect ratio collapse patterns
- [Inclusive Dark Mode: Designing Accessible Dark Themes](https://www.smashingmagazine.com/2025/04/inclusive-dark-mode-designing-accessible-dark-themes/)
- [Dark Mode Design: Trends, Myths, and Common Mistakes](https://webwave.me/blog/dark-mode-design-trends)
- [File Uploader UX Best Practices — Uploadcare](https://uploadcare.com/blog/file-uploader-ux-best-practices/)
- [Why Paywall Screens Fail: Common Mistakes and How to Fix Them](https://blog.funnelfox.com/why-paywall-screens-fail-and-how-to-fix/)
- [Next.js App Router migration: the good, bad, and ugly](https://www.flightcontrol.dev/blog/nextjs-app-router-migration-the-good-bad-and-ugly)
- [Next.js App Router to App Router Migration](https://nextjs.org/docs/app/guides/migrating/app-router-migration)
- [Dashboard Design UX Patterns Best Practices](https://www.pencilandpaper.io/articles/ux-pattern-analysis-data-dashboards)
