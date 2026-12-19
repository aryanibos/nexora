import Fastify from "fastify";
import { wireP0a, type P0aOptions } from "./p0a-http.js";

const health = { status: "ok", scope: "local-foundation" } as const;

export function createApp(options?: P0aOptions) {
  const app = Fastify({ logger: false, trustProxy: false });

  app.get(
    "/health",
    {
      schema: {
        response: {
          200: {
            type: "object",
            additionalProperties: false,
            required: ["status", "scope"],
            properties: {
              status: { type: "string", const: "ok" },
              scope: { type: "string", const: "local-foundation" },
            },
          },
        },
      },
    },
    (_, reply) => reply.header("Cache-Control", "no-store").send(health),
  );

  if (options) wireP0a(app, options);
  return app;
}
