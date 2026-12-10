"use client"

import { UserButton } from "@clerk/nextjs"
import { PanelLeftClose, PanelLeftOpen, Share2, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"

interface EditorNavbarProps {
  isSidebarOpen: boolean
  onToggleSidebar: () => void
  /** Shown next to the toggle, with Share and AI toggle actions, in a workspace. */
  projectName?: string
  isAiOpen?: boolean
  onToggleAi?: () => void
}

export function EditorNavbar({
  isSidebarOpen,
  onToggleSidebar,
  projectName,
  isAiOpen = false,
  onToggleAi,
}: EditorNavbarProps) {
  const ToggleIcon = isSidebarOpen ? PanelLeftClose : PanelLeftOpen

  return (
    <header className="relative z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-surface-border bg-base px-4">
      <div className="flex min-w-0 items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleSidebar}
          aria-label={isSidebarOpen ? "Close sidebar" : "Open sidebar"}
          aria-expanded={isSidebarOpen}
          className="text-copy-secondary hover:bg-subtle hover:text-copy-primary"
        >
          <ToggleIcon className="h-5 w-5" />
        </Button>
        {projectName ? (
          <div className="flex min-w-0 flex-col leading-tight">
            <h1 className="truncate text-sm font-semibold text-copy-primary">
              {projectName}
            </h1>
            <span className="text-xs text-copy-muted">Workspace</span>
          </div>
        ) : null}
      </div>
      <div className="flex items-center gap-2">
        {projectName ? (
          <>
            {/* Sharing behavior comes in a later chapter. */}
            <Button
              variant="ghost"
              size="sm"
              className="border border-surface-border bg-surface text-copy-secondary hover:bg-subtle hover:text-copy-primary"
            >
              <Share2 className="h-4 w-4" />
              Share
            </Button>
            <Button
              size="sm"
              variant={isAiOpen ? "default" : "ghost"}
              onClick={onToggleAi}
              aria-label={isAiOpen ? "Close AI sidebar" : "Open AI sidebar"}
              aria-pressed={isAiOpen}
              className={
                isAiOpen
                  ? undefined
                  : "border border-surface-border bg-surface text-copy-secondary hover:bg-subtle hover:text-copy-primary"
              }
            >
              <Sparkles className="h-4 w-4" />
              AI
            </Button>
          </>
        ) : null}
        <UserButton />
      </div>
    </header>
  )
}
