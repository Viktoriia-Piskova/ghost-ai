import { redirect } from "next/navigation"
import { Suspense } from "react"

import { AccessDenied } from "@/components/editor/access-denied"
import { EditorShell } from "@/components/editor/editor-shell"
import { WorkspaceSkeleton } from "@/components/editor/workspace-skeleton"
import { getSidebarProjects } from "@/lib/project-data"
import {
  getCurrentIdentity,
  getProjectIfAccessible,
} from "@/lib/project-access"

interface WorkspacePageProps {
  params: Promise<{ roomId: string }>
}

async function WorkspaceContent({ params }: WorkspacePageProps) {
  const { roomId } = await params

  const identity = await getCurrentIdentity()
  if (!identity) redirect("/sign-in")

  // Independent queries: run them together instead of one after the other.
  const [project, { ownedProjects, sharedProjects }] = await Promise.all([
    getProjectIfAccessible(roomId, identity),
    getSidebarProjects(identity),
  ])
  if (!project) {
    return (
      <EditorShell ownedProjects={ownedProjects} sharedProjects={sharedProjects}>
        <AccessDenied />
      </EditorShell>
    )
  }

  return (
    <EditorShell
      ownedProjects={ownedProjects}
      sharedProjects={sharedProjects}
      activeProject={{ id: project.id, name: project.name }}
    />
  )
}

export default function WorkspacePage(props: WorkspacePageProps) {
  return (
    <Suspense fallback={<WorkspaceSkeleton />}>
      <WorkspaceContent {...props} />
    </Suspense>
  )
}
