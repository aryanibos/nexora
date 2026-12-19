import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const webRoot = fileURLToPath(new URL("../apps/web", import.meta.url));

export async function createLocalWeb(apiOrigin, port, { p0a = false } = {}) {
  const url = new URL(apiOrigin);
  if (
    url.protocol !== "http:" ||
    url.hostname !== "127.0.0.1" ||
    !url.port ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash
  ) {
    throw new Error("The local health proxy requires an isolated IPv4 loopback target.");
  }

  return createServer({
    root: webRoot,
    server: {
      host: "127.0.0.1",
      port,
      strictPort: true,
      proxy: {
        ...(p0a ? { "^/api/v1(?:/|$)": { target: url.origin } } : {}),
        "^/api/health$": {
          target: url.origin,
          rewrite: () => "/health",
        },
      },
    },
  });
}
