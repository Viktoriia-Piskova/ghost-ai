"use client"

import { FolderOpen, Pencil, Plus, Trash2, Users, X } from "lucide-react"
import Link from "next/link"
import type { ReactNode } from "react"
import { cn } from "@/lib/utils"
import type { Project } from "@/lib/projects"

import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface ProjectSidebarProps {
  isOpen: boolean
  onClose: () => void
  ownedProjects: Project[]
  sharedProjects: Project[]
  /** Room ID of the open workspace, highlighted in the list. */
  activeProjectId?: string
  onCreate: () => void
  onRename: (project: Project) => void
  onDelete: (project: Project) => void
}

interface EmptyStateProps {
  icon: ReactNode
  title: string
  description: string
}

function EmptyState({ icon, title, description }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-2 px-4 py-12 text-center">
      <div className="text-copy-faint">{icon}</div>
      <p className="text-sm font-medium text-copy-secondary">{title}</p>
      <p className="text-xs text-copy-muted">{description}</p>
    </div>
  )
}

interface ProjectListProps {
  projects: Project[]
  activeProjectId?: string
  onNavigate: () => void
  onRename: (project: Project) => void
  onDelete: (project: Project) => void
}

function ProjectList({
  projects,
  activeProjectId,
  onNavigate,
  onRename,
  onDelete,
}: ProjectListProps) {
  return (
    <ul className="flex flex-col gap-1">
      {projects.map((project) => {
        const isActive = project.id === activeProjectId
        return (
        <li
          key={project.id}
          aria-current={isActive ? "page" : undefined}
          className={cn(
            "group flex items-center justify-between gap-1 rounded-xl border border-transparent pr-2 transition-colors hover:bg-subtle focus-within:bg-subtle",
            isActive && "border-brand/30 bg-brand/10 hover:bg-brand/15"
          )}
        >
          <Link
            href={`/editor/${project.id}`}
            onClick={onNavigate}
            className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-copy-secondary outline-none group-hover:text-copy-primary focus-visible:ring-2 focus-visible:ring-brand/60"
          >
            {isActive ? (
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
            ) : null}
            <span className={cn("truncate", isActive && "text-copy-primary")}>
              {project.name}
            </span>
          </Link>
          {project.isOwner ? (
            <div className="flex shrink-0 items-center gap-1">
              <Button
                variant="ghost"
                size="icon-xs"
                onClick={() => onRename(project)}
                aria-label={`Rename ${project.name}`}
                className="text-copy-muted hover:text-copy-primary"
              >
                <Pencil className="h-3.5 w-3.5" />
              </Button>
              <Button
                variant="ghost"
                size="icon-xs"
                onClick={() => onDelete(project)}
                aria-label={`Delete ${project.name}`}
                className="text-copy-muted hover:text-state-error"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          ) : null}
        </li>
        )
      })}
    </ul>
  )
}

export function ProjectSidebar({
  isOpen,
  onClose,
  ownedProjects,
  sharedProjects,
  activeProjectId,
  onCreate,
  onRename,
  onDelete,
}: ProjectSidebarProps) {
  // Below lg the sidebar is an overlay, so close it once a project is chosen.
  const handleNavigate = () => {
    if (!window.matchMedia("(min-width: 1024px)").matches) onClose()
  }

  return (
    <>
    {/* Mobile-only scrim: tapping outside the sidebar closes it. */}
    <div
      aria-hidden="true"
      onClick={onClose}
      className={cn(
        "absolute inset-0 z-10 bg-black/50 transition-opacity duration-200 lg:hidden",
        isOpen ? "opacity-100" : "pointer-events-none opacity-0"
      )}
    />
    <aside
      aria-label="Projects"
      aria-hidden={!isOpen}
      inert={!isOpen}
      onKeyDown={(event) => {
        if (event.key === "Escape") onClose()
      }}
      className={cn(
        // Below lg: floating overlay. lg+: in-flow rounded panel that collapses.
        "absolute top-4 bottom-4 left-4 z-20 flex w-72 max-w-[calc(100%-2rem)] flex-col overflow-hidden rounded-2xl border border-surface-border bg-surface transition-all duration-200 ease-out lg:static lg:shrink-0",
        isOpen
          ? "translate-x-0"
          : "translate-x-[-120%] lg:w-0 lg:-mr-4 lg:translate-x-0 lg:border-transparent lg:opacity-0"
      )}
    >
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-surface-border px-4">
        <h2 className="text-sm font-semibold text-copy-primary">Projects</h2>
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={onClose}
          aria-label="Close sidebar"
          className="text-copy-secondary hover:bg-subtle hover:text-copy-primary"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      <Tabs defaultValue="my-projects" className="min-h-0 flex-1 gap-0 p-3">
        <TabsList className="w-full">
          <TabsTrigger value="my-projects">My Projects</TabsTrigger>
          <TabsTrigger value="shared">Shared</TabsTrigger>
        </TabsList>
        <TabsContent value="my-projects" className="mt-3 overflow-y-auto">
          {ownedProjects.length > 0 ? (
            <ProjectList
              projects={ownedProjects}
              activeProjectId={activeProjectId}
              onNavigate={handleNavigate}
              onRename={onRename}
              onDelete={onDelete}
            />
          ) : (
            <EmptyState
              icon={<FolderOpen className="h-8 w-8" />}
              title="No projects yet"
              description="Projects you create will appear here."
            />
          )}
        </TabsContent>
        <TabsContent value="shared" className="mt-3 overflow-y-auto">
          {sharedProjects.length > 0 ? (
            <ProjectList
              projects={sharedProjects}
              activeProjectId={activeProjectId}
              onNavigate={handleNavigate}
              onRename={onRename}
              onDelete={onDelete}
            />
          ) : (
            <EmptyState
              icon={<Users className="h-8 w-8" />}
              title="Nothing shared with you"
              description="Projects others share with you will appear here."
            />
          )}
        </TabsContent>
      </Tabs>

      <div className="shrink-0 border-t border-surface-border p-3">
        <Button className="w-full" onClick={onCreate}>
          <Plus className="h-4 w-4" />
          New Project
        </Button>
      </div>
    </aside>
    </>
  )
}
