import { useEffect, useId, useRef, useState } from "react";
import { fetchP0a, isId, object } from "./p0a-intake";
import {
  actionSlot,
  actionJournal,
  clearAction,
  recordAction,
  readActionProof,
  type ActionIntent,
} from "./p0a-action-journal";
import { Icon, TicketState, Time } from "./p0a-ui";

type Action = "manual_triage" | "manual_assign" | "in_progress" | "resolved" | "closed" | "return";
const actionNames: Record<Action, string> = {
  manual_triage: "Mulai triase",
  manual_assign: "Tetapkan PIC",
  in_progress: "Mulai pekerjaan",
  resolved: "Kirim bukti penyelesaian",
  closed: "Verifikasi dan tutup",
  return: "Kembalikan untuk perbaikan",
};
const states = new Set([
  "new",
  "pending_review",
  "manual_triage",
  "assigned",
  "in_progress",
  "waiting",
  "resolved",
  "closed",
  "cancelled",
]);
type Ticket = {
  ticket_id: string;
  title: string;
  state: string;
  version: number;
  description?: string;
  received_at?: string;
  queue_id?: string | null;
  category_id?: string | null;
};
type Catalog = { categories: Choice[]; queues: Choice[]; people: Choice[] };
type Choice = { id: string; label: string };

function ticket(value: unknown): Ticket | undefined {
  const x = object(value);
  if (
    !isId(x?.ticket_id) ||
    typeof x?.title !== "string" ||
    typeof x?.state !== "string" ||
    !states.has(x.state) ||
    typeof x?.version !== "number" ||
    !Number.isSafeInteger(x.version) ||
    x.version < 1 ||
    (x.description !== undefined && typeof x.description !== "string") ||
    (x.queue_id !== undefined && x.queue_id !== null && !isId(x.queue_id)) ||
    (x.category_id !== undefined && x.category_id !== null && !isId(x.category_id))
  )
    return undefined;
  return {
    ticket_id: x.ticket_id,
    title: x.title,
    state: x.state,
    version: x.version,
    description: x.description,
    received_at: typeof x.received_at === "string" ? x.received_at : undefined,
    queue_id: x.queue_id,
    category_id: x.category_id,
  };
}
function choices(value: unknown, field: "id" | "membership_id"): Choice[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const rows: Choice[] = [];
  for (const v of value) {
    const row = object(v);
    const id = row?.[field];
    if (!isId(id) || typeof row?.label !== "string") return undefined;
    rows.push({ id, label: row.label });
  }
  return rows;
}
function catalog(value: unknown): Catalog | undefined {
  const x = object(value);
  const categories = choices(x?.categories, "id");
  const queues = choices(x?.queues, "id");
  const people = choices(x?.eligible_people, "membership_id");
  return categories && queues && people ? { categories, queues, people } : undefined;
}
function applied(value: unknown, id: string, version: number, action: Action) {
  const expected =
    action === "manual_assign"
      ? ["assigned"]
      : action === "return"
        ? ["manual_triage", "in_progress"]
        : [action];
  const x = object(value);
  return (
    x?.status === "committed" &&
    x.ticket_id === id &&
    x.version === version + 1 &&
    typeof x.state === "string" &&
    expected.includes(x.state) &&
    isId(x.receipt_id) &&
    isId(x.event_id)
  );
}
type Parts = {
  actor: string;
  workspace: string;
  csrf: string;
  revision: number;
  onUnauthorized: () => void;
};

const filters = [
  { id: "all", label: "Semua" },
  { id: "new", label: "Baru" },
  { id: "manual_triage", label: "Perlu PIC" },
  { id: "resolved", label: "Menunggu verifikasi" },
] as const;

