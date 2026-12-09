"use client"

import { usePathname, useRouter } from "next/navigation"
import { useState } from "react"

import {
  buildRoomId,
  generateIdSuffix,
  INVALID_NAME_MESSAGE,
  sanitizeProjectName,
  type Project,
} from "@/lib/projects"

type DialogState =
  | { type: "closed" }
  | { type: "create" }
  | { type: "rename"; project: Project }
  | { type: "delete"; project: Project }

async function request(url: string, init: RequestInit): Promise<Response> {
  const response = await fetch(url, init)
  if (!response.ok) {
    let message = "Something went wrong. Please try again."
    try {
      const body = (await response.json()) as { error?: string }
      if (body.error) message = body.error
    } catch {
      // Non-JSON error body; keep the generic message.
    }
    throw new Error(message)
  }
  return response
}

/**
 * Owns dialog, form, and loading state for the create / rename / delete
 * project dialogs, and performs the project mutations against `/api/projects`.
 */
export function useProjectActions() {
  const router = useRouter()
  const pathname = usePathname()

  const [dialog, setDialog] = useState<DialogState>({ type: "closed" })
  const [name, setName] = useState("")
  const [suffix, setSuffix] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  /** Project ID == Liveblocks room ID, previewed live in the create dialog. */
  const roomId = buildRoomId(name, suffix)

  function close() {
    setDialog({ type: "closed" })
    setName("")
    setError(null)
  }

  function updateName(value: string) {
    const { value: sanitized, hadInvalidChars } = sanitizeProjectName(value)
    setName(sanitized)
    setError(hadInvalidChars ? INVALID_NAME_MESSAGE : null)
  }

  function openCreate() {
    setName("")
    setSuffix(generateIdSuffix())
    setError(null)
    setDialog({ type: "create" })
  }

  function openRename(project: Project) {
    setName(project.name)
    setError(null)
    setDialog({ type: "rename", project })
  }

  function openDelete(project: Project) {
    setError(null)
    setDialog({ type: "delete", project })
  }

  async function submit() {
    if (dialog.type === "closed") return
    if (dialog.type !== "delete" && !name.trim()) {
      setError("Project name is required.")
      return
    }

    setIsLoading(true)
    setError(null)
    try {
      if (dialog.type === "create") {
        const id = roomId
        await request("/api/projects", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id, name: name.trim() }),
        })
        close()
        router.push(`/editor/${id}`)
        router.refresh()
      } else if (dialog.type === "rename") {
        await request(`/api/projects/${dialog.project.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: name.trim() }),
        })
        close()
        router.refresh()
      } else {
        const { id } = dialog.project
        await request(`/api/projects/${id}`, { method: "DELETE" })
        close()
        if (pathname === `/editor/${id}`) {
          router.replace("/editor")
        }
        router.refresh()
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.")
    } finally {
      setIsLoading(false)
    }
  }

  return {
    dialog,
    name,
    setName: updateName,
    roomId,
    error,
    isLoading,
    openCreate,
    openRename,
    openDelete,
    close,
    submit,
  }
}
