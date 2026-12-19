export type IntakePriority = "low" | "normal" | "high" | "critical";
export type IntakeDraft = { title: string; description: string; priority?: IntakePriority };
export type IntakeField = "title" | "description";
export type IntakeIssue = "required" | "too_long" | "invalid_type";
export type IntakeIssues = Partial<Record<IntakeField, IntakeIssue>>;
export type Receipt = {
  status: "committed";
  receipt_id: string;
  ticket_id: string;
  initial_state: "new";
  initial_version: number;
  received_at: string;
};
export type PendingIntake = { key: string; attemptedAt: number; automaticCheckUsed: boolean };

const keyPattern = /^[A-Za-z0-9_-]{1,128}$/;
const uuidPattern = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const datePattern = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/i;

export function object(value: unknown): Record<string, unknown> | undefined {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : undefined;
}

export function isId(value: unknown): value is string {
  return typeof value === "string" && value.length === 36 && uuidPattern.test(value);
}

function isDate(value: unknown): value is string {
  if (typeof value !== "string" || !datePattern.test(value) || value.trim() !== value) return false;
  const [year, month, day] = value.slice(0, 10).split("-").map(Number);
  if (
    !year ||
    !month ||
    !day ||
    month > 12 ||
    day > new Date(Date.UTC(year, month, 0)).getUTCDate()
  ) {
    return false;
  }
  return Number.isFinite(Date.parse(value));
}

export function readReceipt(value: unknown): Receipt | undefined {
  const x = object(value);
  if (!x || Object.keys(x).length !== 6 || x.status !== "committed" || x.initial_state !== "new") {
    return undefined;
  }
  const { receipt_id, ticket_id, initial_version, received_at } = x;
  if (
    !isId(receipt_id) ||
    !isId(ticket_id) ||
    typeof initial_version !== "number" ||
    !Number.isSafeInteger(initial_version) ||
    initial_version < 1 ||
    !isDate(received_at)
  ) {
    return undefined;
  }
  return {
    status: "committed",
    receipt_id,
    ticket_id,
    initial_state: "new",
    initial_version,
    received_at,
  };
}

export function readLookup(value: unknown): Receipt | undefined {
  const x = object(value);
  if (
    !x ||
    x.operation_id !== "createTicket" ||
    x.status !== "committed" ||
    !isDate(x.committed_at)
  ) {
    return undefined;
  }
  const receipt = readReceipt(x.intake_receipt);
  if (
    !receipt ||
    x.receipt_id !== receipt.receipt_id ||
    Date.parse(x.committed_at) < Date.parse(receipt.received_at)
  ) {
    return undefined;
  }
  if (Object.hasOwn(x, "resource_id") && x.resource_id !== receipt.ticket_id) return undefined;
  if (Object.hasOwn(x, "resource_version") && x.resource_version !== receipt.initial_version)
    return undefined;
  const allowed = [
    "operation_id",
    "status",
    "committed_at",
    "receipt_id",
    "intake_receipt",
    "resource_id",
    "resource_version",
  ];
  return Object.keys(x).every((key) => allowed.includes(key)) ? receipt : undefined;
}

export function validateDraft(value: IntakeDraft): IntakeIssues {
  const issues: IntakeIssues = {};
  if (!value.title.trim()) issues.title = "required";
  else if ([...value.title].length > 120) issues.title = "too_long";
  if (!value.description.trim()) issues.description = "required";
  else if ([...value.description].length > 2000) issues.description = "too_long";
  return issues;
}

export function readFieldIssues(value: unknown): IntakeIssues | undefined {
  const err = object(object(value)?.error);
  const fields = object(err?.field_errors);
  if (
    !err ||
    Object.keys(err).length !== 4 ||
    err.code !== "INTAKE_FIELDS_INVALID" ||
    err.message !== "Periksa isian laporan." ||
    typeof err.request_id !== "string" ||
    !err.request_id ||
    !fields ||
    !Object.keys(fields).length
  )
    return undefined;
  for (const [key, issue] of Object.entries(fields)) {
    if (key !== "title" && key !== "description") return undefined;
    if (issue !== "required" && issue !== "too_long" && issue !== "invalid_type") return undefined;
  }
  return fields as IntakeIssues;
}

export function pendingSlot(actor: string, workspace: string) {
  return `nexora.p0a.intake.${actor}.${workspace}`;
}

export type PendingState = PendingIntake | "unavailable" | null;

export function openPending(storage: Pick<Storage, "getItem">, slot: string): PendingState {
  try {
    const raw = storage.getItem(slot);
    if (raw === null) return null;
    const data = object(JSON.parse(raw));
    if (
      typeof data?.key === "string" &&
      keyPattern.test(data.key) &&
      !/[^A-Za-z0-9_-]/.test(data.key) &&
      typeof data.attemptedAt === "number" &&
      Number.isSafeInteger(data.attemptedAt) &&
      data.attemptedAt >= 0 &&
      typeof data.automaticCheckUsed === "boolean" &&
      Object.keys(data).length === 3
    ) {
      return {
        key: data.key,
        attemptedAt: data.attemptedAt,
        automaticCheckUsed: data.automaticCheckUsed,
      };
    }
  } catch {
    // Fail closed: inaccessible or corrupt storage is not evidence of no previous send.
  }
  return "unavailable";
}

export function storePending(
  storage: Pick<Storage, "setItem">,
  slot: string,
  pending: PendingIntake,
) {
  try {
    storage.setItem(slot, JSON.stringify(pending));
    return true;
  } catch {
    return false;
  }
}

export function clearPending(storage: Pick<Storage, "removeItem">, slot: string) {
  try {
    storage.removeItem(slot);
    return true;
  } catch {
    return false;
  }
}

export function canAutoCheck(pending: PendingIntake, now: number) {
  const elapsed = now - pending.attemptedAt;
  return !pending.automaticCheckUsed && elapsed >= 0 && elapsed < 24 * 60 * 60 * 1000;
}

export type JsonResult = { status: number; payload: unknown } | undefined;
export async function fetchP0a(path: string, options: RequestInit = {}): Promise<JsonResult> {
  try {
    const response = await fetch(path, {
      ...options,
      cache: "no-store",
      credentials: "same-origin",
      redirect: "error",
      signal: options.signal
        ? AbortSignal.any([options.signal, AbortSignal.timeout(8000)])
        : AbortSignal.timeout(8000),
    });
    const mediaType = response.headers.get("content-type")?.split(";", 1)[0]?.trim().toLowerCase();
    if (mediaType !== "application/json") return { status: response.status, payload: null };
    try {
      return { status: response.status, payload: await response.json() };
    } catch {
      return { status: response.status, payload: null };
    }
  } catch {
    return undefined;
  }
}
