import { notFound } from "next/navigation"
import { Suspense } from "react"

import { EditorShell } from "@/components/editor/editor-shell"
import { getSidebarProjects } from "@/lib/project-data"

interface WorkspacePageProps {
  params: Promise<{ projectId: string }>
}

async function WorkspaceContent({ params }: WorkspacePageProps) {
  const { projectId } = await params
  const { ownedProjects, sharedProjects } = await getSidebarProjects()

  const project = [...ownedProjects, ...sharedProjects].find(
    (p) => p.id === projectId
  )
  if (!project) notFound()

  // Minimal workspace so create can navigate somewhere real; canvas comes later.
  return (
    <EditorShell ownedProjects={ownedProjects} sharedProjects={sharedProjects}>
      <div className="flex h-full items-center justify-center">
        <h1 className="text-xl font-semibold text-copy-primary">
          {project.name}
        </h1>
      </div>
    </EditorShell>
  )
}

export default function WorkspacePage(props: WorkspacePageProps) {
  return (
    <Suspense>
      <WorkspaceContent {...props} />
    </Suspense>
  )
}
