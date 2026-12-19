import { execFile } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { randomBytes } from "node:crypto";
import { once } from "node:events";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { promisify } from "node:util";
import postgres from "postgres";

const run = promisify(execFile);
const ownerUser = "nexora_owner";
export const runtimeRole = "nexora_runtime";

export async function startP0aPostgres({ binDir, shareDir } = {}) {
  const root = await mkdtemp(join(tmpdir(), "nexora-p0a-"));
  const data = join(root, "db");
  const executable = (name) => (binDir ? join(resolve(binDir), name) : name);
  const pgctl = (...args) => run(executable("pg_ctl"), ["-D", data, ...args], { timeout: 30000 });
  let active = false;
  let owner;
  let sql;
  const ownerPassword = randomBytes(32).toString("hex");
  const runtimePassword = randomBytes(32).toString("hex");
  const passwordFile = join(root, "bootstrap-password");
  async function close() {
    try {
      await Promise.allSettled([sql?.end({ timeout: 2 }), owner?.end({ timeout: 2 })]);
      if (active) await pgctl("-w", "-m", "fast", "stop");
      await rm(root, { force: true, recursive: true });
    } finally {
      active = false;
    }
  }
  try {
    await writeFile(passwordFile, ownerPassword + "\n", { mode: 0o600, flag: "wx" });
    await run(
      executable("initdb"),
      [
        "-D",
        data,
        "-U",
        ownerUser,
        "--auth-local=reject",
        "--auth-host=scram-sha-256",
        "--pwfile",
        passwordFile,
        "--no-locale",
        "--encoding=UTF8",
        ...(shareDir ? ["-L", resolve(shareDir)] : []),
      ],
      { timeout: 30000 },
    );
    await rm(passwordFile);
    const socket = createServer();
    socket.listen(0, "127.0.0.1");
    await once(socket, "listening");
    const port = socket.address().port;
    await new Promise((accept, reject) =>
      socket.close((error) => (error ? reject(error) : accept())),
    );
    await pgctl(
      "-w",
      "-l",
      join(root, "server.log"),
      "-o",
      "-c listen_addresses=127.0.0.1 -c unix_socket_directories='' -p " + port,
      "start",
    );
    active = true;
    const options = {
      host: "127.0.0.1",
      port,
      database: "postgres",
      idle_timeout: 2,
      connect_timeout: 5,
    };
    owner = postgres({ ...options, username: ownerUser, password: ownerPassword, max: 2 });
    // The only interpolated value is a freshly generated 64-character lowercase hex secret.
    await owner.unsafe(
      "CREATE ROLE nexora_runtime LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOINHERIT NOBYPASSRLS PASSWORD '" +
        runtimePassword +
        "'",
    );
    sql = postgres({ ...options, username: runtimeRole, password: runtimePassword, max: 8 });
    return { owner, sql, close };
  } catch (error) {
    await close();
    throw new Error("Isolated PostgreSQL startup failed (" + (error.code || "unknown") + ").");
  }
}
