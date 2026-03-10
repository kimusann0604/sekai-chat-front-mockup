# Codebase Concerns

**Analysis Date:** 2026-03-10

## Tech Debt

**Light theme applied throughout a dark-theme product:**
- Issue: Every page uses `bg-white`, `bg-gray-50`, and pastel teal/pink gradients. The requirements and reference platforms (OnlyFans, Pornhub) mandate a deep dark theme, but `layout.tsx` sets `<body className="min-h-screen bg-white">` and no dark mode strategy exists in `tailwind.config.js`.
- Files: `src/app/layout.tsx` (line 16), `src/app/page.tsx` (line 11), `src/app/user/page.tsx` (line 25), `src/app/creator/page.tsx` (line 32), `src/styles/globals.css` (line 17: `--background: #FFFFFF`)
- Impact: The mockup fails its primary purpose — a dev agency referencing it cannot determine the correct visual theme. Every component inherits the wrong base colors and must be completely re-styled.
- Fix approach: Set a dark base token (`#0d0d14`) globally in `layout.tsx`. Set `darkMode: 'class'` in `tailwind.config.js`. Swap all `bg-white`/`bg-gray-50` class instances to dark surface equivalents. Validate against reference screenshots before any feature work continues.

**In-memory module-level state for characters:**
- Issue: `api.ts` uses `let characters: Character[] = [...initialCharacters]` as the sole persistence mechanism. In Next.js App Router, module state is unreliable across navigations — HMR and server-side evaluation can reset it. A creator creates a character, navigates to the dashboard, and the new character may or may not appear.
- Files: `src/lib/api.ts` (lines 50, 141–143)
- Impact: The create/edit flow appears to work but silently fails to persist in certain navigation scenarios. Demo walkthroughs break unpredictably.
- Fix approach: Pre-populate the mock array with 8–10 varied characters so no user-created state is needed to demonstrate flows. If creation must be demoed, use Zustand (already recommended in research stack) to persist across navigations.

**`id` collision via `Date.now()` for new character IDs:**
- Issue: `createCharacter()` generates IDs with `id: Date.now()`. If two characters are created in the same millisecond (e.g., rapid test clicks, or a race condition), they receive the same ID. Downstream `findIndex` and `find` calls will return incorrect results.
- Files: `src/lib/api.ts` (line 120)
- Impact: Duplicate IDs cause silent data corruption in the in-memory store. Delete or edit operations affect the wrong character.
- Fix approach: Use a monotonic counter (`let nextId = initialCharacters.length + 1; id: nextId++`) or `crypto.randomUUID()`.

**`framer-motion` installed but unused:**
- Issue: `framer-motion ^11.0.0` is in `package.json` dependencies but zero `motion` components or `AnimatePresence` imports exist anywhere in the codebase. All animations use plain CSS keyframes (`sway`, `blink`, `talk` in `globals.css`).
- Files: `package.json` (line 16), `src/components/CharacterAnimation.tsx`
- Impact: ~130KB bundle cost with zero benefit currently. Agency sees the dependency and may assume framer-motion patterns are in use when they are not.
- Fix approach: Either add framer-motion usage for page transitions and chat message entrance animations as planned, or remove the dependency until it is actually used.

**`src/pages/` glob in Tailwind content config:**
- Issue: `tailwind.config.js` scans `./src/pages/**/*` in the content array. This project uses App Router exclusively; no `src/pages/` directory exists. This wastes a glob scan on every build.
- Files: `tailwind.config.js` (line 4)
- Impact: Minor build overhead; signals config was not cleaned after scaffolding.
- Fix approach: Remove `'./src/pages/**/*.{js,ts,jsx,tsx,mdx}'` from the content array.

**i18n hook state is not shared across pages:**
- Issue: `useI18n()` in `src/lib/i18n.ts` uses `useState` internally, so each page that calls `useI18n()` gets its own independent locale state. Switching language on the landing page resets when navigating to `/creator`. The user must re-toggle language on every page.
- Files: `src/lib/i18n.ts` (lines 114–137), `src/app/page.tsx`, `src/app/creator/page.tsx`, `src/app/user/page.tsx`, `src/app/user/chat/[id]/page.tsx`
- Impact: Inconsistent language switching experience. An agency reading the mockup cannot determine whether the intended behavior is a persistent global locale or per-page locale.
- Fix approach: Lift locale state to a React Context provider in `layout.tsx`, or use Zustand to store locale globally. Remove the `useState` from `useI18n` and read from the shared store.

