export interface Project {
  id: string
  name: string
  /** True when the current user owns the project; false for shared projects. */
  isOwner: boolean
}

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

/** Short random suffix that keeps room IDs unique across same-named projects. */
export function generateIdSuffix(): string {
  return Math.random().toString(36).slice(2, 8).padEnd(6, "0")
}

/** Project ID == Liveblocks room ID: `<slug>-<suffix>`. */
export function buildRoomId(name: string, suffix: string): string {
  return `${slugify(name) || "project"}-${suffix}`
}
