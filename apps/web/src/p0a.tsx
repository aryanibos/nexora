import { useEffect, useRef, useState } from "react";
import { fetchP0a, isId, object } from "./p0a-intake";
import { Report } from "./p0a-report";
import { Tickets } from "./p0a-tickets";
import { Icon, Wordmark } from "./p0a-ui";
import "./p0a.css";

type Session = { user_id: string; display_name: string; csrf_token: string };
type Workspace = { org_id: string; label: string; membership_id: string };

function readSession(value: unknown): Session | undefined {
  const result = object(value);
  if (
    !isId(result?.user_id) ||
    typeof result?.display_name !== "string" ||
    typeof result?.csrf_token !== "string" ||
    !result.csrf_token
  )
    return undefined;
  return {
    user_id: result.user_id,
    display_name: result.display_name,
    csrf_token: result.csrf_token,
  };
}
function readWorkspaces(value: unknown): Workspace[] | undefined {
  const rows = object(value)?.workspaces;
  if (!Array.isArray(rows)) return undefined;
  const workspaces: Workspace[] = [];
  for (const row of rows) {
    const x = object(row);
    if (!isId(x?.org_id) || !isId(x?.membership_id) || typeof x?.label !== "string")
      return undefined;
    workspaces.push({ org_id: x.org_id, label: x.label, membership_id: x.membership_id });
  }
  return workspaces;
}
const personas = ["reporter", "dispatcher", "pic", "lead", "outsider"] as const;
const sessionPath = "/api/v1/local/session";

