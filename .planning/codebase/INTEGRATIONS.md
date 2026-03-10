# External Integrations

**Analysis Date:** 2026-03-10

## APIs & External Services

**Backend REST API:**
- Custom backend - Character CRUD and conversation data
  - SDK/Client: Native `fetch` API via `src/lib/api.ts`
  - Auth: None configured
  - Base URL: `NEXT_PUBLIC_API_URL` env var (defaults to `http://localhost:8000`)
  - Endpoints consumed:
    - `GET /api/characters` - Published characters list
    - `GET /api/characters/all` - All characters (creator view)
    - `GET /api/characters/:id` - Single character
  - Fallback: All API calls fall back to in-memory mock data on network failure (try/catch in every method)

**Note:** The backend is not yet implemented. The frontend has a fully functional mock layer in `src/lib/api.ts` that operates entirely in-memory. Write operations (create, update, delete, publish) only mutate the in-memory array and never hit the backend.

## Data Storage

**Databases:**
- None - No database client or ORM is installed
- All character data is stored in a module-level JavaScript array in `src/lib/api.ts` (ephemeral, lost on page reload)

**File Storage:**
- Local filesystem only - Character images served from `public/characters/` (e.g., `public/characters/sample1.gif`)
- Uploaded images use `URL.createObjectURL()` for preview, stored as blob URLs (not persisted)

**Caching:**
- None - No caching layer configured

## Authentication & Identity

**Auth Provider:**
- None - No authentication system is present
- There is no login, session, or user identity concept in the current codebase
- Creator and user modes are accessed by direct URL navigation (`/creator`, `/user`)

## Monitoring & Observability

**Error Tracking:**
- None - No error tracking service integrated

**Logs:**
- Browser console only - API errors are silently caught and swallowed in `src/lib/api.ts` (empty catch blocks)

## CI/CD & Deployment

**Hosting:**
- Not configured - No deployment platform specified
- `Dockerfile` present for containerized deployment, but runs dev server (`npm run dev`) rather than production build

**CI Pipeline:**
- None - No CI/CD configuration files found (no `.github/`, no `ci.yml`, etc.)

## Browser APIs Used

**Web Speech API:**
- `window.speechSynthesis` - Used in `src/components/ChatInterface.tsx` for text-to-speech character voice playback
- Language support: `ja-JP` and `en-US` based on active locale
- Graceful degradation: falls back to a 1-second timeout if `speechSynthesis` is not available

## Environment Configuration

**Required env vars:**
- `NEXT_PUBLIC_API_URL` - Backend base URL (optional; defaults to `http://localhost:8000`)

**Secrets location:**
- No secrets management in place; no `.env` files present

## Webhooks & Callbacks

**Incoming:**
- None

**Outgoing:**
- None

## Internationalization

**i18n System:**
- Custom implementation in `src/lib/i18n.ts` - No third-party i18n library
- Supported locales: `ja` (Japanese, default) and `en` (English)
- Implementation: `useI18n()` React hook using `useState` - locale state is per-component tree, not global
- Translation strings: Hardcoded in `src/lib/i18n.ts` as a nested TypeScript object
- Language toggle: `LanguageSwitcher` component (`src/components/LanguageSwitcher.tsx`)

---

*Integration audit: 2026-03-10*
