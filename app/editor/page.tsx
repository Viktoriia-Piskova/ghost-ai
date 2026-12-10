import { Suspense } from "react"

import { EditorShell } from "@/components/editor/editor-shell"
import { WorkspaceSkeleton } from "@/components/editor/workspace-skeleton"
import { getSidebarProjects } from "@/lib/project-data"

async function EditorContent() {
  const { ownedProjects, sharedProjects } = await getSidebarProjects()
  return (
    <EditorShell
      ownedProjects={ownedProjects}
      sharedProjects={sharedProjects}
    />
  )
}

export default function EditorPage() {
  return (
    <Suspense fallback={<WorkspaceSkeleton />}>
      <EditorContent />
    </Suspense>
  )
}
