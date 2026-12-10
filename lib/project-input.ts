export const DEFAULT_PROJECT_NAME = "Untitled Project";
export const MAX_PROJECT_NAME_LENGTH = 100;

type NameResult = { ok: true; name: string } | { ok: false; error: string };

async function readBody(request: Request): Promise<Record<string, unknown> | null> {
  try {
    const body: unknown = await request.json();
    if (body && typeof body === "object" && !Array.isArray(body)) {
      return body as Record<string, unknown>;
    }
    return null;
  } catch {
    return null;
  }
}

function checkName(value: string): NameResult {
  if (value.length > MAX_PROJECT_NAME_LENGTH) {
    return {
      ok: false,
      error: `name must be at most ${MAX_PROJECT_NAME_LENGTH} characters`,
    };
  }
  return { ok: true, name: value };
}

const PROJECT_ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const MAX_PROJECT_ID_LENGTH = 120;

type CreateResult =
  | { ok: true; name: string; id?: string }
  | { ok: false; error: string };

/**
 * Create: name is optional; missing or blank falls back to the default.
 * `id` is optional (a slug); when given it becomes the project ID so it can
 * double as the Liveblocks room ID.
 */
export async function parseCreateInput(request: Request): Promise<CreateResult> {
  // An empty body is allowed on create.
  const text = await request.clone().text();
  if (!text.trim()) return { ok: true, name: DEFAULT_PROJECT_NAME };

  const body = await readBody(request);
  if (!body) return { ok: false, error: "Body must be a JSON object" };

  let id: string | undefined;
  if (body.id !== undefined && body.id !== null) {
    if (
      typeof body.id !== "string" ||
      body.id.length > MAX_PROJECT_ID_LENGTH ||
      !PROJECT_ID_PATTERN.test(body.id)
    ) {
      return { ok: false, error: "id must be a lowercase slug" };
    }
    id = body.id;
  }

  const raw = body.name;
  if (raw === undefined || raw === null) {
    return { ok: true, name: DEFAULT_PROJECT_NAME, id };
  }
  if (typeof raw !== "string") {
    return { ok: false, error: "name must be a string" };
  }
  const name = raw.trim();
  if (!name) return { ok: true, name: DEFAULT_PROJECT_NAME, id };
  const checked = checkName(name);
  return checked.ok ? { ...checked, id } : checked;
}

/** Rename: name is required and must be non-empty. */
export async function parseRenameInput(request: Request): Promise<NameResult> {
  const body = await readBody(request);
  if (!body) return { ok: false, error: "Body must be a JSON object" };

  if (typeof body.name !== "string" || !body.name.trim()) {
    return { ok: false, error: "name is required" };
  }
  return checkName(body.name.trim());
}
