import { redirect } from "next/navigation"

import { getCurrentIdentity, type CurrentIdentity } from "@/lib/project-access"
import { prisma } from "@/lib/prisma"
import type { Project } from "@/lib/projects"

/** Projects the user owns, newest first. */
export async function getOwnedProjects(userId: string): Promise<Project[]> {
  const rows = await prisma.project.findMany({
    where: { ownerId: userId },
    orderBy: { createdAt: "desc" },
    select: { id: true, name: true },
  })
  return rows.map((row) => ({ ...row, isOwner: true }))
}

/** Projects shared with the user (as a collaborator), newest first. */
export async function getSharedProjects(email: string): Promise<Project[]> {
  const rows = await prisma.project.findMany({
    where: { collaborators: { some: { email } } },
    orderBy: { createdAt: "desc" },
    select: { id: true, name: true },
  })
  return rows.map((row) => ({ ...row, isOwner: false }))
}

/**
 * Owned + shared projects for the signed-in user; redirects when signed out.
 * Pass an already-resolved identity to skip the lookup.
 */
export async function getSidebarProjects(identity?: CurrentIdentity) {
  const current = identity ?? (await getCurrentIdentity())
  if (!current) redirect("/sign-in")

  const [ownedProjects, sharedProjects] = await Promise.all([
    getOwnedProjects(current.userId),
    current.email
      ? getSharedProjects(current.email)
      : Promise.resolve([] as Project[]),
  ])
  return { ownedProjects, sharedProjects }
}
