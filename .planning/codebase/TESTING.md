# Testing Patterns

**Analysis Date:** 2026-03-10

## Test Framework

**Runner:** Not configured

No test runner is installed or configured. There are no test files (`*.test.*`, `*.spec.*`) in the project. No Jest, Vitest, Playwright, or Cypress configuration files exist.

**Assertion Library:** None

**Run Commands:**
```bash
# No test commands configured in package.json
# Only available script for code quality:
npm run lint    # Next.js ESLint lint check
```

## Test File Organization

**Location:** Not applicable — no tests exist

**Naming:** Not established

**Structure:** Not established

## Test Coverage

**Requirements:** None enforced

**Current coverage:** 0% — no test files present

## What Would Need to Be Tested

Given the codebase structure, these areas have the highest testable logic:

**`src/lib/api.ts` — API client module:**
- `api.getCharacters()` — fetch with fallback to in-memory mock
- `api.createCharacter()` — ID generation, timestamp assignment
- `api.updateCharacter()` — partial update, `updatedAt` refresh
- `api.deleteCharacter()` — filter behavior on in-memory array
- `api.getResponse()` — fuzzy string matching and random default response selection
- `api.getConversations()` — locale-aware conversation lookup with fallback

**`src/lib/i18n.ts` — i18n hook:**
- `useI18n()` hook — locale toggle, `t()` key resolution
- `t()` — dot-separated key lookup, missing key fallback behavior

**`src/components/ChatInterface.tsx`:**
- `handleSend()` — input validation, message append, state update
- `handleKeyDown()` — Enter key submit, Shift+Enter passthrough
- `useEffect` greeting — locale-dependent initial message

**`src/components/CreatorForm.tsx`:**
- `handleImageChange()` — file size validation (5MB limit)
- `handleSubmit()` — form data pass-through to `onSubmit`

## Recommended Test Stack (Not Yet Installed)

For this Next.js 14 + TypeScript stack, the standard approach would be:

**Unit/Integration Tests:**
```json
"devDependencies": {
  "jest": "^29.x",
  "@types/jest": "^29.x",
  "jest-environment-jsdom": "^29.x",
  "@testing-library/react": "^14.x",
  "@testing-library/user-event": "^14.x",
  "@testing-library/jest-dom": "^6.x"
}
```

**Config file to create:** `jest.config.ts`
```typescript
import type { Config } from 'jest';
import nextJest from 'next/jest';

const createJestConfig = nextJest({ dir: './' });

const config: Config = {
  testEnvironment: 'jsdom',
  setupFilesAfterFramework: ['<rootDir>/jest.setup.ts'],
};

export default createJestConfig(config);
```

**Test file location:** Co-located with source files at `src/lib/api.test.ts`, `src/lib/i18n.test.ts`, `src/components/__tests__/CharacterCard.test.tsx`

## Mocking Approach (When Tests Are Added)

**What to mock:**
- `fetch` global for API tests (test fallback behavior without real server)
- `window.speechSynthesis` in `ChatInterface` tests (browser API not in jsdom)
- `next/navigation` (`useRouter`, `useParams`) for page component tests
- `next/image` for component render tests (simplify Image mock)

**Pattern for fetch mock:**
```typescript
global.fetch = jest.fn().mockRejectedValue(new Error('Network error'));
// Then verify fallback to in-memory data
```

**Pattern for router mock:**
```typescript
jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: jest.fn() }),
  useParams: () => ({ id: '1' }),
}));
```

## Test Types

**Unit Tests:**
- Target: `src/lib/api.ts` pure functions and fallback logic
- Target: `src/lib/i18n.ts` `useI18n` hook and `t()` translation logic

**Integration Tests:**
- Target: Page components with mocked API calls
- Target: Form submission flows in `CreatorForm`

**E2E Tests:** Not used — no Playwright or Cypress installed

## Priority Order for Adding Tests

1. `src/lib/api.ts` — pure business logic, no DOM required, highest value
2. `src/lib/i18n.ts` — pure hook logic, testable with `@testing-library/react`'s `renderHook`
3. `src/components/CreatorForm.tsx` — file validation logic, form submission
4. `src/components/ChatInterface.tsx` — message send, key handling, greeting generation
5. Page components — requires more mocking infrastructure

---

*Testing analysis: 2026-03-10*
