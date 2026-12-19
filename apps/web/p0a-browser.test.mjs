import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import { chromium } from "playwright-core";
import { createServer } from "vite";

const ORG = "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";
const USER = "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb";
const TICKET = "cccccccc-cccc-4ccc-8ccc-cccccccccccc";
const RECEIPT = "dddddddd-dddd-4ddd-8ddd-dddddddddddd";
const proof = {
  status: "committed",
  receipt_id: RECEIPT,
  ticket_id: TICKET,
  initial_state: "new",
  initial_version: 1,
  received_at: "2026-12-19T05:00:00Z",
};

test(
  "mobile intake reconciles a lost response without a second POST, across reload and tabs",
  { timeout: 30_000 },
  async () => {
    const executablePath = process.env.NEXORA_BROWSER_EXECUTABLE;
    assert.ok(executablePath, "Point NEXORA_BROWSER_EXECUTABLE to an installed sandboxed Chromium");
    const server = await createServer({
      root: fileURLToPath(new URL("./", import.meta.url)),
      server: { host: "127.0.0.1", port: 0, strictPort: true },
    });
    let browser;
    try {
      await server.listen();
      const addr = server.httpServer.address();
      assert.equal(addr.address, "127.0.0.1");
      const origin = `http://127.0.0.1:${addr.port}`;
      browser = await chromium.launch({ executablePath, chromiumSandbox: true, headless: true });
      const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
      let posts = 0,
        lookups = 0,
        requestKey = "",
        allowProof = false,
        sendBadProof = false;
      await context.route("**/*", async (route) => {
        const request = route.request();
        const url = new URL(request.url());
        if (url.origin !== origin) return route.abort();
        if (!url.pathname.startsWith("/api/v1/")) return route.continue();
        const json = (status, value) => route.fulfill({ status, json: value });
        if (url.pathname === "/api/v1/local/session")
          return json(200, {
            user_id: USER,
            display_name: "Pelapor sintetis",
            csrf_token: "csrf-fixture",
          });
        if (url.pathname === "/api/v1/workspaces")
          return json(200, {
            workspaces: [{ org_id: ORG, membership_id: USER, label: "Ruang A" }],
            next_cursor: null,
          });
        if (url.pathname.endsWith("/local/grants")) return json(200, { grants: ["report"] });
        if (url.pathname.endsWith("/tickets") && request.method() === "GET")
          return json(200, { tickets: [], next_cursor: null });
        if (url.pathname.endsWith("/tickets") && request.method() === "POST") {
          posts += 1;
          requestKey = request.headers()["idempotency-key"];
          // Simulate malformed upstream response after a request was sent; never infer rollback.
          return route.fulfill({
            status: 200,
            contentType: "text/html",
            body: "<b>Not a receipt</b>",
          });
        }
        if (url.pathname.endsWith("/mutation-receipt")) {
          lookups += 1;
          assert.equal(request.headers()["idempotency-key"], requestKey);
          assert.equal(request.headers()["x-operation-id"], "createTicket");
          if (!allowProof)
            return json(404, {
              error: {
                code: "RECEIPT_NOT_VISIBLE",
                message: "Bukti penerimaan belum terkonfirmasi.",
                request_id: "fixture",
              },
            });
          return json(200, {
            status: "committed",
            receipt_id: sendBadProof ? TICKET : RECEIPT,
            operation_id: "createTicket",
            committed_at: "2026-12-19T05:00:01Z",
            intake_receipt: proof,
          });
        }
        return json(404, { error: { code: "NOT_FOUND" } });
      });
      async function open(page) {
        await page.goto(origin + "/p0a");
        await page.getByLabel("Ruang kerja", { exact: true }).selectOption(ORG);
        await page.getByRole("button", { name: "Buka workspace", exact: true }).click();
        await page.getByRole("button", { name: "Buat laporan", exact: true }).first().click();
        await page.getByRole("heading", { name: "Buat laporan" }).waitFor();
      }
      const page = await context.newPage();
      page.setDefaultTimeout(5000);
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await open(page);
      const send = page.getByRole("button", { name: "Kirim laporan" });
      await send.click();
      const title = page.getByLabel("Judul (maksimal 120 karakter)", { exact: true });
      assert.equal(await title.evaluate((element) => element === document.activeElement), true);
      await title.fill("Gangguan perangkat sintetis");
      await page
        .getByLabel("Deskripsi (maksimal 2.000 karakter)", { exact: true })
        .fill("Uji lokal, tidak memuat data nyata.");
      await send.click();
      await page
        .getByText("Ketiadaan bukti bukan berarti laporan gagal.", { exact: false })
        .waitFor();
      assert.equal(posts, 1);
      assert.equal(lookups, 1);
      assert.equal(await send.isEnabled(), false);
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),
        false,
      );

      const another = await context.newPage();
      await open(another);
      assert.equal(await another.getByRole("button", { name: "Kirim laporan" }).isEnabled(), false);
      await open(page);
      assert.equal(lookups, 1);
      allowProof = true;
      sendBadProof = true;
      await page.getByRole("button", { name: "Cek lagi" }).click();
      await page
        .getByText("Ketiadaan bukti bukan berarti laporan gagal.", { exact: false })
        .waitFor();
      assert.equal(await send.isEnabled(), false);
      sendBadProof = false;
      await page.getByRole("button", { name: "Cek lagi" }).click();
      await page.getByLabel("Bukti penerimaan").getByText(TICKET).waitFor();
      await another.getByRole("button", { name: "Cek lagi" }).waitFor({ state: "detached" });
      assert.deepEqual({ posts, lookups, errors }, { posts: 1, lookups: 3, errors: [] });
    } finally {
      await browser?.close();
      await server.close();
    }
  },
);

