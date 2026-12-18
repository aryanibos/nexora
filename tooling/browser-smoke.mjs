import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import { chromium } from "playwright-core";
import { createApp } from "../apps/api/dist/app.js";
import { createLocalWeb } from "./local-web.mjs";

const candidates =
  process.platform === "win32"
    ? [
        "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
        "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
      ]
    : [];
const expected = { status: "ok", scope: "local-foundation" };

async function executable() {
  const env = process.env.NEXORA_BROWSER_EXECUTABLE;
  for (const path of env ? [env] : candidates) {
    try {
      await access(path);
      return path;
    } catch {
      // Try another local installation. Never download a browser automatically.
    }
  }
  throw new Error("Set NEXORA_BROWSER_EXECUTABLE to an installed Edge or Chrome binary.");
}

async function readHealth(target, init) {
  const response = await fetch(target + "/health", { ...init, signal: AbortSignal.timeout(4000) });
  return {
    status: response.status,
    noCache: response.headers.get("cache-control"),
    data: await response.json(),
  };
}

async function expectStatus(page, text) {
  await page.getByRole("status").filter({ hasText: text }).waitFor({ state: "visible" });
}

async function run() {
  let api = createApp();
  let backend;
  let web;
  let webOrigin;
  let browser;
  const errors = [];
  try {
    backend = await api.listen({ host: "127.0.0.1", port: 0 });
    const port = Number(new URL(backend).port);
    assert.deepEqual(await readHealth(backend), {
      status: 200,
      noCache: "no-store",
      data: expected,
    });
    web = await createLocalWeb(backend, 0);
    await web.listen();
    const socket = web.httpServer.address();
    assert.equal(socket.address, "127.0.0.1");
    webOrigin = "http://127.0.0.1:" + socket.port;
    assert.deepEqual(await readHealth(webOrigin + "/api"), {
      status: 200,
      noCache: "no-store",
      data: expected,
    });

    browser = await chromium.launch({
      executablePath: await executable(),
      headless: true,
      chromiumSandbox: true,
    });
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    page.setDefaultTimeout(7000);
    page.on("pageerror", (error) => errors.push(error.message));
    await page.route("**/*", async (route) => {
      if (new URL(route.request().url()).origin === webOrigin) await route.continue();
      else await route.abort();
    });
    const pageResponse = await page.goto(webOrigin, { waitUntil: "domcontentloaded" });
    assert.equal(pageResponse.status(), 200);
    await page.getByRole("heading", { name: "Pondasi ruang kerja" }).waitFor({ state: "visible" });
    await expectStatus(page, "API lokal terhubung");
    await page.keyboard.press("Tab");
    const button = page.getByRole("button", { name: "Cek kembali" });
    assert.equal(await button.evaluate((node) => document.activeElement === node), true);
    const overflows = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    assert.equal(overflows, false);

    await api.close();
    const fail = page.waitForResponse(
      (response) => response.url() === webOrigin + "/api/health" && response.status() >= 500,
    );
    await page.keyboard.press("Enter");
    await fail;
    await expectStatus(page, "API lokal tidak dapat dijangkau");
    await assert.rejects(fetch(backend + "/health", { signal: AbortSignal.timeout(4000) }));

    api = createApp();
    await api.listen({ host: "127.0.0.1", port });
    const recovered = page.waitForResponse(
      (response) => response.url() === webOrigin + "/api/health" && response.status() === 200,
    );
    await button.click();
    await recovered;
    await expectStatus(page, "API lokal terhubung");

    const healthUrl = webOrigin + "/api/health";
    const fixtures = [
      { status: 200, contentType: "text/html", body: "<p>Not a health response</p>" },
      { status: 200, contentType: "application/json", body: "{" },
      { status: 201, contentType: "application/json", body: JSON.stringify(expected) },
      {
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ ...expected, unexpected: true }),
      },
    ];
    for (const fixture of fixtures) {
      const handle = (route) => route.fulfill(fixture);
      await page.route(healthUrl, handle);
      try {
        const received = page.waitForResponse((response) => response.url() === healthUrl);
        await button.click();
        assert.equal((await received).status(), fixture.status);
        await expectStatus(page, "Respons API lokal tidak valid");
      } finally {
        await page.unroute(healthUrl, handle);
      }
    }

    let followed = 0;
    const landing = webOrigin + "/__local_health_redirect_check";
    const rejectRedirect = async (route) => {
      followed += 1;
      await route.abort();
    };
    const directRedirect = (route) =>
      route.fulfill({ status: 302, headers: { Location: landing }, body: "" });
    await page.route(landing, rejectRedirect);
    await page.route(healthUrl, directRedirect);
    try {
      await button.click();
      await expectStatus(page, "API lokal tidak dapat dijangkau");
      assert.equal(followed, 0);
    } finally {
      await page.unroute(healthUrl, directRedirect);
      await page.unroute(landing, rejectRedirect);
    }
    await button.click();
    await expectStatus(page, "API lokal terhubung");
    assert.deepEqual(errors, []);
    console.log(
      JSON.stringify({
        browser: browser.version(),
        viewport: "390x844",
        api: 200,
        proxy: 200,
        keyboardRetry: true,
        mobileOverflow: false,
        apiOfflineReported: true,
        apiRecoveryReported: true,
        invalidResponsesRejected: fixtures.length,
        redirectFollowed: followed,
        recoveredAfterInvalidResponses: true,
        uncaughtPageErrors: errors.length,
      }),
    );
  } finally {
    await browser?.close();
    await Promise.all([web?.close(), api.close()]);
  }
  for (const origin of [webOrigin, backend]) {
    await assert.rejects(fetch(origin, { signal: AbortSignal.timeout(4000) }));
  }
  console.log("Owned browser, Vite and Fastify resources closed.");
}

await run();
