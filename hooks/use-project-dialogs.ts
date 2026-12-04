"use client"

import { useState } from "react"

import {
  INVALID_NAME_MESSAGE,
  sanitizeProjectName,
  type Project,
} from "@/lib/projects"

type DialogState =
  | { type: "closed" }
  | { type: "create" }
  | { type: "rename"; project: Project }
  | { type: "delete"; project: Project }

/**
 * Owns dialog, form, and loading state for the create / rename / delete
 * project dialogs. No API calls yet — submitting just closes the dialog.
 */
export function useProjectDialogs() {
  const [dialog, setDialog] = useState<DialogState>({ type: "closed" })
  const [name, setName] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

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
    setError(null)
    setDialog({ type: "create" })
  }

  function openRename(project: Project) {
    setName(project.name)
    setError(null)
    setDialog({ type: "rename", project })
  }

  function openDelete(project: Project) {
    setDialog({ type: "delete", project })
  }

  async function submit() {
    if (dialog.type === "closed") return
    if (dialog.type !== "delete" && !name.trim()) {
      setError("Project name is required.")
      return
    }

    setIsLoading(true)
    try {
      // Placeholder for the future create / rename / delete API call.
      await Promise.resolve()
      close()
    } finally {
      setIsLoading(false)
    }
  }

  return {
    dialog,
    name,
    setName: updateName,
    error,
    isLoading,
    openCreate,
    openRename,
    openDelete,
    close,
    submit,
  }
}
