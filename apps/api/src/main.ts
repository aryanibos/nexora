import { readApiPort } from "../../../tooling/local-config.mjs";
import { createApp } from "./app.js";

const app = createApp();

try {
  const address = await app.listen({ host: "127.0.0.1", port: readApiPort(process.env) });
  if (process.send) process.send({ ready: true, address });
  else console.log("NEXORA local API: " + address);
} catch (error) {
  console.error(error);
  await app.close();
  process.exitCode = 1;
}

let shutdown: Promise<void> | undefined;
function stop() {
  shutdown ??= app.close().then(() => {
    if (process.connected) process.disconnect?.();
  });
  void shutdown.catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}

for (const event of ["SIGINT", "SIGTERM", "disconnect"] as const) {
  process.once(event, stop);
}
