import { auth, currentUser } from "@clerk/nextjs/server"
import { redirect } from "next/navigation"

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

/** Owned + shared projects for the signed-in user; redirects when signed out. */
export async function getSidebarProjects() {
  const { userId } = await auth()
  if (!userId) redirect("/sign-in")

  const user = await currentUser()
  const email = user?.primaryEmailAddress?.emailAddress

  const [ownedProjects, sharedProjects] = await Promise.all([
    getOwnedProjects(userId),
    email ? getSharedProjects(email) : Promise.resolve([] as Project[]),
  ])
  return { ownedProjects, sharedProjects }
}
