import assert from "node:assert/strict";
import { once } from "node:events";
import { createServer } from "node:net";
import { test } from "node:test";
import { chromium } from "playwright-core";
import { runP0aLocal } from "./p0a-local.mjs";

async function choosePort() {
  const socket = createServer();
  socket.listen(0, "127.0.0.1");
  await once(socket, "listening");
  const port = socket.address().port;
  await new Promise((resolve, reject) =>
    socket.close((error) => (error ? reject(error) : resolve())),
  );
  return String(port);
}

function byButton(page, name) {
  return page.getByRole("button", { name, exact: true });
}

async function login(browser, origin, persona) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.route("**/*", (route) => {
    const u = new URL(route.request().url());
    return u.protocol === "http:" && u.hostname === "127.0.0.1" ? route.continue() : route.abort();
  });
  await page.goto(origin + "/p0a");
  await page.getByRole("link", { name: "Masuk dengan OIDC lokal" }).click();
  await page.getByLabel("Akun sintetis").selectOption(persona);
  await byButton(page, "Masuk untuk uji").click();
  await byButton(page, "Izinkan untuk uji").click();
  await page.waitForURL(origin + "/p0a");
  await page.getByLabel("Ruang kerja").selectOption({ index: 1 });
  return page;
}

async function action(page, button, endpoint, status = 200) {
  const receive = page.waitForResponse(
    (r) => r.request().method() === "POST" && new URL(r.url()).pathname.endsWith(endpoint),
  );
  await byButton(page, button).click();
  const response = await receive;
  assert.equal(response.status(), status);
  return response.json();
}

test(
  "synthetic Chromium + real local OIDC + PostgreSQL: create, dispatch, resolve, close, workspace separation",
  { timeout: 60000 },
  async () => {
    assert.ok(
      process.env.NEXORA_BROWSER_EXECUTABLE,
      "Set NEXORA_BROWSER_EXECUTABLE for the local Chromium test.",
    );
    const local = await runP0aLocal({
      ...process.env,
      NEXORA_API_PORT: "0",
      NEXORA_WEB_PORT: await choosePort(),
    });
    let browser;
    try {
      browser = await chromium.launch({
        executablePath: process.env.NEXORA_BROWSER_EXECUTABLE,
        headless: true,
        chromiumSandbox: true,
      });
      const title = "Uji sintetis OIDC P0A";
      const reporter = await login(browser, local.webOrigin, "reporter");
      await reporter.getByLabel("Judul (maksimal 120 karakter)").fill(title);
      await reporter
        .getByLabel("Deskripsi (maksimal 2.000 karakter)")
        .fill("Data sintetis. Perangkat uji tidak merespons.");
      const receipt = await action(reporter, "Kirim laporan", "/tickets", 201);
      await reporter
        .getByRole("definition")
        .filter({ hasText: receipt.ticket_id })
        .first()
        .waitFor();
      assert.equal(receipt.initial_state, "new");
      const dispatcher = await login(browser, local.webOrigin, "dispatcher");
      await byButton(dispatcher, title).click();
      await action(dispatcher, "Mulai triase", "/transitions");
      await dispatcher.getByLabel("Kategori", { exact: true }).selectOption({ index: 1 });
      await dispatcher.getByLabel("Antrean", { exact: true }).selectOption({ index: 1 });
      await dispatcher.getByLabel("PIC", { exact: true }).selectOption({ label: "PIC Uji" });
      const assignmentReason = dispatcher.getByLabel("Alasan penugasan", { exact: true });
      if (await assignmentReason.count())
        await assignmentReason.fill("Penugasan untuk uji sintetis.");
      await action(dispatcher, "Tetapkan PIC", "/decisions");
      const pic = await login(browser, local.webOrigin, "pic");
      await byButton(pic, title).click();
      await action(pic, "Mulai pekerjaan", "/transitions");
      await pic.getByLabel("Bukti penyelesaian").fill("Perangkat fixture sudah merespons.");
      await action(pic, "Kirim bukti penyelesaian", "/transitions");
      assert.equal(await byButton(pic, "Verifikasi dan tutup").count(), 0);
      const lead = await login(browser, local.webOrigin, "lead");
      await byButton(lead, title).click();
      const result = await action(lead, "Verifikasi dan tutup", "/transitions");
      assert.equal(result.state, "closed");
      const outsider = await login(browser, local.webOrigin, "outsider");
      assert.equal(await byButton(outsider, title).count(), 0);
      const entries = await local.database
        .owner`select state from nexora_p0a.ticket where id=${receipt.ticket_id}`;
      assert.deepEqual([...entries], [{ state: "closed" }]);
    } finally {
      await browser?.close();
      await local.close();
    }
  },
);
