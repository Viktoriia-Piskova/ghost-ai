# Progress Tracker

Update this file whenever the current phase, active feature, or implementation state changes.

## Current Phase

- Foundation (Phase 1)

## Current Goal

- Spec 07 implemented; pending a manual check in the browser (signed in). Next unit to be defined.

## Completed

- 01 Design System: shadcn/ui (base-nova, Base UI primitives) with Button, Card, Dialog, Input, Tabs, Textarea, ScrollArea in `components/ui/` (unmodified); `lucide-react` installed; `lib/utils.ts` exports `cn()`; dark-only theme tokens added to `app/globals.css` and shadcn variables mapped onto them; `<html>` carries the `dark` class. Verified: tsc, lint, and `next build` pass.

- 02 Editor chrome: `components/editor/editor-navbar.tsx` (sidebar toggle with PanelLeftOpen/Close), `components/editor/project-sidebar.tsx` (floating, slide-in, Projects/Shared tabs with empty states, New Project button), and `components/editor/app-dialog.tsx` (token-styled dialog pattern with title, description, footer; no dialogs built yet). Verified: tsc and eslint pass. Mounted at `/editor` via `app/editor/page.tsx` → `components/editor/editor-shell.tsx` (client component owning sidebar open state; empty `<main>` placeholder for the future canvas).

- 03 Auth: Clerk (`@clerk/nextjs`, `@clerk/ui`) wired in. `ClerkProvider` in `app/layout.tsx` with dark theme + CSS-variable overrides (`lib/clerk-appearance.ts`); `/sign-in` and `/sign-up` pages use a two-panel `components/auth/auth-layout.tsx`; `proxy.ts` protects everything except the sign-in/sign-up routes; `/` redirects to `/editor` or `/sign-in`; `UserButton` in the editor navbar. Clerk skills installed project-locally in `.claude/skills/`. Verified: tsc, eslint, `next build`, `clerk doctor`; unauthenticated `/editor` redirects to `/sign-in`. Not yet verified: a real sign-in in the browser.

- 04 Dialogs: `/editor` home (`components/editor/editor-home.tsx`) with heading, description, and `New Project` button; Create/Rename/Delete dialogs in `components/editor/project-dialogs.tsx` (composing `AppDialog`; live slug preview, rename prefilled + autofocus + Enter submits, destructive delete); `hooks/use-project-dialogs.ts` owns dialog, form, and loading state; sidebar project items with rename/delete actions for owned projects only, plus a mobile backdrop scrim that closes the sidebar. Mock data and `slugify` in `lib/projects.ts`. No API calls or persistence. Verified: tsc and eslint pass. Not yet verified: manual check in the browser.

- 05 Prisma: `prisma/models/project.prisma` (`Project`, `ProjectStatus` enum, `ProjectCollaborator` with cascade delete, unique project/email, indexes per spec); `lib/prisma.ts` cached singleton (Accelerate for `prisma+postgres://`, otherwise `@prisma/adapter-pg`; cached on `globalThis` outside production); migration `20261208113316_init` applied and client generated to `app/generated/prisma`. Added `@prisma/extension-accelerate` (required for the Accelerate branch). Verified: migration, generate, `npm run build`. Not wired to any API yet.

- 06 Project APIs: `app/api/projects/route.ts` (GET list own projects, POST create; missing/blank name → `Untitled Project`, cuid IDs from schema) and `app/api/projects/[projectId]/route.ts` (PATCH rename, DELETE; owner-only). Clerk `userId` is `ownerId`. Responses: `401` unauthenticated, `403` non-owner, `404` missing project, `400` invalid body. Helpers in `lib/api-response.ts` and `lib/project-input.ts`. `proxy.ts` now lets `/api/projects*` through so handlers return a JSON 401 (Clerk's `auth.protect()` would give 404). Fixed `lib/prisma.ts` to type the client as `PrismaClient` (the union type made methods uncallable). Verified: `npm run build`. Not yet exercised against a live authenticated session. UI not wired.

- 07 Wire editor and API: `/editor` is a server component (Suspense-wrapped for Cache Components) that loads owned + shared projects via `lib/project-data.ts` (`getSidebarProjects`; shared = collaborator email match) and passes both lists to the sidebar. `hooks/use-project-actions.ts` (renamed from `use-project-dialogs`) owns dialog state and calls `POST/PATCH/DELETE /api/projects`: create generates a 6-char suffix, builds room ID `<slug>-<suffix>`, sends it as the project `id`, then navigates to `/editor/[projectId]`; rename refreshes; delete redirects to `/editor` when deleting the active workspace, otherwise refreshes. Create dialog previews the room ID, rename is prefilled, delete shows the name; API errors show in the dialogs. `POST /api/projects` now accepts an optional slug `id` (409 on collision) so project ID == Liveblocks room ID. Added a minimal `/editor/[projectId]` workspace page (name placeholder; canvas later). Mock projects removed. Verified: `npm run build`, eslint. Not yet verified: manual run against a live signed-in session.

- 08 Editor workspace shell: route renamed to `app/editor/[roomId]/page.tsx` (server component): signed-out → redirect `/sign-in`; missing or unauthorized project → `components/editor/access-denied.tsx` (lock icon, message, link to `/editor`). `lib/project-access.ts` has `getCurrentIdentity()` (Clerk userId + primary email) and `getProjectIfAccessible()` (owner or collaborator). `EditorShell` takes optional `activeProject`: navbar shows project name + Share button (no behavior) + AI sidebar toggle; sidebar highlights the current room; central dark canvas placeholder; right AI sidebar placeholder (hidden below `md`). No canvas, Liveblocks, AI chat, or sharing logic. Verified: tsc, eslint, `npm run build`. Not yet verified: manual check in a signed-in browser.

## In Progress

- None. (08 implemented; see Completed.)

## Next Up

- Add the next planned feature unit here.

## Open Questions

- Add unresolved product or implementation questions here.

## Architecture Decisions

- shadcn's current CLI generates components that import `cn` from the official `cn` package (shadcn-ui/cn, clsx + tailwind-merge replacement); `lib/utils.ts` re-exports it so `@/lib/utils` remains the project entry point. Do not edit `components/ui/*` to change this.
- Theme tokens from `ui-context.md` live in `:root` of `globals.css` (dark values only); shadcn semantic vars (`--background`, `--primary`, ...) alias them. Primary = brand cyan.

## Session Notes

- The Prisma config file is `prisma7.config.ts` (not auto-detected); run the CLI with `--config prisma7.config.ts`.
- The spec assumed dark theme tokens already existed in `globals.css`; it only contained `@import "tailwindcss"`, so the tokens were added from `ui-context.md`. Tailwind utility names beyond those listed there (e.g. `bg-elevated`, `bg-subtle`, `text-ai-text`, `text-state-error`) were derived from the variable names.