---

## Known Bugs

**Character mobile display area is 192px (h-48), not the required ~60dvh:**
- Symptoms: On mobile viewports, the character animation area renders at a fixed 192px height while the requirements specify the character area should occupy ≥60% of viewport height. The chat takes over the screen visually, breaking the eroge aesthetic.
- Files: `src/components/ChatInterface.tsx` (line 89: `h-48 lg:h-full`)
- Trigger: Any mobile viewport (< 1024px wide)
- Workaround: None in current code

**`CharacterAnimation` uses `h-full` without a guaranteed height ancestor:**
- Symptoms: Next.js `Image` with `fill` requires a positioned parent with explicit height. The chain is `h-full` → `h-full` → `h-48` (mobile) or `h-full` (desktop, which propagates to the flex container). On certain viewport or flex configurations the character container collapses to zero height, making the character invisible.
- Files: `src/components/CharacterAnimation.tsx` (lines 25–32), `src/components/ChatInterface.tsx` (line 89)
- Trigger: Viewport resize at intermediate breakpoints; desktop with unusual window height
- Workaround: Set an explicit `aspect-ratio` (e.g., `aspect-[3/4]`) on the character container instead of relying on `h-full` propagation.

**Delete confirmation uses `confirm()` which is blocked in some browsers:**
- Symptoms: `confirm('本当に削除しますか？')` is used for delete confirmation in the creator dashboard. Browsers in strict iframe contexts (embedded previews, some mobile browsers) block `window.confirm()` entirely, silently failing the confirmation and never executing the delete.
- Files: `src/app/creator/page.tsx` (line 25)
- Trigger: Delete button clicked in any iframe or browser with popups blocked
- Workaround: None — the button appears to do nothing

**`setTimeout` in chat response creates a race condition on rapid input:**
- Symptoms: If a user sends messages faster than the 500ms `setTimeout` response delay, multiple pending timeouts queue responses out of order. The character may respond to message N before message N-1, or respond to old input after the component unmounts.
- Files: `src/components/ChatInterface.tsx` (lines 59–79)
- Trigger: Typing and sending multiple messages quickly; navigating away within 500ms of sending
- Workaround: None — no cleanup or cancellation on unmount

**Chat message IDs collide under rapid send:**
- Symptoms: User message ID uses `Date.now().toString()` and character response uses `(Date.now() + 1).toString()`. If two sends occur within the same millisecond, React key collisions cause rendering errors or lost messages.
- Files: `src/components/ChatInterface.tsx` (lines 48–49, 61–62)
- Trigger: Rapid repeated sends within the same millisecond
- Workaround: None

---

## Security Considerations

**NSFW metadata title exposed in page `<title>`:**
- Risk: `layout.tsx` sets `title: 'Character Chat - NSFW AI Chat Platform'`. Any staging deployment (Vercel, Netlify) exposes this in browser tabs, link previews, and search engine crawlers. Hosting providers can suspend accounts for TOS violations flagged by crawlers.
- Files: `src/app/layout.tsx` (lines 4–7)
- Current mitigation: None
- Recommendations: Use a neutral staging title (`title: 'Sekai Chat'`). Reserve explicit NSFW labeling for internal documentation only, never in rendered HTML metadata.

**No age gate screen:**
- Risk: The application serves adult-oriented content (NSFW AI character chat) with zero age verification. The landing page at `/` directly presents character selection options. FOUND-04 requirement explicitly mandates an age gate.
- Files: `src/app/page.tsx` — no age gate rendered
- Current mitigation: None
- Recommendations: Add an age gate as the first screen at `/`, blocking navigation to any character content without explicit confirmation. This is a legal and TOS requirement for adult platforms, and Phase 1 of the roadmap mandates it.

**Uploaded image creates an unrevoked object URL:**
- Risk: `CreatorForm.tsx` calls `URL.createObjectURL(file)` when a user selects an image and stores the resulting blob URL in state. This URL is never revoked (`URL.revokeObjectURL()`), causing a memory leak for each image selection during a session.
- Files: `src/components/CreatorForm.tsx` (lines 33–35)
- Current mitigation: None
- Recommendations: Call `URL.revokeObjectURL(url)` in a cleanup effect when the component unmounts or when `imagePreview` changes to a new URL.

