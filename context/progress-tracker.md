# Progress Tracker

Update this file whenever the current phase, active feature, or implementation state changes.

## Current Phase

- Foundation (Phase 1)

## Current Goal

- Implement `context/feature-specs/01-design-system.md`: shadcn/ui, UI primitives, `cn()` helper, dark theme alignment.

## Completed

- 01 Design System: shadcn/ui (base-nova, Base UI primitives) with Button, Card, Dialog, Input, Tabs, Textarea, ScrollArea in `components/ui/` (unmodified); `lucide-react` installed; `lib/utils.ts` exports `cn()`; dark-only theme tokens added to `app/globals.css` and shadcn variables mapped onto them; `<html>` carries the `dark` class. Verified: tsc, lint, and `next build` pass.

- 02 Editor chrome: `components/editor/editor-navbar.tsx` (sidebar toggle with PanelLeftOpen/Close), `components/editor/project-sidebar.tsx` (floating, slide-in, Projects/Shared tabs with empty states, New Project button), and `components/editor/app-dialog.tsx` (token-styled dialog pattern with title, description, footer; no dialogs built yet). Verified: tsc and eslint pass. Mounted at `/editor` via `app/editor/page.tsx` → `components/editor/editor-shell.tsx` (client component owning sidebar open state; empty `<main>` placeholder for the future canvas).

## In Progress

- None.

## Next Up

- Add the next planned feature unit here.

## Open Questions

- Add unresolved product or implementation questions here.

## Architecture Decisions

- shadcn's current CLI generates components that import `cn` from the official `cn` package (shadcn-ui/cn, clsx + tailwind-merge replacement); `lib/utils.ts` re-exports it so `@/lib/utils` remains the project entry point. Do not edit `components/ui/*` to change this.
- Theme tokens from `ui-context.md` live in `:root` of `globals.css` (dark values only); shadcn semantic vars (`--background`, `--primary`, ...) alias them. Primary = brand cyan.

## Session Notes

- The spec assumed dark theme tokens already existed in `globals.css`; it only contained `@import "tailwindcss"`, so the tokens were added from `ui-context.md`. Tailwind utility names beyond those listed there (e.g. `bg-elevated`, `bg-subtle`, `text-ai-text`, `text-state-error`) were derived from the variable names.
