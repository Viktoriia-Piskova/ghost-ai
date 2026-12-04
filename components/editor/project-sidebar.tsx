"use client"

import { FolderOpen, Pencil, Plus, Trash2, Users, X } from "lucide-react"
import type { ReactNode } from "react"
import { cn } from "@/lib/utils"
import type { Project } from "@/lib/projects"

import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface ProjectSidebarProps {
  isOpen: boolean
  onClose: () => void
  projects: Project[]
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
  onRename: (project: Project) => void
  onDelete: (project: Project) => void
}

function ProjectList({ projects, onRename, onDelete }: ProjectListProps) {
  return (
    <ul className="flex flex-col gap-1">
      {projects.map((project) => (
        <li
          key={project.id}
          className="group flex items-center justify-between gap-2 rounded-xl px-3 py-2 hover:bg-subtle"
        >
          <span className="truncate text-sm text-copy-secondary group-hover:text-copy-primary">
            {project.name}
          </span>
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
      ))}
    </ul>
  )
}

export function ProjectSidebar({
  isOpen,
  onClose,
  projects,
  onCreate,
  onRename,
  onDelete,
}: ProjectSidebarProps) {
  const ownedProjects = projects.filter((project) => project.isOwner)
  const sharedProjects = projects.filter((project) => !project.isOwner)

  return (
    <>
    {/* Mobile-only scrim: tapping outside the sidebar closes it. */}
    <div
      aria-hidden="true"
      onClick={onClose}
      className={cn(
        "absolute inset-0 z-10 bg-black/50 transition-opacity duration-200 md:hidden",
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
        "absolute top-0 bottom-0 left-0 z-20 flex w-72 flex-col border-r border-surface-border bg-surface/95 backdrop-blur transition-transform duration-200 ease-out",
        isOpen ? "translate-x-0" : "-translate-x-full"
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
        <TabsContent value="my-projects" className="overflow-y-auto">
          {ownedProjects.length > 0 ? (
            <ProjectList
              projects={ownedProjects}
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
        <TabsContent value="shared" className="overflow-y-auto">
          {sharedProjects.length > 0 ? (
            <ProjectList
              projects={sharedProjects}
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
