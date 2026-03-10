# Feature Landscape

**Domain:** C2C NSFW anime character interaction platform (frontend mockup)
**Researched:** 2026-03-10
**Reference platforms:** OnlyFans (creator dashboard, monetization), Pornhub creator pages (content discovery, browsing), Character.AI (chat interaction), SillyTavern Visual Novel mode (character display layout), Janitor AI / CrushOn AI (NSFW character browsing)

---

## Table Stakes

Features users expect from day one. Missing any of these = product feels unfinished or untrustworthy.

### User-Facing Table Stakes

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| Character browse/discovery page | Every AI character platform has a grid of browsable characters — users expect to start here | Low-Med | Dark theme grid, card per character with thumbnail, name, short tagline, price indicator |
| Character profile page | Standard across all reference platforms — users need to evaluate a character before paying | Med | Avatar/preview image, name, personality summary, tags, creator name, pricing tier, CTA button |
| Payment / unlock gate page | OnlyFans, CrushOn AI, every subscription app uses this as a hard paywall before interaction | Med | Shows character preview, price, what user gets, single CTA "Unlock / Pay" — click-through mock |
| Chat interaction page (desktop) | Core product screen — eroge/VN style: large character area + narrow chat sidebar | High | Large character video/animation area (~70% width), chat panel on right (~30%); character display is the centerpiece |
| Chat interaction page (mobile) | Same principle adapted for portrait screens — character area top, chat below | High | Character display top half, scrollable chat bottom half, text input pinned at bottom |
| Creator character profile setup form | OnlyFans, Janitor AI — creators expect a form with name, avatar, personality, pricing | Med | Name field, multi-image upload zone, personality/backstory textarea, tags input, pricing settings |
| Creator multi-image / sketch upload UI | Explicitly called out in PROJECT.md — must be immediately obvious multiple files can be uploaded | Med | Drag-and-drop zone, file list with thumbnails, add-more button, clear "Upload multiple images" label |
| Creator KPI dashboard | OnlyFans/Pornhub creator page inspiration — every creator-facing platform has analytics | Med | Per-character cards with graphs: impressions, conversations/sessions, earnings over time |
| Responsive layout (desktop + mobile) | Both layouts equally prioritized per PROJECT.md | High | Every screen needs both breakpoints designed |
| Dark theme | Universal convention for adult/NSFW platforms and anime apps | Low | Dark background (#0D0D0D to #1A1A1A range), accent color contrasts, light text |

### Creator-Facing Table Stakes

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| Creator dashboard home | Landing screen after creator login — shows portfolio of their characters | Low | Grid of the creator's own characters, each showing key stats (conversations, earnings) |
| Per-character analytics graphs | OnlyFans creators expect impressions + earnings graphs with time-range selection | Med | Line or bar charts for impressions, conversations per day/week/month |
| Character list / management view | Creators need to see all uploaded characters at a glance | Low | Table or card grid: character name, status (published/draft), short stats, edit/delete actions |
| Character edit flow | Once created, creator needs to update character settings | Med | Same form as creation, pre-populated |
| Pricing configuration UI | OnlyFans model — per-character subscription or PPV price | Low | Price input fields, subscription tier toggle (free preview vs. paid access) |

---

## Differentiators

Features that set Sekai Chat apart. Not universally expected in this space, but create strong perceived value.

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| Full-bleed video/animation character display | Most AI chat apps show a small avatar thumbnail. Sekai Chat uses large-format animation as the centrepiece — eroge visual novel feel | Med | Video element or animated GIF fills left ~70% of chat screen; character "reacts" by switching states |
| Character "personality preview" card on browse | Beyond just a name and image — short personality teaser shown in browse grid (tagline + mood tags) | Low | Adds discoverability signal; users can sense character vibe before clicking in |
| Creator IP certification badge | Illustrators upload certified original IP — badge or marker on character cards/profiles signals authenticity | Low | Visual trust signal; differentiates from AI-generated mass characters |
| Multi-image sketch upload with visual progress | Upload flow showing multiple reference sketches simultaneously, with thumbnails and per-file progress | Med | Better UX than single-file upload input; signals the platform was built for illustrators |
| Character tag cloud on profile | Genre, personality type, scenario tags (e.g., "tsundere", "fantasy", "romance") in browsable chip format | Low | Standard on Janitor AI (70+ tags); expected by anime fans for discovery |
| Tiered character access pricing display | Show free preview tier + paid full access tier on same character profile — like OnlyFans free vs. paid feed | Low | Single paywall CTA is minimum; tiered display shows more value |
| Creator earnings breakdown by character | Per-character revenue line items (subscriptions, conversations) — not just a total | Med | Inspired by FansMetric / OnlyFans third-party dashboard tools |
| Mobile chat haptic-style micro-interactions | Character animation state changes on each message — subtle but immersive; matches eroge mobile games | High | Out of scope for static mockup — flag for dev agency: add skeleton/placeholder states |

---

## Anti-Features

Things to deliberately NOT build in this mockup. Avoids scope creep and misleading the dev agency.

| Anti-Feature | Why Avoid | What to Do Instead |
|--------------|-----------|-------------------|
| Working AI chat responses | Out of scope — no real AI integration; adding fake streaming text creates false expectations | Show static chat bubbles as design reference; include "AI typing..." indicator as placeholder |
| Real payment processing UI (card forms, Stripe embed) | Mock only — no real payment; detailed form adds confusion about what is and isn't real | Show a single "Pay and Unlock" CTA button that navigates to the chat screen — no card entry form |
| User authentication screens (login/signup) | Explicitly out of scope in PROJECT.md | If screens are needed for flow continuity, show as greyed-out or "not in scope" annotation |
| Admin panel / moderation queue | Adds complexity beyond what a dev agency needs as visual reference for the core product | Omit entirely from mockup |
| Notification system (push, in-app bell) | Not a primary screen — secondary feature that adds noise | If nav has a bell icon, it can be decorative/non-functional |
| Creator income tax / payout settings | Financial backend detail not relevant to UI visual reference | Omit from dashboard; note in nav as "Payout Settings [not in scope]" if needed |
| Creator live streaming UI | Major distinct feature set (OnlyFans Live); far outside this project scope | Not included |
| User social feed / following timeline | Adds social network complexity (OnlyFans has this); Sekai Chat focuses on character interaction, not social graph | Not included |
| Content piracy protection UI (watermarks, DRM notices) | Backend concern, not a meaningful mockup screen | Omit |
| Review / comment system on characters | Adds complexity; not a stated requirement | Omit from mockup |

---

## Screen Inventory

All screens needed for a complete mockup, mapped to their category.

### User Screens

| Screen | Description | Priority |
|--------|-------------|----------|
| Browse / Discovery page | Grid of character cards, filter/sort bar, search | Must have |
| Character profile page | Single character detail: images, description, tags, pricing, CTA | Must have |
| Payment gate / unlock page | Paywall before chat: character preview, price, "Unlock" button | Must have |
| Chat page — desktop | Large animation area left, chat panel right | Must have |
| Chat page — mobile | Animation area top, chat bottom, input pinned | Must have |

### Creator Screens

| Screen | Description | Priority |
|--------|-------------|----------|
| Creator dashboard home | Overview of all characters + aggregate stats | Must have |
| Character list / management | Table or card grid of creator's characters | Must have |
| Per-character analytics view | Impression + conversation graphs, revenue for one character | Must have |
| Character create / upload form | Multi-image upload, name, personality, pricing | Must have |
| Character edit form | Same as create, pre-populated | Should have |

---

## Feature Dependencies

```
Browse page → Character profile page → Payment gate → Chat page (desktop + mobile)
Character create form → Character list → Per-character analytics → Creator dashboard home
Multi-image upload (component) → Character create form → Character edit form
Payment gate → [depends on] Character profile page (carries character data forward)
Chat page desktop layout → Chat page mobile layout (same component, different breakpoint)
```

---

## MVP Screen Recommendation

For the mockup to function as a complete dev agency reference, prioritize these in order:

1. **Chat page (desktop)** — the product's signature screen; get this right first
2. **Chat page (mobile)** — same layout logic, different breakpoint
3. **Browse / discovery page** — entry point for users
4. **Character profile page** — the decision screen before payment
5. **Payment gate** — click-through mock unlocking chat
6. **Creator character upload form** — with multi-image upload UI
7. **Creator KPI dashboard** — with per-character graphs
8. **Character list / management** — simple table/grid

Defer (nice-to-have):
- **Character edit form** — same as create form; low marginal value in mockup
- **Creator earnings breakdown per character** — secondary analytics depth

---

## Confidence Assessment

| Finding | Confidence | Source |
|---------|------------|--------|
| Dark theme is universal on NSFW/anime platforms | HIGH | Direct observation across Character.AI, Janitor AI, CrushOn AI, multiple UX analyses |
| Eroge-style layout (large character + narrow chat) is established pattern | HIGH | SillyTavern VN mode docs, AiVerse, Mel AI, Rolemantic AI — all use this layout |
| OnlyFans creator dashboard KPI structure | HIGH | Multiple OnlyFans analytics guides, FansMetric, CreatorHero docs |
| Payment gate before chat access | HIGH | CrushOn AI, Candy AI, Tipsy Chat — all use hard paywall before interaction |
| Character card fields (name, tags, personality, avatar, backstory) | HIGH | Janitor AI creation guide, Character.AI docs, HammerAI character card guide |
| Multi-image upload expectation for illustrators | MEDIUM | Inferred from project requirements + standard creative platform patterns (not directly observed in reference apps) |
| IP certification badge as differentiator | LOW | Derived from project context; no direct market precedent found — novel concept |

---

## Sources

- [OnlyFans Analytics: Boost Your Success with Data — Supercreator](https://www.supercreator.app/guides/onlyfans-analytics)
- [OnlyFans Analytics 2026: 15 KPIs — SirenCY](https://www.sirency.com/blog/onlyfans-analytics-metrics-tracking-guide)
- [OnlyFans Dashboard Creation Guide — Olys AI](https://www.olys.ai/blog-posts/onlyfans-dashboard-creation-guide)
- [Essential OnlyFans Clone App Features — Emizentech](https://emizentech.com/blog/onlyfans-clone-app-features.html)
- [Character.AI in 2026: Features, Usage Guide — Autoppt](https://autoppt.com/blog/character-ai-evolution-complete-guide/)
- [Character.AI Community Update September 2025 — C.AI Help Center](https://support.character.ai/hc/en-us/articles/41760067000475-Community-Update-September-2025)
- [Visual Novel (VN) Mode — SillyTavern Docs](https://docs.sillytavern.app/usage/user-settings/visual-novel/)
- [Best AI Waifu Chat and Generator Apps 2025 — Greenbot](https://www.greenbot.com/ai-waifu/)
- [9 Best NSFW AI Chatbot Apps of 2025 — Tipsy Chat Blog](https://tipsy.chat/blog/9-best-nsfw-ai-chatbot-apps-of-2025)
- [Paywall Design Pattern — UI Patterns](https://ui-patterns.com/patterns/Paywall)
- [How to Design a High-Converting Subscription App Paywall — Apphud](https://apphud.com/blog/design-high-converting-subscription-app-paywalls)
- [UX Lessons from Pornhub — Medium / Arun Varghese Kurian](https://medium.com/@designthad/ux-lessons-from-pornhub-insights-from-an-nsfw-website-a0825c43a8e6)
- [Janitor AI Character Creation Guide — AI Art Revolution](https://aiartrevolution.com/create-your-first-janitor-ai-character/)
- [Creating Your First AI Character Card: Tips — HammerAI](https://www.hammerai.com/blog/ai-character-card-tips)
- [Character.AI in 2026: AI Role-Play Revolution — Medium/AI Tools Hub](https://aitoolshub.medium.com/character-ai-in-2026-the-ai-role-play-revolution-thats-hooking-millions-3ee6a9c8ab5c)
- [Best AI Character Chat in 2026 — Talefy AI](https://talefy.ai/blog/best-ai-character-chat-in-2026)