export function Tickets({
  actor,
  workspace,
  csrf,
  revision,
  onUnauthorized,
  selected,
  onSelect,
}: Parts & { selected: string; onSelect: (id: string) => void }) {
  const prefix = `/api/v1/orgs/${workspace}`;
  const [rows, setRows] = useState<Ticket[]>();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<string>("all");
  const [issue, setIssue] = useState("");
  const [listVersion, setListVersion] = useState(0);
  useEffect(() => {
    if (selected) return;
    const controller = new AbortController();
    setIssue("");
    setRows(undefined);
    void fetchP0a(`${prefix}/tickets`, { signal: controller.signal }).then((r) => {
      if (controller.signal.aborted) return;
      if (r?.status === 401) return onUnauthorized();
      const entries = object(r?.payload)?.tickets;
      if (r?.status !== 200 || !Array.isArray(entries)) {
        setIssue("Daftar tiket tidak dapat dimuat.");
        return;
      }
      const decoded = entries.map(ticket);
      if (decoded.some((x) => x === undefined)) {
        setIssue("Respons daftar tiket tidak valid.");
        return;
      }
      setRows(decoded.filter((x): x is Ticket => !!x));
    });
    return () => controller.abort();
  }, [prefix, revision, listVersion, selected]);
  if (selected)
    return (
      <TicketPanel
        key={selected}
        actor={actor}
        prefix={prefix}
        id={selected}
        csrf={csrf}
        onUnauthorized={onUnauthorized}
        onBack={() => onSelect("")}
      />
    );
  const term = query.trim().toLocaleLowerCase("id");
  const visible = rows?.filter(
    (x) =>
      (filter === "all" || x.state === filter) &&
      (x.title.toLocaleLowerCase("id").includes(term) || x.ticket_id.toLowerCase().includes(term)),
  );
  return (
    <section className="p0a-page" aria-labelledby="p0a-queue-title">
      <h1 id="p0a-queue-title">Antrean tiket</h1>
      <p className="p0a-muted">Tinjau dan kelola tiket yang dapat Anda akses.</p>
      <div className="p0a-tabs" role="group" aria-label="Saring berdasarkan status">
        {filters.map((item) => (
          <button
            key={item.id}
            aria-pressed={filter === item.id}
            onClick={() => setFilter(item.id)}
          >
            {item.label}
            {rows ? (
              <span>{rows.filter((x) => item.id === "all" || x.state === item.id).length}</span>
            ) : null}
          </button>
        ))}
      </div>
      <div className="p0a-toolbar">
        <label className="p0a-search">
          <Icon name="search" />
          <input
            type="search"
            aria-label="Cari judul atau ID tiket"
            placeholder="Cari judul atau ID tiket"
            value={query}
            onChange={(e) => setQuery(e.currentTarget.value)}
          />
        </label>
        <button onClick={() => setListVersion((x) => x + 1)}>Muat ulang daftar</button>
      </div>
      {issue && <p role="alert">{issue}</p>}
      {!rows && !issue && <p role="status">Memuat tiket…</p>}
      {rows?.length === 0 && <div className="p0a-empty">Belum ada tiket yang dapat dilihat.</div>}
      {!!rows?.length && visible?.length === 0 && (
        <div className="p0a-empty">Tidak ada tiket yang cocok.</div>
      )}
      {!!visible?.length && (
        <div className="p0a-table-wrap">
          <table className="p0a-table">
            <thead>
              <tr>
                <th scope="col">Tiket</th>
                <th scope="col">Antrean</th>
                <th scope="col">Status</th>
                <th scope="col">Diterima</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((item) => (
                <tr key={item.ticket_id}>
                  <th scope="row">
                    <button onClick={() => onSelect(item.ticket_id)}>{item.title}</button>
                  </th>
                  <td>Antrean sintetis</td>
                  <td>
                    <TicketState state={item.state} />
                  </td>
                  <td>
                    <Time value={item.received_at} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {rows && (
        <p className="p0a-count" role="status">
          {visible?.length ?? 0} dari {rows.length} tiket yang dimuat
        </p>
      )}
    </section>
  );
}

const eventLabels: Record<string, string> = Object.assign(Object.create(null), {
  ticket_created: "Laporan masuk",
  manual_triage: "Triase manual",
  manual_assign: "PIC ditetapkan",
  in_progress: "Pekerjaan dimulai",
  resolved: "Bukti penyelesaian dikirim",
  closed: "Tiket ditutup",
  return: "Dikembalikan untuk perbaikan",
});
type TicketEvent = { event_id: string; label: string; at: string };
function readEvents(value: unknown): TicketEvent[] | undefined {
  const entries = object(value)?.events;
  if (!Array.isArray(entries)) return;
  const events: TicketEvent[] = [];
  for (const entry of entries) {
    const x = object(entry);
    if (
      !isId(x?.event_id) ||
      typeof x.label !== "string" ||
      typeof x.at !== "string" ||
      !Number.isFinite(Date.parse(x.at))
    )
      return;
    events.push({ event_id: x.event_id, label: x.label, at: x.at });
  }
  return events;
}

function TicketPanel({
  actor,
  prefix,
  id,
  csrf,
  onUnauthorized,
  onBack,
}: {
  actor: string;
  prefix: string;
  id: string;
  csrf: string;
  onUnauthorized: () => void;
  onBack: () => void;
}) {
  const path = `${prefix}/tickets/${id}`;
  const backButton = useRef<HTMLButtonElement>(null);
  useEffect(() => backButton.current?.focus(), []);
  const journalSlot = actionSlot(actor, prefix, id);
  const [pendingAction, setPendingAction] = useState(() => actionJournal(journalSlot));
  const [events, setEvents] = useState<TicketEvent[]>();
  const [historyIssue, setHistoryIssue] = useState(false);
  const [evidenceNote, setEvidenceNote] = useState("");
  const [showEvidence, setShowEvidence] = useState(false);
  const hasEvidence = Boolean(evidenceNote);
  const [detail, setDetail] = useState<Ticket>();
  const [actions, setActions] = useState<Action[]>([]);
  const [options, setOptions] = useState<Catalog>();
  const [loadVersion, setLoadVersion] = useState(0);
  const [loadIssue, setLoadIssue] = useState("");
  const [actionNotice, setActionNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [categoryId, setCategoryId] = useState("");
  const [queueId, setQueueId] = useState("");
  const [pic, setPic] = useState("");
  const [evidence, setEvidence] = useState("");
  const [reason, setReason] = useState("");
  const mutation = useRef<AbortController | null>(null);
  const [assignmentReason, setAssignmentReason] = useState("");
  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.key === journalSlot) setPendingAction(actionJournal(journalSlot));
      if (event.key === null) setPendingAction("unavailable");
    }
    window.addEventListener("storage", sync);
    return () => {
      mutation.current?.abort();
      window.removeEventListener("storage", sync);
    };
  }, [journalSlot]);
  useEffect(() => {
    const controller = new AbortController();
    setDetail(undefined);
    setActions([]);
    setOptions(undefined);
    setEvents(undefined);
    setHistoryIssue(false);
    setEvidenceNote("");
    setLoadIssue("");
    const init = { signal: controller.signal };
    void fetchP0a(`${path}/events`, init).then((r) => {
      if (controller.signal.aborted) return;
      if (r?.status === 401) return onUnauthorized();
      const next = r?.status === 200 ? readEvents(r.payload) : undefined;
      if (next) setEvents(next);
      else setHistoryIssue(true);
    });
    void Promise.all([fetchP0a(path, init), fetchP0a(`${path}/local/actions`, init)]).then(
      async ([r, a]) => {
        if (controller.signal.aborted) return;
        if (r?.status === 401 || a?.status === 401) return onUnauthorized();
        const next = r?.status === 200 ? ticket(r.payload) : undefined;
        if (!next || next.ticket_id !== id) {
          setLoadIssue("Tiket tidak dapat dibuka.");
          return;
        }
        const actionSnapshot = object(a?.payload);
        const rawActions = actionSnapshot?.actions;
        if (a?.status !== 200 || !Array.isArray(rawActions)) {
          setLoadIssue("Izin aksi belum dapat dipastikan.");
          return;
        }
        if (actionSnapshot?.ticket_id !== id || actionSnapshot.version !== next.version) {
          setLoadIssue("Tiket berubah saat dimuat. Muat ulang sebelum mengambil tindakan.");
          return;
        }
        const allowed = rawActions.filter(
          (x): x is Action => typeof x === "string" && Object.hasOwn(actionNames, x),
        );
        setDetail(next);
        setActions(allowed);
        const note = object(a.payload)?.verification_evidence;
        if (typeof note === "string") setEvidenceNote(note);
        if (allowed.includes("manual_assign")) {
          const c = await fetchP0a(`${prefix}/catalog`, init);
          if (controller.signal.aborted) return;
          if (c?.status === 401) return onUnauthorized();
          const decoded = c?.status === 200 ? catalog(c.payload) : undefined;
          if (decoded) {
            setOptions(decoded);
            setQueueId(
              next.queue_id ?? (decoded.queues.length === 1 ? (decoded.queues[0]?.id ?? "") : ""),
            );
            setCategoryId(
              next.category_id ??
                (decoded.categories.length === 1 ? (decoded.categories[0]?.id ?? "") : ""),
            );
            setPic("");
          } else setLoadIssue("Katalog penugasan tidak dapat dimuat.");
        }
      },
    );
    return () => controller.abort();
  }, [path, prefix, id, loadVersion]);

  function actionConfirmed(intent: ActionIntent) {
    setShowEvidence(false);
    setPendingAction(clearAction(journalSlot, intent) ? null : "unavailable");
    setActionNotice("Aksi terkonfirmasi.");
    setReason("");
    setAssignmentReason("");
    setEvidence("");
    setLoadVersion((x) => x + 1);
  }
  async function lockedAction(run: (controller: AbortController) => Promise<void>) {
    if (mutation.current) return;
    if (!navigator.locks) {
      setPendingAction("unavailable");
      return;
    }
    const controller = new AbortController();
    mutation.current = controller;
    setBusy(true);
    try {
      await navigator.locks.request(journalSlot, { ifAvailable: true }, async (lock) => {
        if (controller.signal.aborted) return;
        if (!lock) {
          setPendingAction(actionJournal(journalSlot));
          setActionNotice("Aksi sedang diproses di tab lain.");
          return;
        }
        await run(controller);
      });
    } catch {
      if (!controller.signal.aborted) setPendingAction("unavailable");
    } finally {
      if (!controller.signal.aborted) setBusy(false);
      if (mutation.current === controller) mutation.current = null;
    }
  }
  async function checkAction() {
    await lockedAction(async (controller) => {
      const current = actionJournal(journalSlot);
      setPendingAction(current);
      if (!current || current === "unavailable") return;
      const result = await fetchP0a(`${prefix}/mutation-receipt`, {
        headers: { "X-Operation-Id": current.operation, "Idempotency-Key": current.key },
        signal: controller.signal,
      });
      if (controller.signal.aborted) return;
      if (result?.status === 401) return onUnauthorized();
      if (result?.status === 200 && readActionProof(result.payload, current, id))
        actionConfirmed(current);
      else setActionNotice("Bukti aksi belum terkonfirmasi. Jangan ulangi aksi ini.");
    });
  }
  async function act(action: Action) {
    if (!detail || pendingAction || !actions.includes(action)) return;
    const expected_version = detail.version;
    const assign = action === "manual_assign";
    const returning = action === "return";
    const suffix = assign ? "decisions" : returning ? "return" : "transitions";
    const reason_code = assign ? assignmentReason.trim() : returning ? reason.trim() : action;
    const body = assign
      ? {
          decision: "manual_assign",
          expected_version,
          category_id: categoryId,
          queue_id: queueId,
          pic_membership_id: pic,
          reason_code,
        }
      : returning
        ? { expected_version, reason_code }
        : {
            target: action,
            expected_version,
            reason_code,
            ...(action === "resolved" ? { evidence_note: evidence } : {}),
          };
    await lockedAction(async (controller) => {
      const current = actionJournal(journalSlot);
      if (current !== null) {
        setPendingAction(current);
        return;
      }
      const intent: ActionIntent = {
        key: crypto.randomUUID(),
        operation: assign ? "decideTicket" : returning ? "returnTicket" : "transitionTicket",
        nextVersion: expected_version + 1,
      };
      if (!recordAction(journalSlot, intent)) {
        setPendingAction("unavailable");
        return;
      }
      setPendingAction(intent);
      setActionNotice("Menyimpan aksi…");
      const r = await fetchP0a(`${path}/${suffix}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-Token": csrf,
          "Idempotency-Key": intent.key,
        },
        body: JSON.stringify(body),
        signal: controller.signal,
      });
      if (controller.signal.aborted) return;
      if (r?.status === 401) return onUnauthorized();
      const code = object(object(r?.payload)?.error)?.code;
      if (
        (r?.status === 403 && code === "FORBIDDEN") ||
        (r?.status === 404 && code === "NOT_FOUND")
      ) {
        setPendingAction(clearAction(journalSlot, intent) ? null : "unavailable");
        setDetail(undefined);
        setActions([]);
        setActionNotice("Izin atau tiket tidak lagi tersedia.");
      } else if (
        (r?.status === 409 && (code === "VERSION_CONFLICT" || code === "STATE_CONFLICT")) ||
        (r?.status === 422 && (code === "NO_ELIGIBLE_PIC" || code === "INVALID_EVIDENCE"))
      ) {
        setPendingAction(clearAction(journalSlot, intent) ? null : "unavailable");
        setActions([]);
        setActionNotice("Aksi ditolak. Muat ulang tiket sebelum memutuskan lagi.");
      } else if (
        (r?.status === 200 || r?.status === 201) &&
        applied(r.payload, id, expected_version, action)
      ) {
        actionConfirmed(intent);
      } else
        setActionNotice("Hasil aksi belum terkonfirmasi. Periksa bukti; jangan ulangi aksi ini.");
    });
  }

  return (
    <section aria-labelledby="p0a-detail-heading">
      <header className="p0a-detail-title">
        <button className="p0a-back" type="button" ref={backButton} onClick={onBack}>
          <Icon name="back" />
          Kembali ke antrean
        </button>
        <h1 id="p0a-detail-heading">{detail?.title ?? "Detail tiket"}</h1>
        {detail && actions.includes("closed") && (
          <button
            type="button"
            className="p0a-primary"
            disabled={busy || !!pendingAction || !evidenceNote}
            onClick={() => void act("closed")}
          >
            {actionNames.closed}
          </button>
        )}
        <button disabled={busy} onClick={() => setLoadVersion((x) => x + 1)}>
          Muat ulang tiket
        </button>
      </header>
      {loadIssue && (
        <p role="alert" className="p0a-detail-notice">
          {loadIssue}
        </p>
      )}
      <p role="status" className="p0a-detail-notice">
        {actionNotice}
      </p>
      {pendingAction && pendingAction !== "unavailable" && (
        <div className="p0a-detail-notice">
          <button disabled={busy} onClick={() => void checkAction()}>
            Cek bukti aksi
          </button>
        </div>
      )}
      {pendingAction === "unavailable" && (
        <p className="p0a-detail-notice" role="alert">
          Status aksi tidak dapat dibaca. Mutasi ditahan.
        </p>
      )}
      {!detail && !loadIssue && (
        <p className="p0a-detail-notice" role="status">
          Memuat detail tiket…
        </p>
      )}
      {detail && (
        <div className="p0a-detail-grid">
          <div className="p0a-detail-main">
            <div className="p0a-tabs" role="group" aria-label="Tampilan tiket">
              <button
                aria-pressed={!showEvidence || !hasEvidence}
                onClick={() => setShowEvidence(false)}
              >
                Aktivitas
              </button>
              {evidenceNote && (
                <button aria-pressed={showEvidence} onClick={() => setShowEvidence(true)}>
                  Bukti
                </button>
              )}
            </div>
            {(!showEvidence || !evidenceNote) && (
              <div className="p0a-activity">
                <div className="p0a-timeline-row">
                  <span className="p0a-avatar" aria-hidden="true">
                    <Icon name="file" />
                  </span>
                  <div>
                    <strong>Laporan web</strong>
                    <p>{detail.description}</p>
                  </div>
                </div>
                {historyIssue ? (
                  <p role="status">Riwayat aktivitas belum dapat dimuat.</p>
                ) : !events ? (
                  <p role="status">Memuat riwayat aktivitas…</p>
                ) : (
                  <ol>
                    {events.map((entry) => (
                      <li className="p0a-timeline-row" key={entry.event_id}>
                        <span className="p0a-event-dot" aria-hidden="true" />
                        <div>
                          <strong>{eventLabels[entry.label] ?? "Perubahan tiket"}</strong>
                          <small>
                            <Time value={entry.at} />
                          </small>
                        </div>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            )}
            {evidenceNote && (
              <article className="p0a-card p0a-evidence">
                <strong>Bukti penyelesaian</strong>
                <p>{evidenceNote}</p>
              </article>
            )}
            <fieldset className="p0a-ticket-actions" disabled={busy || !!pendingAction}>
              <legend>Aksi sesuai izin</legend>
              {actions
                .filter((a) => a === "manual_triage" || a === "in_progress")
                .map((a) => (
                  <button className="p0a-primary" key={a} type="button" onClick={() => void act(a)}>
                    {actionNames[a]}
                  </button>
                ))}
              {actions.includes("manual_assign") && options && (
                <>
                  <ChoiceField
                    label="Kategori"
                    value={categoryId}
                    onChange={setCategoryId}
                    rows={options.categories}
                  />
                  <ChoiceField
                    label="Antrean"
                    value={queueId}
                    onChange={setQueueId}
                    rows={options.queues}
                  />
                  <ChoiceField label="PIC" value={pic} onChange={setPic} rows={options.people} />
                  {!options.people.length && (
                    <p>Belum ada PIC yang memenuhi syarat. Minta Team Lead berizin meninjau.</p>
                  )}
                  <label>
                    Alasan penugasan
                    <textarea
                      value={assignmentReason}
                      maxLength={500}
                      onChange={(e) => setAssignmentReason(e.currentTarget.value)}
                    />
                  </label>
                  <button
                    type="button"
                    disabled={!categoryId || !queueId || !pic || !assignmentReason.trim()}
                    onClick={() => void act("manual_assign")}
                  >
                    {actionNames.manual_assign}
                  </button>
                </>
              )}
              {actions.includes("resolved") && (
                <div>
                  <label>
                    Bukti penyelesaian
                    <textarea
                      value={evidence}
                      maxLength={500}
                      onChange={(e) => setEvidence(e.currentTarget.value)}
                    />
                  </label>
                  <button
                    type="button"
                    disabled={!evidence.trim()}
                    onClick={() => void act("resolved")}
                  >
                    {actionNames.resolved}
                  </button>
                </div>
              )}
              {actions.includes("return") && (
                <div>
                  <label>
                    Alasan perbaikan
                    <textarea
                      value={reason}
                      maxLength={500}
                      onChange={(e) => setReason(e.currentTarget.value)}
                    />
                  </label>
                  <button
                    type="button"
                    disabled={!reason.trim()}
                    onClick={() => void act("return")}
                  >
                    {actionNames.return}
                  </button>
                </div>
              )}
              {!actions.length && <p>Tidak ada aksi yang tersedia.</p>}
            </fieldset>
          </div>
          <aside className="p0a-context" aria-labelledby="p0a-context-heading">
            <h2 id="p0a-context-heading">
              <Icon name="file" />
              Konteks tiket
            </h2>
            <div className="p0a-card">
              <small>STATUS SAAT INI</small>
              <p>
                <TicketState state={detail.state} />
              </p>
              <dl>
                <div>
                  <dt>Antrean</dt>
                  <dd>Antrean sintetis</dd>
                </div>
                <div>
                  <dt>Versi</dt>
                  <dd>{detail.version}</dd>
                </div>
              </dl>
              <h3>Bukti penerimaan awal</h3>
              <dl>
                <div>
                  <dt>Status awal</dt>
                  <dd>
                    <TicketState state="new" />
                  </dd>
                </div>
                <div>
                  <dt>Diterima</dt>
                  <dd>
                    <Time value={detail.received_at} />
                  </dd>
                </div>
                <div>
                  <dt>ID tiket</dt>
                  <dd className="p0a-id">{detail.ticket_id}</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}

function ChoiceField({
  label,
  value,
  onChange,
  rows,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows: Choice[];
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.currentTarget.value)}>
        <option value="">Pilih {label}</option>
        {rows.map((r) => (
          <option key={r.id} value={r.id}>
            {r.label}
          </option>
        ))}
      </select>
    </div>
  );
}
