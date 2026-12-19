import check from "./p0a-icons/Check.svg?no-inline";
import back from "./p0a-icons/ChevronLeft.svg?no-inline";
import file from "./p0a-icons/FileText.svg?no-inline";
import inbox from "./p0a-icons/Inbox.svg?no-inline";
import plus from "./p0a-icons/Plus.svg?no-inline";
import search from "./p0a-icons/Search.svg?no-inline";

const icons = { back, check, file, inbox, plus, search };

export function Icon({ name }: { name: keyof typeof icons }) {
  return <img className="p0a-icon" src={icons[name]} alt="" />;
}

export function Wordmark({ subtitle }: { subtitle: string }) {
  return (
    <div className="p0a-wordmark">
      <span className="p0a-avatar" aria-hidden="true">
        NX
      </span>
      <span>
        <strong>NEXORA</strong>
        <small>{subtitle}</small>
      </span>
    </div>
  );
}

const labels: Record<string, string> = {
  new: "New",
  manual_triage: "Manual Triage",
  assigned: "Assigned",
  in_progress: "In Progress",
  waiting: "Waiting",
  resolved: "Resolved",
  closed: "Closed",
  cancelled: "Cancelled",
  pending_review: "Pending Review",
};
export function TicketState({ state }: { state: string }) {
  return (
    <span className="p0a-chip" data-state={state}>
      {labels[state] ?? state}
    </span>
  );
}

export function Time({ value }: { value?: string }) {
  if (!value || !Number.isFinite(Date.parse(value))) return <>—</>;
  return (
    <time dateTime={value}>
      {new Intl.DateTimeFormat("id-ID", {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: "UTC",
      }).format(new Date(value))}{" "}
      UTC
    </time>
  );
}
