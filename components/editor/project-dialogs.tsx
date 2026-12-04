"use client"

import type { FormEvent } from "react"

import { AppDialog } from "@/components/editor/app-dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { useProjectDialogs } from "@/hooks/use-project-dialogs"
import { slugify } from "@/lib/projects"

type ProjectDialogsProps = ReturnType<typeof useProjectDialogs>

const INPUT_CLASS =
  "border-surface-border bg-base text-copy-primary placeholder:text-copy-faint"
const ERROR_ID = "project-name-error"

export function ProjectDialogs({
  dialog,
  name,
  setName,
  error,
  isLoading,
  close,
  submit,
}: ProjectDialogsProps) {
  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    void submit()
  }

  function handleOpenChange(open: boolean) {
    if (!open && !isLoading) close()
  }

  const slug = slugify(name)

  const errorMessage = error ? (
    <p id={ERROR_ID} role="alert" className="mt-2 text-xs text-state-error">
      {error}
    </p>
  ) : null

  const cancelButton = (
    <Button
      type="button"
      variant="ghost"
      onClick={close}
      disabled={isLoading}
    >
      Cancel
    </Button>
  )

  return (
    <>
      <AppDialog
        open={dialog.type === "create"}
        onOpenChange={handleOpenChange}
        title="Create project"
        description="Give your new architecture workspace a name."
        footer={
          <>
            {cancelButton}
            <Button
              type="submit"
              form="create-project-form"
              disabled={isLoading}
            >
              Create
            </Button>
          </>
        }
      >
        <form id="create-project-form" onSubmit={handleSubmit}>
          <Input
            autoFocus
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Project name"
            aria-label="Project name"
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? ERROR_ID : undefined}
            className={INPUT_CLASS}
          />
          {errorMessage}
          <p className="mt-2 text-xs text-copy-muted">
            Slug:{" "}
            <span className="font-mono text-copy-secondary">
              {slug || "your-project-name"}
            </span>
          </p>
        </form>
      </AppDialog>

      <AppDialog
        open={dialog.type === "rename"}
        onOpenChange={handleOpenChange}
        title="Rename project"
        description={
          dialog.type === "rename"
            ? `Current name: ${dialog.project.name}`
            : undefined
        }
        footer={
          <>
            {cancelButton}
            <Button
              type="submit"
              form="rename-project-form"
              disabled={isLoading}
            >
              Rename
            </Button>
          </>
        }
      >
        <form id="rename-project-form" onSubmit={handleSubmit}>
          <Input
            autoFocus
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Project name"
            aria-label="Project name"
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? ERROR_ID : undefined}
            className={INPUT_CLASS}
          />
          {errorMessage}
        </form>
      </AppDialog>

      <AppDialog
        open={dialog.type === "delete"}
        onOpenChange={handleOpenChange}
        title="Delete project"
        description={
          dialog.type === "delete"
            ? `Are you sure you want to delete "${dialog.project.name}"? This action cannot be undone.`
            : undefined
        }
        footer={
          <>
            {cancelButton}
            <Button
              type="button"
              variant="destructive"
              onClick={() => void submit()}
              disabled={isLoading}
            >
              Delete
            </Button>
          </>
        }
      />
    </>
  )
}