**Image upload file type validation is frontend-only and weak:**
- Risk: `<input accept=".png,.jpg,.jpeg,.gif">` restricts the file picker dialog but does not validate actual file contents. A malicious file with a `.gif` extension but executable content passes without any server-side verification. `file.size` check also occurs only in the browser.
- Files: `src/components/CreatorForm.tsx` (lines 26–37, line 129)
- Current mitigation: Extension-based `accept` attribute only
- Recommendations: For the mockup, add a MIME type check (`file.type.startsWith('image/')`). For production, server-side validation is mandatory.

---

## Performance Bottlenecks

**`getResponse()` uses linear string search through all conversations:**
- Problem: `api.getResponse()` iterates the entire conversation array with `Array.find()` and two `String.toLowerCase().includes()` comparisons per entry on every message sent.
- Files: `src/lib/api.ts` (lines 156–170)
- Cause: Simple array search with no indexing. Scales O(n) per character's conversation set.
- Improvement path: For a mockup with 2 characters and 4–5 conversations each this is negligible. When mock data is expanded to 8–10 characters, consider a simple Map keyed by lowercased trigger phrase.

**`CharacterAnimation` runs `setInterval` + nested `setTimeout` on every mount:**
- Problem: Every `ChatInterface` render mounts a `CharacterAnimation` which starts a `setInterval(3000 + Math.random()*2000)` and nested `setTimeout(150)` for blinking. These run continuously for the lifetime of the component, even when the user is idle.
- Files: `src/components/CharacterAnimation.tsx` (lines 15–21)
- Cause: No visibility detection (Intersection Observer) to pause animation when off-screen.
- Improvement path: Add `document.visibilityState` check or pause the interval when `isTalking` triggers — this is cosmetic for a mockup but relevant if the agency uses this component as a reference.

**`next.config.js` sets `images.unoptimized: true` globally:**
- Problem: All Next.js Image optimization (WebP conversion, responsive sizing, lazy loading, blur placeholder) is disabled globally. Every `<Image>` in the app loads the full original file size.
- Files: `next.config.js` (line 7)
- Cause: Quick fix to avoid the "hostname not configured" error for external images; applied globally instead of selectively.
- Improvement path: Remove `unoptimized: true`. Add specific `remotePatterns` entries for external domains. Keep `unoptimized` only on the `CharacterAnimation` component where GIF animation must not be converted to a static WebP frame.

---

## Fragile Areas

**`src/lib/api.ts` — dual real/mock fallback pattern:**
- Files: `src/lib/api.ts` (lines 87–115)
- Why fragile: The `try { fetch(...) } catch { /* fallback to mock */ }` pattern silently swallows all fetch errors including CORS failures, network timeouts, and 500 errors. A misconfigured `NEXT_PUBLIC_API_URL` returns mock data with no warning. In development, this makes it impossible to distinguish "backend is down" from "backend connected successfully."
- Safe modification: Add an explicit `console.warn('API unavailable, using mock data:', error)` in the catch block. For production builds, the fallback should be removed entirely.
- Test coverage: Zero — no tests exist in the project.

**`useI18n()` translation lookup with silent fallback to key string:**
- Files: `src/lib/i18n.ts` (lines 121–133)
- Why fragile: If a translation key does not exist (typo, missing key in one locale), `t('key')` silently returns the raw key string (`"creator.upload.name"`) rather than throwing or warning. Broken translations render as raw dot-separated strings in the UI, which are only noticed during manual testing.
- Safe modification: In development mode, add a `console.warn` when a key resolves to the fallback. Consider a TypeScript-safe key type derived from the translations object structure.
- Test coverage: Zero.

**`CharacterCard` wraps `<button>` inside `<Link>` (invalid HTML nesting):**
- Files: `src/components/CharacterCard.tsx` (lines 33–35, 40–43)
- Why fragile: `<Link href="..."><button>...</button></Link>` generates `<a><button>` which is invalid HTML (interactive element inside interactive element). Browsers handle it inconsistently: some fire click events on both, some only on the outer anchor, some fail keyboard navigation.
- Safe modification: Replace `<Link><button>` with `<Link className="w-full btn-gradient ...">` treating the Link itself as the styled button, or use Next.js `router.push()` inside an `onClick` on the button.
- Test coverage: Zero.

**Locale state reset on navigation breaks the language-switch UX:**
- Files: `src/lib/i18n.ts`, all page components
- Why fragile: Each page independently instantiates locale state via `useState`. Any navigation resets locale to `'ja'` (default). If the roadmap adds more pages, every new page must manually thread locale through props or independently re-initialize — the pattern does not scale.
- Safe modification: Migrate locale to a shared React Context or Zustand store defined at `layout.tsx` level before the number of pages grows.
- Test coverage: Zero.

