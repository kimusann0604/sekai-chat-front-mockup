# Technology Stack

**Analysis Date:** 2026-03-10

## Languages

**Primary:**
- TypeScript 5.x - All application source code in `src/`
- TSX - React component files throughout `src/app/` and `src/components/`

**Secondary:**
- CSS - Global styles in `src/styles/globals.css`
- JavaScript - Config files: `next.config.js`, `tailwind.config.js`, `postcss.config.js`

## Runtime

**Environment:**
- Node.js 20 (Alpine) - Specified in `Dockerfile` as `node:20-alpine`

**Package Manager:**
- npm - `package.json` present
- Lockfile: Not committed (only `package.json` found; no `package-lock.json` confirmed in root)

## Frameworks

**Core:**
- Next.js ^14.0.0 - App Router, SSR/CSR hybrid (`src/app/` directory structure)
- React ^18.2.0 - UI component library
- React DOM ^18.2.0 - DOM rendering

**Styling:**
- Tailwind CSS ^3.4.0 - Utility-first CSS framework, configured in `tailwind.config.js`
- PostCSS ^8.4.0 - CSS processing pipeline, configured in `postcss.config.js`
- Autoprefixer ^10.4.0 - CSS vendor prefix automation

**Animation:**
- Framer Motion ^11.0.0 - Listed as a dependency in `package.json` but not yet used in any source file (no imports detected)

**Testing:**
- Not configured - No test runner or test files present

**Build/Dev:**
- Next.js CLI - `next dev`, `next build`, `next start`, `next lint`
- Docker - `Dockerfile` uses Node 20 Alpine, exposes port 3000

## Key Dependencies

**Critical:**
- `next` ^14.0.0 - Full-stack React framework with App Router, handles routing, SSR, image optimization
- `react` ^18.2.0 - Core UI framework
- `framer-motion` ^11.0.0 - Animation library (installed but not yet used)

**Infrastructure:**
- `typescript` ^5.0.0 - Type safety, strict mode enabled (`tsconfig.json`)
- `tailwindcss` ^3.4.0 - Styling system with custom design tokens
- `@types/node` ^20.0.0 - Node.js type definitions
- `@types/react` ^18.2.0 - React type definitions
- `@types/react-dom` ^18.2.0 - React DOM type definitions

## Configuration

**TypeScript:**
- Config: `tsconfig.json`
- Strict mode: enabled
- Path alias: `@/*` maps to `./src/*`
- Module resolution: `bundler`

**Next.js:**
- Config: `next.config.js`
- React strict mode: enabled
- Image domains allowed: `localhost`, `via.placeholder.com`
- Image optimization: disabled (`unoptimized: true`)

**Tailwind:**
- Config: `tailwind.config.js`
- Custom color palette: `primary` (dark navy), `secondary` (pink `#FF6B9D`), `teal` shades
- Custom gradients: `gradient-primary`, `gradient-card`
- Custom font: Inter, SF Pro Display, system fonts
- Custom animations: `blink`, `sway`, `talk` (for character animations)

**Environment:**
- `NEXT_PUBLIC_API_URL` - Backend API base URL, defaults to `http://localhost:8000` (read in `src/lib/api.ts`)
- No `.env` files present; environment variable must be injected at runtime

**Build:**
- Docker: `Dockerfile` in project root (development mode only - runs `npm run dev`)

## Platform Requirements

**Development:**
- Node.js 20+
- npm
- Docker optional (Dockerfile provided for containerized dev)

**Production:**
- Not explicitly configured - Dockerfile runs dev server, not production build
- Next.js build target: standard Node.js server (`next start`)

---

*Stack analysis: 2026-03-10*
