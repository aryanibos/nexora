export type LocalHealthResult = "connected" | "offline" | "invalid";

type LocalHealth = { status: "ok"; scope: "local-foundation" };

function isLocalHealth(value: unknown): value is LocalHealth {
  return (
    typeof value === "object" &&
    value !== null &&
    Object.keys(value).length === 2 &&
    Object.hasOwn(value, "status") &&
    "status" in value &&
    value.status === "ok" &&
    Object.hasOwn(value, "scope") &&
    "scope" in value &&
    value.scope === "local-foundation"
  );
}

export async function checkLocalHealth(signal: AbortSignal): Promise<LocalHealthResult> {
  let response: Response;
  try {
    response = await fetch("/api/health", { cache: "no-store", redirect: "error", signal });
  } catch {
    return "offline";
  }
  if (response.status !== 200) return response.ok ? "invalid" : "offline";
  const mediaType = response.headers.get("content-type")?.split(";", 1)[0]?.trim().toLowerCase();
  if (mediaType !== "application/json") return "invalid";
  try {
    const payload: unknown = await response.json();
    return isLocalHealth(payload) ? "connected" : "invalid";
  } catch {
    return signal.aborted ? "offline" : "invalid";
  }
}