export function P0a() {
  const [session, setSession] = useState<Session>();
  const [state, setState] = useState<"checking" | "ready" | "signed-out" | "unavailable">(
    "checking",
  );
  const [workspace, setWorkspace] = useState("");
  const [choice, setChoice] = useState("");
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [message, setMessage] = useState("");
  const active = useRef<AbortController | null>(null);
  const fixture = new URLSearchParams(location.search).get("fixture") === "1";

  function hidePrivate() {
    active.current?.abort();
    setSession(undefined);
    setWorkspace("");
    setChoice("");
    setWorkspaces([]);
  }
  async function reconnect(input?: (typeof personas)[number], previous?: Session) {
    hidePrivate();
    const controller = new AbortController();
    active.current = controller;
    setState("checking");
    setMessage("");
    if (previous) {
      const logout = await fetchP0a(sessionPath, {
        method: "DELETE",
        headers: { "X-CSRF-Token": previous.csrf_token },
        signal: controller.signal,
      });
      if (controller.signal.aborted) return;
      if (logout?.status !== 204 && logout?.status !== 401) {
        setState("unavailable");
        setMessage("Keluar belum terkonfirmasi. Tidak menampilkan data privat.");
        return;
      }
      setState("signed-out");
      return;
    }
    const init: RequestInit = input
      ? {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ persona: input }),
        }
      : {};
    const result = await fetchP0a(sessionPath, { ...init, signal: controller.signal });
    if (controller.signal.aborted) return;
    if (result?.status === 401) {
      setState("signed-out");
      return;
    }
    const next = result?.status === 200 ? readSession(result.payload) : undefined;
    if (!next) {
      setState("unavailable");
      setMessage("Akses uji belum tersedia. Pastikan server P0A lokal aktif.");
      return;
    }
    const dirs = await fetchP0a("/api/v1/workspaces", { signal: controller.signal });
    if (controller.signal.aborted) return;
    if (dirs?.status === 401) {
      setState("signed-out");
      return;
    }
    const spaces = dirs?.status === 200 ? readWorkspaces(dirs.payload) : undefined;
    if (!spaces) {
      setState("unavailable");
      setMessage("Ruang kerja tidak dapat dimuat.");
      return;
    }
    setSession(next);
    setWorkspaces(spaces);
    setChoice(spaces.length === 1 ? (spaces[0]?.org_id ?? "") : "");
    setState("ready");
  }
  useEffect(() => {
    void reconnect();
    return () => active.current?.abort();
  }, []);
  function sessionExpired() {
    hidePrivate();
    setState("signed-out");
    setMessage("Sesi berakhir. Masuk kembali dengan akun yang sama untuk cek bukti pengiriman.");
  }

  const selectedWorkspace = workspaces.find((w) => w.org_id === workspace);
  if (session && state === "ready" && selectedWorkspace) {
    return (
      <main className="p0a-main">
        <ActiveWorkspace
          key={`${session.user_id}:${workspace}`}
          session={session}
          workspace={workspace}
          label={selectedWorkspace.label}
          onUnauthorized={sessionExpired}
          onSwitch={() => setWorkspace("")}
          onLogout={() => void reconnect(undefined, session)}
        />
      </main>
    );
  }
  return (
    <main className="p0a-main p0a-access">
      <header>
        <Wordmark subtitle="Workspace service desk" />
      </header>
      <section className="p0a-access-card" aria-labelledby="p0a-access-title">
        <h1 id="p0a-access-title">{state === "ready" ? "Pilih workspace" : "Masuk ke NEXORA"}</h1>
        <p role="status" className="p0a-feedback">
          {state === "checking" ? "Memeriksa sesi…" : message}
        </p>
        {session && state === "ready" ? (
          <>
            <p>Workspace yang ditampilkan sesuai keanggotaan akun ini.</p>
            {workspaces.length ? (
              <>
                <label htmlFor="p0a-workspace">Ruang kerja</label>
                <select
                  id="p0a-workspace"
                  value={choice}
                  onChange={(e) => setChoice(e.currentTarget.value)}
                >
                  <option value="">Pilih ruang kerja</option>
                  {workspaces.map((w) => (
                    <option key={w.org_id} value={w.org_id}>
                      {w.label}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  className="p0a-primary"
                  disabled={!choice}
                  onClick={() => setWorkspace(choice)}
                >
                  Buka workspace
                </button>
              </>
            ) : (
              <p>Belum ada keanggotaan aktif.</p>
            )}
            <button type="button" onClick={() => void reconnect(undefined, session)}>
              Keluar
            </button>
          </>
        ) : (
          <>
            <p>Gunakan akun yang terhubung ke workspace. Tidak ada pendaftaran publik.</p>
            <div className="p0a-access-hint">
              <strong>Akun workspace</strong>
              <p>Anda akan diarahkan ke penyedia identitas workspace.</p>
            </div>
            {state === "signed-out" && (
              <a className="p0a-primary" href="/api/v1/local/oidc/login">
                Lanjutkan untuk masuk
              </a>
            )}
            {state === "unavailable" && (
              <button type="button" onClick={() => void reconnect()}>
                Cek sesi lagi
              </button>
            )}
            {fixture && (state === "signed-out" || state === "unavailable") && (
              <fieldset>
                <legend>Persona fixture sintetis</legend>
                {personas.map((persona) => (
                  <button type="button" key={persona} onClick={() => void reconnect(persona)}>
                    {persona}
                  </button>
                ))}
              </fieldset>
            )}
            <p className="p0a-help">Butuh akses? Hubungi admin workspace.</p>
          </>
        )}
      </section>
      <footer>NEXORA / AKSES INTERNAL · P0A SINTETIS</footer>
    </main>
  );
}

function ActiveWorkspace({
  session,
  workspace,
  label,
  onSwitch,
  onLogout,
  onUnauthorized,
}: {
  session: Session;
  workspace: string;
  label: string;
  onSwitch: () => void;
  onLogout: () => void;
  onUnauthorized: () => void;
}) {
  const [view, setView] = useState<"queue" | "report">("queue");
  const [selected, setSelected] = useState("");
  const [revision, setRevision] = useState(0);
  const [grants, setGrants] = useState<string[]>();
  useEffect(() => {
    const controller = new AbortController();
    void fetchP0a(`/api/v1/orgs/${workspace}/local/grants`, { signal: controller.signal }).then(
      (result) => {
        if (controller.signal.aborted) return;
        if (result?.status === 401) onUnauthorized();
        else {
          const current = object(result?.payload)?.grants;
          if (
            result?.status === 200 &&
            Array.isArray(current) &&
            current.every((x) => typeof x === "string")
          ) {
            setGrants(current);
          } else setGrants([]);
        }
      },
    );
    return () => controller.abort();
  }, [workspace]);
  const canReport = grants?.includes("report");
  const isReport = view === "report" && canReport;
  const [receiptScreen, setReceiptScreen] = useState(false);
  const heading = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!selected && !isReport) heading.current?.focus();
  }, [selected, isReport]);
  function nav(next: "queue" | "report", id = "") {
    setSelected(id);
    setView(next);
  }
  return (
    <div className={`p0a-shell${isReport ? " p0a-shell-report" : ""}`}>
      <aside className="p0a-sidebar">
        <Wordmark subtitle={label} />
        <nav aria-label="Navigasi workspace">
          <button aria-current={!isReport ? "page" : undefined} onClick={() => nav("queue")}>
            <Icon name="inbox" />
            Antrean tiket
          </button>
          {canReport && (
            <button aria-current={isReport ? "page" : undefined} onClick={() => nav("report")}>
              <Icon name="plus" />
              Buat laporan
            </button>
          )}
        </nav>
        <div className="p0a-queue-name">
          <small>ANTREAN SAYA</small>
          <span>Antrean sintetis</span>
        </div>
        <div className="p0a-account">
          <strong>{session.display_name}</strong>
          <button type="button" onClick={onSwitch}>
            Ganti workspace
          </button>
          <button type="button" onClick={onLogout}>
            Keluar
          </button>
        </div>
      </aside>
      <div className="p0a-workspace">
        {!selected && (
          <header className="p0a-bar" ref={heading} tabIndex={-1}>
            {isReport ? (
              <button onClick={() => nav("queue")}>
                <Icon name="back" />
                Antrean tiket
              </button>
            ) : (
              <strong>Antrean tiket</strong>
            )}
            {isReport && <span>{receiptScreen ? "Bukti penerimaan" : "Buat laporan"}</span>}
            {!isReport && !selected && canReport && (
              <button className="p0a-primary" onClick={() => nav("report")}>
                <Icon name="plus" />
                Buat laporan
              </button>
            )}
          </header>
        )}
        {!grants && (
          <p className="p0a-page" role="status">
            Memeriksa izin ruang kerja…
          </p>
        )}
        {canReport && (
          <div hidden={!isReport}>
            <Report
              actor={session.user_id}
              workspace={workspace}
              csrf={session.csrf_token}
              visible={!!isReport}
              onUnauthorized={onUnauthorized}
              onCommitted={() => {
                setReceiptScreen(true);
                setRevision((x) => x + 1);
              }}
              onNew={() => setReceiptScreen(false)}
              onBack={() => nav("queue")}
              onTicket={(id) => nav("queue", id)}
            />
          </div>
        )}
        {grants && !isReport && (
          <Tickets
            actor={session.user_id}
            workspace={workspace}
            csrf={session.csrf_token}
            revision={revision}
            onUnauthorized={onUnauthorized}
            selected={selected}
            onSelect={setSelected}
          />
        )}
      </div>
    </div>
  );
}
