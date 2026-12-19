import { type FormEvent, useEffect, useRef, useState } from "react";
import {
  canAutoCheck,
  clearPending,
  fetchP0a,
  openPending,
  pendingSlot,
  readFieldIssues,
  readLookup,
  readReceipt,
  storePending,
  validateDraft,
  type IntakeField,
  type IntakeIssues,
  type IntakePriority,
  type PendingIntake,
  type PendingState,
  type Receipt,
} from "./p0a-intake";

import { Icon, TicketState, Time } from "./p0a-ui";

type Props = {
  actor: string;
  workspace: string;
  csrf: string;
  onUnauthorized: () => void;
  onCommitted: () => void;
  visible: boolean;
  onNew: () => void;
  onBack: () => void;
  onTicket: (id: string) => void;
};

function journal(slot: string): PendingState {
  try {
    return openPending(window.localStorage, slot);
  } catch {
    return "unavailable";
  }
}
function keep(slot: string, intent: PendingIntake) {
  try {
    return storePending(window.localStorage, slot, intent);
  } catch {
    return false;
  }
}
function forget(slot: string, intent: PendingIntake) {
  try {
    const current = journal(slot);
    return (
      current !== "unavailable" &&
      current?.key === intent.key &&
      clearPending(window.localStorage, slot)
    );
  } catch {
    return false;
  }
}

const issueCopy = {
  required: "Wajib diisi.",
  too_long: "Melebihi batas karakter.",
  invalid_type: "Format teks tidak valid.",
};

