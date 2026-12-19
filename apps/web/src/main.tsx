import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { checkLocalHealth, type LocalHealthResult } from "./local-health";
import "./styles.css";
import { P0a } from "./p0a";

type Health = "checking" | LocalHealthResult;

const statuses: Record<Health, string> = {
  checking: "Memeriksa API lokal",
  connected: "API lokal terhubung",
  offline: "API lokal tidak dapat dijangkau",
  invalid: "Respons API lokal tidak valid",
};

function Foundation() {
  const [attempt, setAttempt] = useState(0);
  const [health, setHealth] = useState<Health>("checking");

  useEffect(() => {
    const cancelled = new AbortController();

    const signal = AbortSignal.any([cancelled.signal, AbortSignal.timeout(4000)]);
    void checkLocalHealth(signal).then((result) => {
      if (!cancelled.signal.aborted) setHealth(result);
    });
    return () => cancelled.abort();
  }, [attempt]);

  function checkAgain() {
    if (health === "checking") return;
    setHealth("checking");
    setAttempt((previous) => previous + 1);
  }

  return (
    <main className="workspace">
      <header>
        <p className="brand">
          NEXORA <span>Sprint 0</span>
        </p>
        <h1>Pondasi ruang kerja</h1>
        <p className="summary">
          Ini hanya pratinjau di komputer ini. Login, laporan, dan data pengguna belum tersedia.
        </p>
      </header>
      <section className="connection" aria-labelledby="connection-heading">
        <h2 id="connection-heading">Koneksi aplikasi</h2>
        <p className={`status ${health}`} role="status">
          <span className="dot" aria-hidden="true" />
          {statuses[health]}
        </p>
        <p>Yang diperiksa hanya koneksi ke proses Fastify lokal, bukan login atau database.</p>
        {health === "offline" && <p>Periksa proses Fastify di terminal, lalu cek kembali.</p>}
        {health === "invalid" && (
          <p>Pastikan launcher NEXORA yang sedang berjalan, lalu cek kembali.</p>
        )}
        <button type="button" onClick={checkAgain} aria-disabled={health === "checking"}>
          Cek kembali
        </button>
      </section>
    </main>
  );
}

const root = document.getElementById("root");
if (!root) throw new Error("Missing root element.");
createRoot(root).render(
  <StrictMode>{window.location.pathname === "/p0a" ? <P0a /> : <Foundation />}</StrictMode>,
);
