import { auth, currentUser } from "@clerk/nextjs/server"
import { cache } from "react"

import { prisma } from "@/lib/prisma"

export interface CurrentIdentity {
  userId: string
  email: string | null
}

/**
 * Current Clerk identity (userId + primary email), or null when signed out.
 * Memoized per request: `currentUser()` is a network call to Clerk, so every
 * caller in one render shares a single lookup.
 */
export const getCurrentIdentity = cache(
  async (): Promise<CurrentIdentity | null> => {
    const { userId } = await auth()
    if (!userId) return null

    const user = await currentUser()
    return {
      userId,
      email: user?.primaryEmailAddress?.emailAddress ?? null,
    }
  }
)

export interface AccessibleProject {
  id: string
  name: string
  isOwner: boolean
}

/**
 * Returns the project if the identity owns it or is a collaborator on it;
 * null when the project does not exist or the identity has no access.
 */
export async function getProjectIfAccessible(
  projectId: string,
  identity: CurrentIdentity
): Promise<AccessibleProject | null> {
  const project = await prisma.project.findUnique({
    where: { id: projectId },
    select: {
      id: true,
      name: true,
      ownerId: true,
      collaborators: identity.email
        ? { where: { email: identity.email }, select: { id: true } }
        : false,
    },
  })
  if (!project) return null

  const isOwner = project.ownerId === identity.userId
  const isCollaborator = (project.collaborators?.length ?? 0) > 0
  if (!isOwner && !isCollaborator) return null

  return { id: project.id, name: project.name, isOwner }
}
