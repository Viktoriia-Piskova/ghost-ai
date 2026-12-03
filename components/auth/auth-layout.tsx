import { FileText, Share2, Sparkles, type LucideIcon } from "lucide-react"
import type { ReactNode } from "react"

interface Feature {
  icon: LucideIcon
  title: string
  description: string
}

const FEATURES: Feature[] = [
  {
    icon: Sparkles,
    title: "AI Architecture Generation",
    description: "Describe your system, AI maps it to nodes and edges on a live canvas.",
  },
  {
    icon: Share2,
    title: "Real-time Collaboration",
    description: "Live cursors, presence indicators, and shared node editing across your team.",
  },
  {
    icon: FileText,
    title: "Instant Spec Generation",
    description: "Export a complete Markdown technical spec directly from the canvas graph.",
  },
]

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-screen w-full lg:grid-cols-2">
      <aside className="hidden flex-col border-r border-surface-border bg-surface p-12 lg:flex">
        <div className="flex items-center gap-3">
          <span className="h-9 w-9 rounded-xl bg-brand" aria-hidden />
          <span className="text-lg font-semibold text-copy-primary">Ghost AI</span>
        </div>

        <div className="my-auto flex max-w-lg flex-col gap-10">
          <div className="flex flex-col gap-4">
            <h1 className="text-4xl font-semibold leading-tight text-copy-primary">
              Design systems at the speed of thought.
            </h1>
            <p className="text-base text-copy-muted">
              Describe your architecture in plain English. Ghost AI maps it to a
              shared canvas your whole team can refine in real time.
            </p>
          </div>

          <ul className="flex flex-col gap-6">
            {FEATURES.map(({ icon: Icon, title, description }) => (
              <li key={title} className="flex items-start gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-surface-border bg-accent-dim text-brand">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="flex flex-col gap-1">
                  <span className="text-base font-medium text-copy-primary">{title}</span>
                  <span className="text-sm text-copy-muted">{description}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <main className="flex items-center justify-center bg-base p-6">
        {children}
      </main>
    </div>
  )
}
