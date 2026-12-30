// ---------------------------------------------------------------------------
// Generates public/resume.pdf from the /resume page using headless Chrome.
//
// Usage:
//   1. Make sure the site is running (npm run dev, or npm run build && npm run start)
//   2. npm run resume
//
// Options (env vars):
//   RESUME_URL  URL of the resume page   (default: http://localhost:3000/resume)
//   RESUME_OUT  Output PDF path          (default: public/resume.pdf)
//   CHROME_PATH Path to Chrome / Edge    (default: auto-detected)
// ---------------------------------------------------------------------------
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const targetUrl = process.env.RESUME_URL ?? "http://localhost:3000/resume";
const outPath = path.resolve(root, process.env.RESUME_OUT ?? "public/resume.pdf");

function findBrowser() {
  const candidates = [
    process.env.CHROME_PATH,
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    path.join(
      process.env.LOCALAPPDATA ?? "",
      "Google/Chrome/Application/chrome.exe"
    ),
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ].filter(Boolean);

  return candidates.find((candidate) => existsSync(candidate)) ?? null;
}

function freePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.unref();
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      const port = typeof address === "object" && address ? address.port : 0;
      server.close(() => resolve(port));
    });
  });
}

const browserPath = findBrowser();
if (!browserPath) {
  console.error(
    "Could not find Chrome or Edge. Set CHROME_PATH to your browser executable and try again."
  );
  process.exit(1);
}

// Fail early with a helpful message if the site isn't running.
try {
  const res = await fetch(targetUrl);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
} catch (error) {
  console.error(`Could not reach ${targetUrl} (${error.message}).`);
  console.error("Start the site first (npm run dev, or npm run build && npm run start).");
  process.exit(1);
}

const port = await freePort();
const profileDir = path.join(
  os.tmpdir(),
  `resume-print-${process.pid}-${Date.now()}`
);

const browser = spawn(
  browserPath,
  [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--no-first-run",
    "--no-default-browser-check",
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${profileDir}`,
    "about:blank",
  ],
  { stdio: "ignore" }
);

async function waitForPage() {
  for (let i = 0; i < 80; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      const targets = await res.json();
      const page = targets.find((target) => target.type === "page");
      if (page) return page;
    } catch {
      // browser still starting
    }
    await delay(200);
  }
  throw new Error("Browser did not start in time.");
}

let ws;
try {
  const page = await waitForPage();
  ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.onopen = resolve;
    ws.onerror = () => reject(new Error("Could not connect to the browser."));
  });

  let nextId = 1;
  const pending = new Map();
  const waiters = new Map();

  ws.onmessage = (event) => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) reject(new Error(JSON.stringify(message.error)));
      else resolve(message.result);
      return;
    }
    if (message.method && waiters.has(message.method)) {
      for (const fn of waiters.get(message.method)) fn(message.params);
      waiters.delete(message.method);
    }
  };

  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = nextId++;
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });

  const once = (method) =>
    new Promise((resolve) => {
      waiters.set(method, [...(waiters.get(method) ?? []), resolve]);
    });

  await send("Page.enable");
  await send("Runtime.enable");

  const loaded = once("Page.loadEventFired");
  await send("Page.navigate", { url: targetUrl });
  await Promise.race([loaded, delay(15_000)]);

  // Wait for fonts and a stable layout before printing.
  await send("Runtime.evaluate", {
    expression: "document.fonts.ready.then(() => true)",
    awaitPromise: true,
    returnByValue: true,
  });
  await delay(600);

  const { data } = await send("Page.printToPDF", {
    printBackground: true,
    preferCSSPageSize: true,
    displayHeaderFooter: false,
    // Match the @page margins in globals.css (A4: 12mm top/bottom, 14mm sides).
    marginTop: 0.4724,
    marginBottom: 0.4724,
    marginLeft: 0.5512,
    marginRight: 0.5512,
  });

  const pdf = Buffer.from(data, "base64");
  if (pdf.subarray(0, 4).toString() !== "%PDF") {
    throw new Error("The printed output was not a valid PDF.");
  }

  mkdirSync(path.dirname(outPath), { recursive: true });
  writeFileSync(outPath, pdf);

  const pages = (pdf.toString("latin1").match(/\/Type\s*\/Page[^s]/g) ?? []).length;
  const relative = path.relative(root, outPath);
  console.log(
    `Wrote ${relative} (${(pdf.length / 1024).toFixed(1)} KB, ${pages} page${pages === 1 ? "" : "s"})`
  );
} catch (error) {
  console.error(`Failed to generate resume PDF: ${error.message}`);
  process.exitCode = 1;
} finally {
  try {
    ws?.close();
  } catch {}
  browser.kill();
  await delay(300);
  process.exit(process.exitCode ?? 0);
}
