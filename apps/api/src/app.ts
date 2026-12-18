import Fastify from "fastify";

const health = { status: "ok", scope: "local-foundation" } as const;

export function createApp() {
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

  return app;
}
