"use client"

import { Bot, Compass, Sparkles, X } from "lucide-react"
import { useEffect, useState, type ReactNode } from "react"

import { EditorHome } from "@/components/editor/editor-home"
import { EditorNavbar } from "@/components/editor/editor-navbar"
import { ProjectDialogs } from "@/components/editor/project-dialogs"
import { Button } from "@/components/ui/button"
import { ProjectSidebar } from "@/components/editor/project-sidebar"
import { useProjectActions } from "@/hooks/use-project-actions"
import type { Project } from "@/lib/projects"

/** Width at which both side panels fit beside the canvas without overlap. */
const DESKTOP_QUERY = "(min-width: 1024px)"
const isDesktop = () => window.matchMedia(DESKTOP_QUERY).matches

interface EditorShellProps {
  ownedProjects: Project[]
  sharedProjects: Project[]
  /** Set on `/editor/[roomId]`; omitted on the `/editor` home. */
  activeProject?: { id: string; name: string }
  /** Replaces the central area when there is no active project (e.g. access denied). */
  children?: ReactNode
}

export function EditorShell({
  ownedProjects,
  sharedProjects,
  activeProject,
  children,
}: EditorShellProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isAiOpen, setIsAiOpen] = useState(false)
  const actions = useProjectActions()
  // Workspace and access-denied pages start with the project sidebar open.
  const hasWorkspace = Boolean(activeProject) || children != null

  // Below `lg` the panels are overlays, so they start closed and never stack.
  // At `lg`+ they sit beside the canvas and a workspace starts with both open.
  useEffect(() => {
    const query = window.matchMedia(DESKTOP_QUERY)
    const initial = setTimeout(() => {
      if (query.matches && hasWorkspace) {
        setIsSidebarOpen(true)
        setIsAiOpen(true)
      }
    }, 0)
    const onChange = (event: MediaQueryListEvent) => {
      if (!event.matches) {
        setIsSidebarOpen(false)
        setIsAiOpen(false)
      }
    }
    query.addEventListener("change", onChange)
    return () => {
      clearTimeout(initial)
      query.removeEventListener("change", onChange)
    }
  }, [hasWorkspace])

  const toggleSidebar = () => {
    if (!isSidebarOpen && !isDesktop()) setIsAiOpen(false)
    setIsSidebarOpen(!isSidebarOpen)
  }
  const toggleAi = () => {
    if (!isAiOpen && !isDesktop()) setIsSidebarOpen(false)
    setIsAiOpen(!isAiOpen)
  }

  return (
    <div className="flex h-screen flex-col bg-base text-copy-primary">
      <EditorNavbar
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={toggleSidebar}
        projectName={activeProject?.name}
        isAiOpen={isAiOpen}
        onToggleAi={toggleAi}
      />
      <div className="relative flex min-h-0 flex-1 gap-4 overflow-hidden p-4">
        <ProjectSidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          ownedProjects={ownedProjects}
          sharedProjects={sharedProjects}
          activeProjectId={activeProject?.id}
          onCreate={actions.openCreate}
          onRename={actions.openRename}
          onDelete={actions.openDelete}
        />
        {activeProject ? (
          <>
            {/* Canvas placeholder; real canvas comes in a later chapter. */}
            <main
              className="relative flex min-w-0 flex-1 items-center justify-center overflow-hidden rounded-2xl border border-surface-border bg-surface p-6"
              style={{
                backgroundImage: [
                  "radial-gradient(60% 45% at 50% 0%, rgba(34,211,238,0.10), transparent 70%)",
                  "radial-gradient(40% 40% at 90% 100%, rgba(139,92,246,0.12), transparent 70%)",
                  "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)",
                  "linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
                ].join(","),
                backgroundSize: "100% 100%, 100% 100%, 48px 48px, 48px 48px",
              }}
            >
              <div className="flex max-w-xl flex-col items-center text-center">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-surface-border bg-elevated text-brand">
                  <Compass className="h-7 w-7" />
                </div>
                <p className="mb-3 text-xs font-medium tracking-[0.2em] text-copy-muted uppercase">
                  Workspace Shell
                </p>
                <h2 className="mb-4 text-2xl leading-tight sm:text-3xl font-semibold text-balance text-copy-primary">
                  Canvas and collaboration tooling land here next.
                </h2>
                <p className="text-sm leading-relaxed text-copy-muted">
                  This room is ready for the shared architecture canvas, durable
                  AI workflows, and real-time presence. For now, the shell is
                  wired with project context and navigation only.
                </p>
              </div>
            </main>
            {isAiOpen ? (
              <>
              {/* Below lg the panel is an overlay; tapping outside closes it. */}
              <div
                aria-hidden="true"
                onClick={() => setIsAiOpen(false)}
                className="absolute inset-0 z-10 bg-black/50 lg:hidden"
              />
              <aside
                aria-label="AI assistant"
                className="absolute top-4 right-4 bottom-4 z-20 flex w-[calc(100%-2rem)] max-w-96 flex-col overflow-hidden rounded-2xl border border-surface-border bg-surface lg:static lg:w-96 lg:max-w-none lg:shrink-0"
              >
                <div className="flex h-16 shrink-0 items-center justify-between border-b border-surface-border px-5">
                  <div className="flex flex-col leading-tight">
                    <h2 className="text-sm font-semibold text-copy-primary">
                      AI Copilot
                    </h2>
                    <span className="text-xs text-copy-muted">
                      Placeholder panel
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-ai-text" />
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => setIsAiOpen(false)}
                      aria-label="Close AI sidebar"
                      className="text-copy-secondary hover:bg-subtle hover:text-copy-primary"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="flex min-h-0 flex-1 flex-col justify-between gap-4 p-4">
                  <div className="flex items-start gap-3 rounded-2xl border border-surface-border bg-elevated/60 p-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ai/15 text-ai-text">
                      <Bot className="h-4 w-4" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <p className="text-sm font-semibold text-copy-primary">
                        Chat surface pending
                      </p>
                      <p className="text-xs leading-relaxed text-copy-muted">
                        The toggle is wired. Messaging and generation are
                        intentionally out of scope here.
                      </p>
                    </div>
                  </div>
                  <div className="rounded-2xl border border-dashed border-surface-border p-4">
                    <p className="mb-2 text-[11px] font-medium tracking-[0.2em] text-copy-muted uppercase">
                      Future hooks
                    </p>
                    <p className="text-sm leading-relaxed text-copy-secondary">
                      Prompt composer, run status, and architecture guidance
                      will attach to this sidebar.
                    </p>
                  </div>
                </div>
              </aside>
              </>
            ) : null}
          </>
        ) : children != null ? (
          <main className="min-w-0 flex-1 overflow-hidden rounded-2xl border border-surface-border bg-surface">
            {children}
          </main>
        ) : (
          <main className="min-w-0 flex-1">
            <EditorHome onNewProject={actions.openCreate} />
          </main>
        )}
      </div>
      <ProjectDialogs {...actions} />
    </div>
  )
}
