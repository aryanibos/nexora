import { useEffect, useRef, useState } from "react";
import { fetchP0a, isId, object } from "./p0a-intake";
import { Report } from "./p0a-report";
import { Tickets } from "./p0a-tickets";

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
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [message, setMessage] = useState("");
  const active = useRef<AbortController | null>(null);
  const fixture = new URLSearchParams(location.search).get("fixture") === "1";

  function hidePrivate() {
    active.current?.abort();
    setSession(undefined);
    setWorkspace("");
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

  return (
    <main className="p0a-main">
      <header className="p0a-header">
        <div>
          <p className="brand">
            NEXORA <span>P0A · uji lokal</span>
          </p>
          <h1>Ruang kerja laporan</h1>
          <p>Satu antrean sintetis. Jangan masukkan data nyata.</p>
        </div>
        <a href="/">Cek koneksi</a>
      </header>
      <p role="status">{state === "checking" ? "Memeriksa sesi…" : message}</p>
      {state === "unavailable" && <button onClick={() => void reconnect()}>Cek sesi lagi</button>}
      {(state === "signed-out" || state === "unavailable") && (
        <section className="p0a-card">
          <h2>Akses privat</h2>
          {state === "signed-out" && (
            <a className="p0a-primary" href="/api/v1/local/oidc/login">
              Masuk dengan OIDC lokal
            </a>
          )}
          {fixture && (
            <fieldset>
              <legend>Persona fixture sintetis</legend>
              {personas.map((persona) => (
                <button type="button" key={persona} onClick={() => void reconnect(persona)}>
                  {persona}
                </button>
              ))}
            </fieldset>
          )}
        </section>
      )}
      {session && state === "ready" && (
        <>
          <section className="p0a-card">
            <h2>Pilih ruang kerja</h2>
            <p>Masuk sebagai {session.display_name}</p>
            <button onClick={() => void reconnect(undefined, session)}>Keluar</button>
            {workspaces.length ? (
              <>
                <label htmlFor="p0a-workspace">Ruang kerja</label>
                <select
                  id="p0a-workspace"
                  value={workspace}
                  onChange={(e) => setWorkspace(e.currentTarget.value)}
                >
                  <option value="">Pilih ruang kerja</option>
                  {workspaces.map((w) => (
                    <option key={w.org_id} value={w.org_id}>
                      {w.label}
                    </option>
                  ))}
                </select>
              </>
            ) : (
              <p>Belum ada keanggotaan aktif.</p>
            )}
          </section>
          {workspace && (
            <ActiveWorkspace
              key={`${session.user_id}:${workspace}`}
              session={session}
              workspace={workspace}
              onUnauthorized={sessionExpired}
            />
          )}
        </>
      )}
    </main>
  );
}

function ActiveWorkspace({
  session,
  workspace,
  onUnauthorized,
}: {
  session: Session;
  workspace: string;
  onUnauthorized: () => void;
}) {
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
  if (!grants) return <p role="status">Memeriksa izin ruang kerja…</p>;
  return (
    <div className="p0a-layout">
      {grants.includes("report") && (
        <Report
          actor={session.user_id}
          workspace={workspace}
          csrf={session.csrf_token}
          onUnauthorized={onUnauthorized}
          onCommitted={() => setRevision((x) => x + 1)}
        />
      )}
      <Tickets
        actor={session.user_id}
        workspace={workspace}
        csrf={session.csrf_token}
        revision={revision}
        onUnauthorized={onUnauthorized}
      />
    </div>
  );
}