export function Report({
  actor,
  workspace,
  csrf,
  onUnauthorized,
  onCommitted,
  onNew,
  visible,
  onBack,
  onTicket,
}: Props) {
  const slot = pendingSlot(actor, workspace);
  const prefix = `/api/v1/orgs/${workspace}`;
  const [pending, setPending] = useState(() => journal(slot));
  const [receipt, setReceipt] = useState<Receipt>();
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<IntakePriority | "">("");
  const [issues, setIssues] = useState<IntakeIssues>({});
  const active = useRef<AbortController | null>(null);
  const reportTitle = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    function synchronize(event: StorageEvent) {
      if (event.key === slot) setPending(journal(slot));
      if (event.key === null) setPending("unavailable");
    }
    window.addEventListener("storage", synchronize);
    return () => {
      active.current?.abort();
      window.removeEventListener("storage", synchronize);
    };
  }, [slot]);
  useEffect(() => {
    if (visible) reportTitle.current?.focus();
  }, [receipt, visible]);
  function begin() {
    const controller = new AbortController();
    active.current = controller;
    setBusy(true);
    return controller;
  }
  function end(controller: AbortController) {
    if (!controller.signal.aborted) setBusy(false);
    if (controller === active.current) active.current = null;
  }
  function confirm(value: Receipt, intent: PendingIntake) {
    if (!forget(slot, intent)) {
      setPending("unavailable");
      setNotice("Bukti diterima, tetapi status lokal tidak bisa dibersihkan.");
    } else {
      setPending(null);
      setNotice("Laporan masuk.");
    }
    setReceipt(value);
    setTitle("");
    setDescription("");
    setPriority("");
    onCommitted();
  }
  async function lookup(intent: PendingIntake, controller: AbortController) {
    const result = await fetchP0a(`${prefix}/mutation-receipt`, {
      headers: { "Idempotency-Key": intent.key, "X-Operation-Id": "createTicket" },
      signal: controller.signal,
    });
    if (controller.signal.aborted) return;
    if (result?.status === 401) {
      onUnauthorized();
      return;
    }
    const proof = result?.status === 200 ? readLookup(result.payload) : undefined;
    if (proof) confirm(proof, intent);
    else setNotice("Pengiriman belum terkonfirmasi. Ketiadaan bukti bukan berarti laporan gagal.");
  }
  async function withJournalLock(controller: AbortController, work: () => Promise<void>) {
    if (!navigator.locks) {
      setPending("unavailable");
      return;
    }
    try {
      await navigator.locks.request(slot, { ifAvailable: true }, async (lock) => {
        if (controller.signal.aborted) return;
        if (lock) await work();
        else {
          setPending(journal(slot));
          setNotice("Pengiriman sedang diperiksa di tab lain.");
        }
      });
    } catch {
      if (!controller.signal.aborted) setPending("unavailable");
    }
  }
  async function checkAgain() {
    if (!pending || pending === "unavailable" || active.current) return;
    const controller = begin();
    try {
      await withJournalLock(controller, async () => {
        const current = journal(slot);
        if (!current || current === "unavailable" || current.key !== pending.key) {
          setPending(current);
          return;
        }
        await lookup(current, controller);
      });
    } finally {
      end(controller);
    }
  }
  function showIssues(next: IntakeIssues) {
    setIssues(next);
    const field: IntakeField = next.title ? "title" : "description";
    document.getElementById(`p0a-${field}`)?.focus();
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (active.current || pending) return;
    const draft = { title, description, ...(priority ? { priority } : {}) };
    const nextIssues = validateDraft(draft);
    if (Object.keys(nextIssues).length) {
      showIssues(nextIssues);
      return;
    }
    const controller = begin();
    try {
      await withJournalLock(controller, () => register(draft, controller));
    } finally {
      end(controller);
    }
  }
  async function register(
    draft: { title: string; description: string; priority?: IntakePriority },
    controller: AbortController,
  ) {
    // The shared browser lock plus fresh journal read prevents concurrent tabs from replacing an intent.
    const saved = journal(slot);
    if (saved !== null) {
      setPending(saved);
      setNotice("Pengiriman belum terkonfirmasi. Cek bukti sebelum mengirim lagi.");
      return;
    }
    const intent = { key: crypto.randomUUID(), attemptedAt: Date.now(), automaticCheckUsed: false };
    if (!keep(slot, intent)) {
      setPending("unavailable");
      return;
    }
    setPending(intent);
    setIssues({});
    setReceipt(undefined);
    setNotice("Mengirim laporan…");
    const result = await fetchP0a(`${prefix}/tickets`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-CSRF-Token": csrf,
        "Idempotency-Key": intent.key,
      },
      body: JSON.stringify(draft),
      signal: controller.signal,
    });
    if (controller.signal.aborted) return;
    const proof = result?.status === 201 ? readReceipt(result.payload) : undefined;
    if (proof) {
      confirm(proof, intent);
      return;
    }
    if (result?.status === 401) {
      onUnauthorized();
      return;
    }
    const fieldIssues = result?.status === 400 ? readFieldIssues(result.payload) : undefined;
    if (fieldIssues) {
      setPending(forget(slot, intent) ? null : "unavailable");
      setNotice("Periksa isian laporan.");
      showIssues(fieldIssues);
      return;
    }
    setNotice("Pengiriman belum terkonfirmasi.");
    // Mark before fetching. A reload, expired session, or bad response never performs another automatic check.
    if (canAutoCheck(intent, Date.now())) {
      const used = { ...intent, automaticCheckUsed: true };
      if (keep(slot, used)) {
        setPending(used);
        await lookup(used, controller);
      }
    }
  }

  if (receipt)
    return (
      <section className="p0a-page" aria-labelledby="p0a-report-title">
        <h1 id="p0a-report-title" ref={reportTitle} tabIndex={-1}>
          Laporan sudah diterima
        </h1>
        <p className="p0a-muted">
          Bukti penerimaan adalah catatan awal tiket, bukan status terkini.
        </p>
        <div className="p0a-card p0a-receipt">
          <header className="p0a-card-heading">
            <h2>Bukti penerimaan</h2>
            <Icon name="check" />
          </header>
          <p className="p0a-feedback" role="status">
            {notice}
          </p>
          <dl aria-label="Bukti penerimaan">
            <div>
              <dt>ID tiket</dt>
              <dd className="p0a-id">{receipt.ticket_id}</dd>
            </div>
            <div>
              <dt>Diterima</dt>
              <dd>
                <Time value={receipt.received_at} />
              </dd>
            </div>
            <div>
              <dt>Status awal</dt>
              <dd>
                <TicketState state="new" />
              </dd>
            </div>
          </dl>
          <footer className="p0a-form-actions">
            <button
              type="button"
              className="p0a-primary"
              onClick={() => onTicket(receipt.ticket_id)}
            >
              Lihat tiket
            </button>
            <button type="button" onClick={onBack}>
              Kembali ke antrean
            </button>
            {!pending && (
              <button
                type="button"
                onClick={() => {
                  setReceipt(undefined);
                  setNotice("");
                  onNew();
                }}
              >
                Buat laporan lagi
              </button>
            )}
          </footer>
        </div>
      </section>
    );
  return (
    <section aria-labelledby="p0a-report-title" className="p0a-page">
      <h1 id="p0a-report-title" ref={reportTitle} tabIndex={-1}>
        Buat laporan
      </h1>
      <p className="p0a-muted">Laporkan masalah ke antrean sintetis.</p>
      <div className="p0a-report-grid">
        <div className="p0a-card">
          <header className="p0a-card-heading">
            <h2>Informasi laporan</h2>
          </header>
          <p role="status" className="p0a-feedback">
            {notice}
          </p>
          {pending && pending !== "unavailable" && (
            <div>
              <p>Bukti penerimaan belum terkonfirmasi. Cek pengiriman yang sama.</p>
              <button type="button" onClick={() => void checkAgain()} disabled={busy}>
                Cek lagi
              </button>
            </div>
          )}
          {pending === "unavailable" && (
            <p role="alert">
              Status kirim tidak bisa dibaca. Pengiriman baru ditahan. Minta Team Lead berizin
              memeriksa.
            </p>
          )}
          <form onSubmit={(event) => void submit(event)} noValidate>
            <label htmlFor="p0a-title">Judul (maksimal 120 karakter)</label>
            <input
              id="p0a-title"
              value={title}
              onChange={(e) => setTitle(e.currentTarget.value)}
              required
              readOnly={!!pending}
              aria-invalid={!!issues.title}
              aria-describedby={issues.title ? "p0a-title-error" : undefined}
            />
            <small className="p0a-counter" aria-hidden="true">
              {Array.from(title).length} / 120
            </small>
            {issues.title && <p id="p0a-title-error">{issueCopy[issues.title]}</p>}
            <label htmlFor="p0a-description">Deskripsi (maksimal 2.000 karakter)</label>
            <textarea
              id="p0a-description"
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.currentTarget.value)}
              required
              readOnly={!!pending}
              aria-invalid={!!issues.description}
              aria-describedby={issues.description ? "p0a-description-error" : undefined}
            />
            <small className="p0a-counter" aria-hidden="true">
              {Array.from(description).length} / 2.000
            </small>
            {issues.description && (
              <p id="p0a-description-error">{issueCopy[issues.description]}</p>
            )}
            <label htmlFor="p0a-priority">Prioritas (opsional)</label>
            <select
              id="p0a-priority"
              value={priority}
              onChange={(e) => setPriority(e.currentTarget.value as IntakePriority | "")}
              disabled={!!pending}
            >
              <option value="">Tanpa prioritas</option>
              <option value="low">Rendah</option>
              <option value="normal">Normal</option>
              <option value="high">Tinggi</option>
              <option value="critical">Kritis</option>
            </select>
            <footer className="p0a-form-actions">
              <button type="button" onClick={onBack} disabled={busy}>
                Kembali
              </button>
              <button className="p0a-primary" type="submit" disabled={busy || !!pending}>
                Kirim laporan
              </button>
            </footer>
          </form>
        </div>
        <aside className="p0a-card p0a-report-aside">
          <h2>Antrean tujuan</h2>
          <p>Antrean sintetis</p>
          <p>Jelaskan langkah kejadian. Jangan masukkan data nyata, kredensial, atau lampiran.</p>
        </aside>
      </div>
    </section>
  );
}
