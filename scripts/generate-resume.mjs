/**
 * Renders the /cv route to two PDFs with headless Chromium:
 *
 *   public/resume.pdf        dark, matching the site   (screen media)
 *   public/resume-print.pdf  light, ink-friendly       (print media)
 *
 * Chromium renders with print media by default, so the light variant falls
 * straight out of the `@media print` block in globals.css — the same output a
 * recruiter gets pressing Cmd+P on /cv. The dark one has to opt back into
 * screen media explicitly.
 *
 * The CV is a real page reading the same data modules as the site, so neither
 * PDF can drift from what a recruiter sees on the web.
 *
 * Requires a production build first — `npm run build && npm run resume`.
 * One-time setup: `npx playwright install chromium`.
 */
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir } from "node:fs/promises";
import { createServer } from "node:net";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { chromium } from "playwright";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT_DARK = join(ROOT, "public", "resume.pdf");
const OUT_LIGHT = join(ROOT, "public", "resume-print.pdf");

if (!existsSync(join(ROOT, ".next"))) {
  console.error("No .next build found. Run `npm run build` first.");
  process.exit(1);
}

/** Ask the OS for a port nothing is using, so this never clashes with a dev server. */
function freePort() {
  return new Promise((resolve, reject) => {
    const srv = createServer();
    srv.on("error", reject);
    srv.listen(0, "127.0.0.1", () => {
      const { port } = srv.address();
      srv.close(() => resolve(port));
    });
  });
}

async function waitForServer(url, timeoutMs = 60_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // not listening yet
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Server did not become ready at ${url}`);
}

const port = await freePort();
const origin = `http://127.0.0.1:${port}`;

const server = spawn("npx", ["next", "start", "-p", String(port)], {
  cwd: ROOT,
  stdio: ["ignore", "ignore", "inherit"],
});

let browser;
try {
  await waitForServer(`${origin}/cv`);

  browser = await chromium.launch();
  // The site follows the OS theme, chosen at load time, so set dark before
  // navigating. The print variant overrides every token via `@media print`.
  const page = await browser.newPage({ colorScheme: "dark" });
  await page.goto(`${origin}/cv`, { waitUntil: "networkidle" });

  await mkdir(dirname(OUT_DARK), { recursive: true });

  const render = (path) =>
    page.pdf({
      path,
      format: "A4",
      // Both variants rely on background fills, so this is never optional.
      printBackground: true,
      margin: { top: "0", right: "0", bottom: "0", left: "0" },
    });

  // Dark: force screen media so the `@media print` overrides stay inert.
  await page.emulateMedia({ media: "screen" });
  await render(OUT_DARK);
  console.log(`Wrote ${OUT_DARK}`);

  // Light: print media, which is Chromium's default for page.pdf().
  await page.emulateMedia({ media: "print" });
  await render(OUT_LIGHT);
  console.log(`Wrote ${OUT_LIGHT}`);
} finally {
  await browser?.close();
  server.kill();
}
