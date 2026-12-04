export interface Project {
  id: string
  name: string
  /** True when the current user owns the project; false for shared projects. */
  isOwner: boolean
}

/** Mock data only — replaced by real data once the API exists. */
export const MOCK_PROJECTS: Project[] = [
  { id: "mock-1", name: "Payments Platform", isOwner: true },
  { id: "mock-2", name: "Realtime Chat Backend", isOwner: true },
  { id: "mock-3", name: "Analytics Pipeline", isOwner: false },
]

const INVALID_NAME_CHARS = /[^a-zA-Z0-9 _-]/g

export const INVALID_NAME_MESSAGE =
  "Only letters, numbers, spaces, hyphens and underscores are allowed."

/** Strips characters that cannot be part of a URL-safe project slug. */
export function sanitizeProjectName(name: string): {
  value: string
  hadInvalidChars: boolean
} {
  const value = name.replace(INVALID_NAME_CHARS, "")
  return { value, hadInvalidChars: value !== name }
}

export function slugify(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}
