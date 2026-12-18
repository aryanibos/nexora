import { fork } from "node:child_process";
import { once } from "node:events";
import { fileURLToPath } from "node:url";
import { readLocalPorts } from "./local-config.mjs";
import { createLocalWeb } from "./local-web.mjs";

const { apiPort, webPort } = readLocalPorts(process.env);

const child = fork(fileURLToPath(new URL("../apps/api/dist/main.js", import.meta.url)), [], {
  env: { ...process.env, NEXORA_API_PORT: String(apiPort) },
  windowsHide: true,
});

let web;
let stopping;
async function stop() {
  if (stopping) return stopping;
  stopping = (async () => {
    try {
      await web?.close();
    } finally {
      if (child.exitCode === null && child.signalCode === null) {
        const exited = once(child, "exit");
        if (child.connected) child.disconnect();
        const timeout = setTimeout(() => child.kill(), 2000);
        timeout.unref();
        try {
          await exited;
        } finally {
          clearTimeout(timeout);
        }
      }
    }
  })();
  return stopping;
}

for (const event of ["SIGINT", "SIGTERM"]) {
  process.once(
    event,
    () =>
      void stop().catch((error) => {
        console.error(error);
        process.exitCode = 1;
      }),
  );
}

async function awaitAddress() {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const [message] = await Promise.race([
      once(child, "message", { signal: controller.signal }),
      once(child, "exit", { signal: controller.signal }).then(() => {
        throw new Error("The API exited before startup. Check the selected port.");
      }),
    ]);
    if (message?.ready !== true || typeof message.address !== "string") {
      throw new Error("The API did not provide a local health address.");
    }
    return message.address;
  } finally {
    clearTimeout(timeout);
    controller.abort();
  }
}

try {
  const address = await awaitAddress();
  web = await createLocalWeb(address, webPort);
  await web.listen();
  const listen = web.httpServer?.address();
  if (!listen || typeof listen === "string" || listen.address !== "127.0.0.1") {
    throw new Error("Vite did not bind to the expected IPv4 loopback.");
  }
  console.log("NEXORA web: http://127.0.0.1:" + listen.port);
  console.log("NEXORA API: " + address + "/health");
  console.log("Press Ctrl+C to stop the local foundation.");
  child.once("exit", () => {
    if (!stopping)
      console.error("Local API stopped. The web interface reports this on the next check.");
  });
} catch (error) {
  console.error(error);
  process.exitCode = 1;
  await stop();
}
