import { once } from "node:events";
import { createApp } from "../apps/api/dist/app.js";
import { installP0a } from "../apps/api/dist/p0a-store.js";
import { readLocalPorts } from "./local-config.mjs";
import { createLocalWeb } from "./local-web.mjs";
import { startP0aIssuer } from "./p0a-oidc.mjs";
import { runtimeRole, startP0aPostgres } from "./p0a-postgres.mjs";

export async function runP0aLocal(env = process.env) {
  const { apiPort, webPort } = readLocalPorts(env);
  if (webPort === 0) throw new Error("NEXORA_WEB_PORT must be fixed for the OIDC callback.");
  const webOrigin = "http://127.0.0.1:" + webPort;
  let database;
  let issuer;
  let app;
  let web;
  let stopping;
  function close() {
    stopping ??= (async () => {
      const results = await Promise.allSettled([web?.close(), app?.close(), issuer?.close()]);
      await database?.close();
      for (const result of results) {
        if (result.status === "rejected") throw result.reason;
      }
    })();
    return stopping;
  }
  try {
    database = await startP0aPostgres({ binDir: env.NEXORA_PG_BIN, shareDir: env.NEXORA_PG_SHARE });
    await installP0a(database.owner, runtimeRole);
    issuer = await startP0aIssuer(webOrigin);
    app = createApp({ sql: database.sql, origin: webOrigin, installAuth: issuer.installAuth });
    const apiOrigin = await app.listen({ host: "127.0.0.1", port: apiPort });
    web = await createLocalWeb(apiOrigin, webPort, { p0a: true });
    await web.listen();
    return { close, webOrigin, database };
  } catch (error) {
    await close();
    throw error;
  }
}

if (process.argv[1] && import.meta.url === new URL("file:" + process.argv[1]).href) {
  const demo = await runP0aLocal();
  const signal = Promise.race([once(process, "SIGINT"), once(process, "SIGTERM")]);
  console.log("NEXORA P0A sintetis: " + demo.webOrigin);
  await signal;
  await demo.close();
}
