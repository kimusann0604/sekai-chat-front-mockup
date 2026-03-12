---
phase: quick-hashimoto-feedback
plan: 1
subsystem: creator-form, chat, creator-dashboard, edit-page
tags: [hashimoto-feedback, thumbnail, comments, delete-modal]
dependency_graph:
  requires: []
  provides: [thumbnail-upload-ui, functional-comments, delete-danger-zone]
  affects: [CreatorForm, ChatPage, CreatorDashboard, EditPage]
tech_stack:
  added: []
  patterns: [local-state-comments, modal-confirmation, danger-zone-pattern]
key_files:
  created: []
  modified:
    - src/components/CreatorForm.tsx
    - src/app/user/chat/[id]/page.tsx
    - src/app/creator/page.tsx
    - src/app/creator/edit/[id]/page.tsx
decisions:
  - Used `creator.editPage.cancelButton` i18n key (not `common.cancel` which does not exist)
  - Reused existing thumbnail state/ref/handler in CreatorForm -- only added JSX section
  - Posted comments stored in local state as string array (mockup-appropriate)
metrics:
  duration: 2 min
  completed: "2026-03-12T05:39:04Z"
---

# Quick Task 1: Implement 3 Remaining Hashimoto Feedback Items

Thumbnail upload UI wired to existing CreatorForm state/handlers, functional comment input with send button and posted comment bubbles on chat page, delete button moved from dashboard cards to edit page danger zone with modal confirmation.

## Changes Made

### 1. CreatorForm.tsx -- Thumbnail Upload Section
- Added a new `border border-gray-200 rounded-xl` section below the 2-column image/form grid and above the submit button
- Shows 80x80 preview with hover-to-remove overlay when thumbnail is set
- Shows dashed border placeholder with click-to-upload when empty
- "Select Thumbnail" text button triggers the existing `thumbnailInputRef`
- Hidden file input wired to existing `handleThumbnailChange` handler
- Uses existing i18n keys: `creator.upload.thumbnail`, `creator.upload.thumbnailHint`, `creator.upload.thumbnailUpload`

### 2. Chat Page -- Functional Comment Input
- Added `commentText` and `postedComments` local state
- Added `handleSendComment` function that trims, appends to posted list, and clears input
- Replaced `readOnly` input with interactive input bound to `commentText` + onChange + onKeyDown (Enter to send)
- Added teal send button with `user.chat.commentSend` label, disabled when input is empty
- Posted comments render as `bg-teal-50` rounded bubbles between existing preview and input
- Existing `character.commentPreview` still shows at the top

### 3. Creator Dashboard -- Remove Delete Button
- Removed the entire delete icon button block (trash icon) from the card header area in `page.tsx`
- Cards now only show avatar, name, tagline, and status badge in the header

### 4. Edit Page -- Danger Zone with Delete Modal
- Added `showDeleteModal` state
- Added danger zone section after the form card: red-bordered box with title, description, and delete button
- Added fixed-position backdrop modal with:
  - Red trash icon in circular badge
  - Confirmation title and text
  - Cancel button (using `creator.editPage.cancelButton` key) and red Delete button
  - Backdrop click to dismiss
  - Confirm triggers `api.deleteCharacter(id)` then `router.push('/creator')`

## Verification

- `npx next build` completed successfully with 0 errors
- All 4 files modified, build output clean

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 3 - Blocking] Used `creator.editPage.cancelButton` instead of `common.cancel`**
- **Found during:** Task 1 (edit page modal)
- **Issue:** The plan referenced `common.cancel` i18n key which does not exist in the translations
- **Fix:** Used `creator.editPage.cancelButton` which exists in both ja and en locales
- **Files modified:** src/app/creator/edit/[id]/page.tsx
- **Commit:** 3a3cac8

## Commits

| Task | Commit | Message |
|------|--------|---------|
| 1 | 3a3cac8 | feat(quick-1): add thumbnail upload, functional comments, move delete to edit page |

## Self-Check: PASSED

- All 4 modified files exist on disk
- Commit 3a3cac8 verified in git log
