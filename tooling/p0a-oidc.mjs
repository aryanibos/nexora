import { generateKeyPairSync, randomBytes } from "node:crypto";
import { once } from "node:events";
import { createServer } from "node:http";
import { Provider } from "oidc-provider";
import * as oidc from "openid-client";

const subjects = new Set(["reporter", "dispatcher", "pic", "lead", "outsider"]);
const ttl = 5 * 60 * 1000;
const clientId = "nexora-local-fixture";
const callbackPath = "/api/v1/local/oidc/callback";
const loginPath = "/api/v1/local/oidc/login";
const cookieName = "nexora_p0a_flow";

export function isLoopbackOrigin(input) {
  const u = new URL(input);
  return u.protocol === "http:" && u.hostname === "127.0.0.1" && u.port && u.origin === input;
}

export async function startP0aIssuer(webOrigin) {
  if (!isLoopbackOrigin(webOrigin))
    throw new Error("OIDC fixture requires a fixed loopback origin.");
  let handle;
  const http = createServer((req, res) => {
    if (!handle) {
      res.writeHead(503).end();
      return;
    }
    handle(req, res);
  });
  http.listen(0, "127.0.0.1");
  await once(http, "listening");
  const issuer = "http://127.0.0.1:" + http.address().port;
  const redirectUri = webOrigin + callbackPath;
  const clientSecret = randomBytes(32).toString("base64url");
  const keys = generateKeyPairSync("ec", { namedCurve: "P-256" });
  try {
    const provider = new Provider(issuer, {
      clients: [
        {
          client_id: clientId,
          client_secret: clientSecret,
          grant_types: ["authorization_code"],
          response_types: ["code"],
          redirect_uris: [redirectUri],
          token_endpoint_auth_method: "client_secret_basic",
          id_token_signed_response_alg: "ES256",
        },
      ],
      jwks: {
        keys: [
          {
            ...keys.privateKey.export({ format: "jwk" }),
            kid: "temporary",
            use: "sig",
            alg: "ES256",
          },
        ],
      },
      cookies: { keys: [randomBytes(32).toString("base64url")] },
      pkce: { required: () => true },
      features: { devInteractions: { enabled: false } },
      ttl: { Interaction: 300 },
      interactions: {
        url: (_ctx, interaction) => "/synthetic-interaction/" + encodeURIComponent(interaction.uid),
      },
      findAccount: async (_ctx, sub) =>
        subjects.has(sub) ? { accountId: sub, claims: async () => ({ sub }) } : undefined,
    });
    const dispatch = provider.callback();
    handle = (req, res) => {
      const url = new URL(req.url ?? "/", issuer);
      if (/^\/synthetic-interaction\/[A-Za-z0-9_-]+$/.test(url.pathname)) {
        void renderInteraction(provider, req, res, issuer, webOrigin).catch(() => {
          if (!res.headersSent) res.writeHead(400, { "cache-control": "no-store" });
          if (!res.writableEnded) res.end("Interaksi sintetis tidak berlaku.");
        });
      } else {
        dispatch(req, res);
      }
    };
    const config = await oidc.discovery(
      new URL(issuer),
      clientId,
      clientSecret,
      oidc.ClientSecretBasic(clientSecret),
      {
        execute: [oidc.allowInsecureRequests, oidc.enableNonRepudiationChecks],
      },
    );
    const metadata = config.serverMetadata();
    if (
      [
        metadata.issuer,
        metadata.authorization_endpoint,
        metadata.token_endpoint,
        metadata.jwks_uri,
      ].some((value) => typeof value !== "string" || new URL(value).origin !== issuer)
    ) {
      throw new Error("Local issuer endpoints must stay on the pinned origin.");
    }
    return {
      close: () => new Promise((resolve) => http.close(resolve)),
      installAuth: bindAuth(config, webOrigin, redirectUri),
    };
  } catch (error) {
    http.close();
    throw error;
  }
}

