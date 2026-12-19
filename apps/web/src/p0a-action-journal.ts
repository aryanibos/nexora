import { isId, object } from "./p0a-intake";

export type ActionOperation = "decideTicket" | "transitionTicket" | "returnTicket";
export type ActionIntent = { key: string; operation: ActionOperation; nextVersion: number };
export type ActionJournal = ActionIntent | "unavailable" | null;

export const actionSlot = (actor: string, workspacePath: string, ticketId: string) =>
  `nexora.p0a.action.${actor}.${workspacePath}.${ticketId}`;

const operations = new Set(["decideTicket", "transitionTicket", "returnTicket"]);

export function actionJournal(slot: string): ActionJournal {
  try {
    const raw = localStorage.getItem(slot);
    if (raw === null) return null;
    const data = object(JSON.parse(raw));
    if (
      !data ||
      Object.keys(data).length !== 3 ||
      !isId(data.key) ||
      typeof data.operation !== "string" ||
      !operations.has(data.operation) ||
      typeof data.nextVersion !== "number" ||
      !Number.isSafeInteger(data.nextVersion) ||
      data.nextVersion < 2
    )
      return "unavailable";
    return {
      key: data.key,
      operation: data.operation as ActionOperation,
      nextVersion: data.nextVersion,
    };
  } catch {
    return "unavailable";
  }
}

export function recordAction(slot: string, intent: ActionIntent) {
  try {
    localStorage.setItem(slot, JSON.stringify(intent));
    return true;
  } catch {
    return false;
  }
}

export function clearAction(slot: string, intent: ActionIntent) {
  try {
    const current = actionJournal(slot);
    if (current === "unavailable" || current?.key !== intent.key) return false;
    localStorage.removeItem(slot);
    return true;
  } catch {
    return false;
  }
}

export function readActionProof(value: unknown, intent: ActionIntent, ticket: string) {
  const result = object(value);
  return (
    !!result &&
    Object.keys(result).length === 6 &&
    result.status === "committed" &&
    result.operation_id === intent.operation &&
    isId(result.receipt_id) &&
    typeof result.committed_at === "string" &&
    Number.isFinite(Date.parse(result.committed_at)) &&
    result.resource_id === ticket &&
    result.resource_version === intent.nextVersion
  );
}