---

## Scaling Limits

**In-memory character array:**
- Current capacity: 2 seed characters; growable to however many fit in memory
- Limit: All characters are lost on module reload, server restart, or Next.js HMR cycle. Cannot survive page refresh in production builds (SSR re-evaluates the module, re-initializing the array).
- Scaling path: Replace with localStorage for persistence in the mockup; replace with a real database when productionizing.

**Conversation responses are entirely static and keyed by character ID:**
- Current capacity: 5 hardcoded conversation pairs per character in `conversations` object in `api.ts`
- Limit: Any character without an entry in `conversations` receives the same generic default responses. New characters created via the upload form always get generic responses.
- Scaling path: For the mockup, add a conversation set for each of the 8–10 planned mock characters. For production, replace with real AI inference.

---

## Dependencies at Risk

**`next: "^14.0.0"` while Next.js 15 is current:**
- Risk: Next.js 15 changed caching defaults, async `cookies()`/`headers()` APIs, and has React 19 as a peer dependency. If the dev agency scaffolds a new project on Next.js 15 using this mockup as reference, patterns around `useRouter`, `useParams`, and client/server component boundaries will behave differently.
- Impact: Agency may inherit wrong patterns without realizing the version mismatch.
- Migration plan: Add a `TECH-NOTES.md` noting the locked version and why. The research stack doc already documents this decision — surface it in the codebase itself.

**`framer-motion: "^11.0.0"` (package renamed to `motion` at v12):**
- Risk: `framer-motion` at v11 is not the current canonical package name. The library was rebranded to `motion` and the new package is `npm install motion`. Version 12+ ships under the new name. `framer-motion` v11 continues to receive security patches but is not the actively developed package.
- Impact: Minor — for a mockup this is low risk. Agency building the real product should use `motion` instead.
- Migration plan: Note in documentation that `framer-motion` is the legacy package name. No code change required for this mockup.

---

## Missing Critical Features

**Age gate screen (FOUND-04):**
- Problem: No age verification screen exists. The app directly renders character content on all routes. This is a Phase 1 roadmap requirement that has not been implemented.
- Blocks: The entire user-facing flow cannot be considered compliant with adult platform standards without it.

**No `src/lib/mockData.ts` with expanded character set:**
- Problem: Phase 1 success criteria explicitly require a `src/lib/mockData.ts` with 8–10 varied character entries including pricing tiers, KPI arrays, and edge-case data. Currently only 2 characters exist embedded in `api.ts`.
- Blocks: The browse grid, creator dashboard, and analytics screens cannot be stress-tested. Pitfall 4 (from research) warns this will cause layout failures under realistic data.

**No payment gate / paywall screen:**
- Problem: There is no paywall screen between character selection and chat. Requirements PAY-01 and PAY-02 mandate a mock payment flow. Users navigate directly from character card to chat with no payment step.
- Blocks: Phase 3 (User Discovery Flow) cannot be marked complete.

**No character profile detail page:**
- Problem: `CharacterCard` links directly to `/user/chat/[id]` with no intermediate profile page. Requirements PROFILE-01 through PROFILE-03 mandate a character detail page with images, personality summary, tags, and pricing tiers.
- Blocks: Phase 3 (User Discovery Flow) cannot be marked complete.

**No creator analytics or KPI dashboard:**
- Problem: The creator dashboard (`/creator/page.tsx`) shows only a character card grid. No analytics, no KPI stats, no charts. Requirements DASH-01 through ANALYTICS-02 cover these features.
- Blocks: Phase 5 (Creator Dashboard and Analytics) cannot be started.

---

## Test Coverage Gaps

**Zero test files in the entire project:**
- What's not tested: All application logic, all components, all API functions, all i18n key resolution, all form validation
- Files: `src/lib/api.ts`, `src/lib/i18n.ts`, `src/components/*.tsx`, `src/app/**/*.tsx`
- Risk: Any refactoring of mock data, API functions, or component behavior breaks silently. The `getResponse()` matching logic, ID generation, and locale fallback behavior are all completely untested.
- Priority: Medium — this is a frontend mockup, not a production system. However, the zero-test baseline means any future contributor cannot safely refactor any file.

---

*Concerns audit: 2026-03-10*
