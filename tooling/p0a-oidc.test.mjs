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

async function capture(page, name) {
  const folder = process.env.NEXORA_SCREENSHOTS;
  if (folder) await page.screenshot({ path: `${folder}/${name}.png` });
}

async function login(browser, origin, persona, width = 390) {
  const page = await browser.newPage({ viewport: { width, height: width === 390 ? 844 : 790 } });
  await page.route("**/*", (route) => {
    const u = new URL(route.request().url());
    return u.protocol === "http:" && u.hostname === "127.0.0.1" ? route.continue() : route.abort();
  });
  await page.goto(origin + "/p0a");
  const login = page.getByRole("link", { name: "Lanjutkan untuk masuk" });
  await login.waitFor();
  if (persona === "lead") await capture(page, "01-login");
  await login.click();
  await page.getByLabel("Akun sintetis").selectOption(persona);
  await byButton(page, "Masuk untuk uji").click();
  await byButton(page, "Izinkan untuk uji").click();
  await page.waitForURL(origin + "/p0a");
  await page.getByLabel("Ruang kerja").selectOption({ index: 1 });
  await page.getByRole("button", { name: "Buka workspace", exact: true }).click();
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
      await byButton(reporter, "Buat laporan").last().click();
      await reporter.getByLabel("Judul (maksimal 120 karakter)").fill(title);
      await reporter
        .getByLabel("Deskripsi (maksimal 2.000 karakter)")
        .fill("Data sintetis. Perangkat uji tidak merespons.");
      assert.equal(
        await reporter.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        true,
      );
      await capture(reporter, "02-mobile-intake");
      const receipt = await action(reporter, "Kirim laporan", "/tickets", 201);
      await reporter
        .getByRole("definition")
        .filter({ hasText: receipt.ticket_id })
        .first()
        .waitFor();
      assert.equal(receipt.initial_state, "new");
      assert.equal(
        await reporter.evaluate(() => document.activeElement?.textContent),
        "Laporan sudah diterima",
      );
      await capture(reporter, "03-mobile-receipt");
      await byButton(reporter, "Buat laporan lagi").press("Enter");
      await reporter.getByRole("heading", { name: "Buat laporan", exact: true }).waitFor();
      assert.equal(
        await reporter.evaluate(() => document.activeElement?.textContent),
        "Buat laporan",
      );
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
      await pic.getByText("Aksi terkonfirmasi.").waitFor();
      assert.equal(await byButton(pic, "Verifikasi dan tutup").count(), 0);
      assert.equal(
        await pic.getByText("Perangkat fixture sudah merespons.", { exact: true }).count(),
        0,
      );
      const lead = await login(browser, local.webOrigin, "lead", 1216);
      const search = lead.getByRole("searchbox", { name: "Cari judul atau ID tiket" });
      await search.fill("tidak-ada-tiket");
      await lead.getByText("Tidak ada tiket yang cocok.").waitFor();
      await search.fill(receipt.ticket_id);
      await byButton(lead, title).waitFor();
      await search.clear();
      await capture(lead, "04-desktop-queue");
      await byButton(lead, title).click();
      await lead.getByText("Laporan masuk", { exact: true }).waitFor();
      await lead.getByText("Perangkat fixture sudah merespons.", { exact: true }).waitFor();
      await capture(lead, "05-desktop-verification");
      await byButton(lead, "Bukti").click();
      assert.equal(
        await lead.getByText("Perangkat fixture sudah merespons.", { exact: true }).count(),
        1,
      );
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