test(
  "assignment lost response recovers the same decision and does not POST again",
  { timeout: 30_000 },
  async () => {
    const executablePath = process.env.NEXORA_BROWSER_EXECUTABLE;
    assert.ok(executablePath);
    const server = await createServer({
      root: fileURLToPath(new URL("./", import.meta.url)),
      server: { host: "127.0.0.1", port: 0, strictPort: true },
    });
    let browser;
    try {
      await server.listen();
      const addr = server.httpServer.address();
      assert.equal(addr.address, "127.0.0.1");
      const origin = `http://127.0.0.1:${addr.port}`;
      browser = await chromium.launch({ executablePath, chromiumSandbox: true, headless: true });
      const context = await browser.newContext();
      let writes = 0,
        reads = 0,
        key = "",
        assigned = false,
        badVersion = true,
        staleSnapshot = true;
      const title = "Tiket tugas sintetis";
      await context.route("**/*", async (route) => {
        const request = route.request();
        const url = new URL(request.url());
        if (url.origin !== origin) return route.abort();
        if (!url.pathname.startsWith("/api/v1/")) return route.continue();
        const json = (status, value) => route.fulfill({ status, json: value });
        const row = {
          title,
          ticket_id: TICKET,
          version: assigned ? 3 : 2,
          state: assigned ? "assigned" : "manual_triage",
        };
        if (url.pathname === "/api/v1/local/session")
          return json(200, {
            user_id: USER,
            display_name: "Peninjau sintetis",
            csrf_token: "csrf-fixture",
          });
        if (url.pathname === "/api/v1/workspaces")
          return json(200, {
            workspaces: [{ org_id: ORG, membership_id: USER, label: "Ruang A" }],
            next_cursor: null,
          });
        if (url.pathname.endsWith("/local/grants")) return json(200, { grants: ["assign"] });
        if (url.pathname.endsWith("/tickets"))
          return json(200, { tickets: [row], next_cursor: null });
        if (url.pathname.endsWith("/tickets/" + TICKET)) return json(200, row);
        if (url.pathname.endsWith("/local/actions"))
          return json(200, {
            ticket_id: TICKET,
            version: staleSnapshot ? 1 : row.version,
            actions: assigned ? [] : ["manual_assign"],
            ...(staleSnapshot ? { verification_evidence: "Bukti dari versi lain" } : {}),
          });
        if (url.pathname.endsWith("/catalog"))
          return json(200, {
            categories: [{ id: TICKET, label: "Kategori" }],
            queues: [{ id: ORG, label: "Antrean" }],
            eligible_people: [{ membership_id: USER, label: "PIC sintetis" }],
          });
        if (url.pathname.endsWith("/decisions")) {
          writes += 1;
          assert.equal(request.postDataJSON().reason_code, "Sesuai antrean");
          key = request.headers()["idempotency-key"];
          assigned = true;
          return route.abort();
        }
        if (url.pathname.endsWith("/mutation-receipt")) {
          reads += 1;
          assert.equal(request.headers()["idempotency-key"], key);
          assert.equal(request.headers()["x-operation-id"], "decideTicket");
          return json(200, {
            status: "committed",
            operation_id: "decideTicket",
            resource_id: TICKET,
            resource_version: badVersion ? 4 : 3,
            receipt_id: RECEIPT,
            committed_at: "2026-12-19T05:00:00Z",
          });
        }
        return json(404, {});
      });
      const page = await context.newPage();
      page.setDefaultTimeout(5000);
      async function open() {
        await page.goto(origin + "/p0a");
        await page.getByLabel("Ruang kerja", { exact: true }).selectOption(ORG);
        await page.getByRole("button", { name: "Buka workspace", exact: true }).click();
        await page.getByRole("button", { name: title }).click();
      }
      await open();
      await page.getByRole("alert").filter({ hasText: "Tiket berubah saat dimuat" }).waitFor();
      assert.equal(await page.getByRole("button", { name: "Tetapkan PIC" }).count(), 0);
      assert.equal(await page.getByText("Bukti dari versi lain").count(), 0);
      assert.equal(writes, 0);
      staleSnapshot = false;
      await page.getByRole("button", { name: "Muat ulang tiket" }).click();
      await page.getByLabel("PIC", { exact: true }).selectOption(USER);
      const assign = page.getByRole("button", { name: "Tetapkan PIC" });
      assert.equal(await assign.isEnabled(), false);
      await page.getByLabel("Alasan penugasan").fill("Sesuai antrean");
      await assign.click();
      await page.getByText("Hasil aksi belum terkonfirmasi.", { exact: false }).waitFor();
      assert.equal(writes, 1);
      assert.equal(reads, 0);
      await open();
      const check = page.getByRole("button", { name: "Cek bukti aksi" });
      await check.click();
      await page.getByText("Bukti aksi belum terkonfirmasi.", { exact: false }).waitFor();
      badVersion = false;
      await check.click();
      await page.getByText("Aksi terkonfirmasi.", { exact: true }).waitFor();
      await check.waitFor({ state: "detached" });
      assert.deepEqual({ writes, reads }, { writes: 1, reads: 2 });
    } finally {
      await browser?.close();
      await server.close();
    }
  },
);
