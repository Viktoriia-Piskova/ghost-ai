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

/** Create: name is optional; missing or blank falls back to the default. */
export async function parseCreateInput(request: Request): Promise<NameResult> {
  // An empty body is allowed on create.
  const text = await request.clone().text();
  if (!text.trim()) return { ok: true, name: DEFAULT_PROJECT_NAME };

  const body = await readBody(request);
  if (!body) return { ok: false, error: "Body must be a JSON object" };

  const raw = body.name;
  if (raw === undefined || raw === null) {
    return { ok: true, name: DEFAULT_PROJECT_NAME };
  }
  if (typeof raw !== "string") {
    return { ok: false, error: "name must be a string" };
  }
  const name = raw.trim();
  return name ? checkName(name) : { ok: true, name: DEFAULT_PROJECT_NAME };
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
