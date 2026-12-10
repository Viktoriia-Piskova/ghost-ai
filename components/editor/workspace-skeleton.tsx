import { Loader2 } from "lucide-react"

/** Loading state shown while the workspace's server data resolves. */
export function WorkspaceSkeleton() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex h-screen flex-col bg-base text-copy-primary"
    >
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-surface-border px-4">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 animate-pulse rounded-lg bg-subtle" />
          <div className="flex flex-col gap-1.5">
            <div className="h-3.5 w-28 animate-pulse rounded bg-subtle" />
            <div className="h-3 w-16 animate-pulse rounded bg-subtle" />
          </div>
        </div>
        <div className="h-9 w-9 animate-pulse rounded-full bg-subtle" />
      </div>
      <div className="flex min-h-0 flex-1 gap-4 p-4">
        <div className="hidden w-72 shrink-0 animate-pulse rounded-2xl border border-surface-border bg-surface lg:block" />
        <div className="flex flex-1 flex-col items-center justify-center gap-3 rounded-2xl border border-surface-border bg-surface">
          <Loader2 className="h-7 w-7 animate-spin text-brand" />
          <p className="text-sm text-copy-muted">Loading workspace…</p>
        </div>
        <div className="hidden w-96 shrink-0 animate-pulse rounded-2xl border border-surface-border bg-surface lg:block" />
      </div>
      <span className="sr-only">Loading workspace</span>
    </div>
  )
}
