import { Lock } from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"

export function AccessDenied() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-6 text-center text-copy-primary">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-elevated text-copy-muted">
        <Lock className="h-6 w-6" />
      </div>
      <div className="flex flex-col gap-1">
        <h1 className="text-xl font-semibold">Access denied</h1>
        <p className="max-w-sm text-sm text-copy-muted">
          This project doesn&apos;t exist or you don&apos;t have permission to
          view it.
        </p>
      </div>
      <Button render={<Link href="/editor" />} nativeButton={false}>
        Back to projects
      </Button>
    </div>
  )
}