async function renderInteraction(provider, req, res, issuer, webOrigin) {
  const details = await provider.interactionDetails(req, res);
  const form = details.prompt.name;
  if (form !== "login" && form !== "consent") throw new Error("Unexpected interaction.");
  if (req.method === "GET") {
    const content =
      form === "login"
        ? '<label>Akun sintetis <select name="persona">' +
          [...subjects].map((subject) => "<option>" + subject + "</option>").join("") +
          "</select></label>"
        : "<p>Izinkan NEXORA menerima identitas sintetis untuk uji lokal.</p>";
    res.writeHead(200, {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
      "content-security-policy":
        "default-src 'none'; form-action 'self' " + webOrigin + "; frame-ancestors 'none'",
      "referrer-policy": "strict-origin",
    });
    res.end(
      '<!doctype html><html lang="id"><title>NEXORA IdP fixture</title><main><h1>Identitas uji lokal</h1><form method="post">' +
        content +
        "<button>" +
        (form === "login" ? "Masuk untuk uji" : "Izinkan untuk uji") +
        "</button></form></main></html>",
    );
    return;
  }
  if (
    req.method !== "POST" ||
    req.headers.origin !== issuer ||
    !(req.headers["content-type"] ?? "").startsWith("application/x-www-form-urlencoded")
  )
    throw new Error("Invalid interaction request.");
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 256) throw new Error("Interaction body too large.");
    chunks.push(chunk);
  }
  if (form === "login") {
    const values = new URLSearchParams(Buffer.concat(chunks).toString()).getAll("persona");
    if (values.length !== 1 || !subjects.has(values[0]))
      throw new Error("Unknown fixture identity.");
    await provider.interactionFinished(
      req,
      res,
      { login: { accountId: values[0] } },
      { mergeWithLastSubmission: false },
    );
    return;
  }
  if (!subjects.has(details.session?.accountId) || details.params.client_id !== clientId)
    throw new Error("Invalid fixture grant.");
  const grant = details.grantId
    ? await provider.Grant.find(details.grantId)
    : new provider.Grant({ accountId: details.session.accountId, clientId });
  if (!grant) throw new Error("Missing fixture grant.");
  grant.addOIDCScope("openid");
  await provider.interactionFinished(
    req,
    res,
    { consent: { grantId: await grant.save() } },
    { mergeWithLastSubmission: true },
  );
}

function bindAuth(config, origin, redirectUri) {
  const flows = new Map();
  return (app, issue) => {
    app.get(loginPath, async (_request, reply) => {
      const now = Date.now();
      for (const [key, flow] of flows) if (flow.expires <= now) flows.delete(key);
      if (flows.size >= 64) return reply.code(429).header("cache-control", "no-store").send();
      const flow = {
        state: oidc.randomState(),
        nonce: oidc.randomNonce(),
        verifier: oidc.randomPKCECodeVerifier(),
        expires: now + ttl,
      };
      const flowId = randomBytes(32).toString("base64url");
      const url = oidc.buildAuthorizationUrl(config, {
        redirect_uri: redirectUri,
        scope: "openid",
        state: flow.state,
        nonce: flow.nonce,
        code_challenge: await oidc.calculatePKCECodeChallenge(flow.verifier),
        code_challenge_method: "S256",
        prompt: "login consent",
      });
      flows.set(flowId, flow);
      return reply
        .header("cache-control", "no-store")
        .header(
          "set-cookie",
          cookieName +
            "=" +
            flowId +
            "; Path=" +
            callbackPath +
            "; HttpOnly; SameSite=Lax; Max-Age=300",
        )
        .redirect(url.href);
    });
    app.get(callbackPath, async (request, reply) => {
      reply.header("cache-control", "no-store").header("referrer-policy", "no-referrer");
      const match = /(?:^|;\s*)nexora_p0a_flow=([A-Za-z0-9_-]{43})(?:;|$)/.exec(
        request.headers.cookie ?? "",
      );
      const id = match?.[1];
      const flow = id && flows.get(id);
      if (id) flows.delete(id);
      if (!flow || flow.expires <= Date.now())
        return reply.code(401).send({ error: "Sesi login uji tidak berlaku." });
      try {
        const current = new URL(request.raw.url ?? "", origin);
        if (current.origin !== origin || current.pathname !== callbackPath)
          throw new Error("callback mismatch");
        const tokens = await oidc.authorizationCodeGrant(config, current, {
          pkceCodeVerifier: flow.verifier,
          expectedState: flow.state,
          expectedNonce: flow.nonce,
          idTokenExpected: true,
        });
        const sub = tokens.claims()?.sub;
        if (!subjects.has(sub)) throw new Error("fixture identity unknown");
        await issue(sub, reply);
        return reply.redirect(origin + "/p0a");
      } catch {
        return reply.code(401).send({ error: "Login uji tidak terverifikasi." });
      }
    });
  };
}
