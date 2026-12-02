import { chromium } from "playwright";
import path from "node:path";
import fs from "node:fs";

const BASE = process.env.DASHBOARD_URL ?? "http://127.0.0.1:8080/";
const OUT = path.resolve(import.meta.dirname, "scenes");
fs.mkdirSync(OUT, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await chromium.launch({
  headless: true,
  executablePath:
    process.env.PLAYWRIGHT_CHROMIUM ??
    `${process.env.HOME}/.cache/ms-playwright/chromium-1246/chrome-linux64/chrome`,
});
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
const shot = async (name) => {
  await page.screenshot({ path: path.join(OUT, `${name}.png`) });
  console.log("shot", name);
};
const waitText = async (text, timeout = 30000) => {
  await page.waitForFunction(
    (needle) => document.body.innerText.includes(needle),
    text,
    { timeout },
  ).catch(() => {});
};
const clearDialogs = async () => {
  for (let i = 0; i < 3; i += 1) {
    if (!(await page.locator("[role=dialog]").count())) return;
    await page.keyboard.press("Escape").catch(() => {});
    await sleep(400);
  }
};

await page.goto(BASE, { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForSelector("text=ROOMS", { timeout: 60000 });
await sleep(3500);

// Architecture: wide view
await shot("01-architecture");

// Architecture: zoomed view
await page.mouse.move(900, 650);
await page.mouse.wheel(0, -700);
await sleep(1000);
await shot("02-architecture-zoom");

// Architecture: communities details in the right pane (main dashboard)
const rightPanel = page.locator('div.overflow-y-auto').filter({ hasText: "Districts" }).first();
if (await rightPanel.count()) {
  await rightPanel.evaluate((el) => { el.scrollTop = el.scrollHeight; });
  await sleep(900);
}
await shot("05-communities-pane");
if (await rightPanel.count()) {
  await rightPanel.evaluate((el) => { el.scrollTop = 0; });
  await sleep(500);
}

// Architecture: largest district selected
const district = page
  .getByRole("button", { name: /src\.main\.java-gen\.org\.compi/ })
  .first();
if (await district.count()) {
  await district.dispatchEvent("click");
  await sleep(1600);
}
await shot("03-district-focus");

// Architecture: expanded members
const expand = page.getByRole("button", { name: /^Expand:/ }).first();
if (await expand.count()) {
  await expand.click().catch(() => {});
  await waitText("loading the graph engine", 4000);
  await page.waitForFunction(
    () => !document.body.innerText.includes("loading the graph engine"),
    { timeout: 30000 },
  ).catch(() => {});
  await sleep(3000);
}
await shot("04-district-expanded");

// Architecture: communities pane on the right
await page.getByText("Communities", { exact: true }).first().scrollIntoViewIfNeeded().catch(() => {});
await sleep(1200);
await shot("04b-members-pane");

// Architecture: community overlay
const arch = page.getByRole("button", { name: "Architecture", exact: true });
await arch.click().catch(() => {});
await sleep(800);
const collapse = page.getByRole("button", { name: /collapse/i }).first();
if (await collapse.count()) await collapse.click().catch(() => {});
await sleep(800);
await page.getByRole("button", { name: "communities", exact: true }).click().catch(() => {});
await sleep(1800);
await shot("06-communities-overlay");

// Taint
await page.getByRole("button", { name: "Taint", exact: true }).click();
await page.waitForFunction(
  () => !document.body.innerText.includes("reading the bundle"),
  { timeout: 45000 },
).catch(() => {});
await sleep(1200);
const clear = page.locator('button[aria-label="clear focus"]');
if (await clear.count()) await clear.click().catch(() => {});
await sleep(600);
const fn = page.locator('[data-testid="taint-function-select"]');
await fn.waitFor({ state: "visible", timeout: 20000 }).catch(() => {});
if (await fn.count()) {
  const opts = await fn.locator("option").evaluateAll((os) => os.map((o) => o.value).filter(Boolean));
  if (opts.length) await fn.selectOption(opts[0]);
  await sleep(1600);
}
const row = page.locator("table tbody tr").first();
if (await row.count()) {
  await row.click().catch(() => {});
  await sleep(1800);
}
await shot("07-taint-path");

// Taint CFG
await page.getByRole("button", { name: "CFG", exact: true }).last().click().catch(() => {});
await waitText("CONTROL-FLOW", 20000);
await sleep(1800);
await shot("08-taint-cfg");

// Taint PDG / DFG
await page.getByRole("button", { name: "DFG", exact: true }).last().click().catch(() => {});
await waitText("PDG", 20000);
await sleep(1800);
await shot("09-taint-pdg");

// Taint blast, then change function from the dropdown
await page.getByRole("button", { name: "Blast", exact: true }).last().click().catch(() => {});
await page.waitForFunction(
  () => {
    const t = document.body.innerText;
    return t.includes("zone") && !t.includes("loading engine");
  },
  { timeout: 45000 },
).catch(() => {});
await sleep(1200);
if (await fn.count()) {
  const optionRows = await fn.locator("option").evaluateAll((os) =>
    os.map((o) => ({ value: o.value, text: o.textContent ?? "" })).filter((o) => o.value),
  );
  const biggest = optionRows.find((o) => o.text.includes("GetProductsRouteBuilder")) ?? optionRows[1];
  if (biggest) {
    await fn.selectOption(biggest.value);
    await sleep(2500);
  }
}
await shot("10-taint-blast");

// Understand: Ask
await page.getByRole("button", { name: "Understand", exact: true }).click();
await sleep(800);
await page.keyboard.press("Control+k");
await sleep(350);
await page.getByRole("button", { name: "Ask", exact: true }).click();
await sleep(300);
const ask = page.locator("[role=dialog] input").first();
await ask.fill("pricing rule calculate");
await ask.press("Enter");
await page.waitForFunction(
  () => {
    const t = document.body.innerText;
    return !t.includes("Retrieving and expanding") && document.querySelectorAll("[role=dialog] tbody tr").length > 0;
  },
  { timeout: 45000 },
).catch(() => {});
await sleep(800);
await shot("11-ask-results");
await clearDialogs();
await sleep(500);

// Understand: symbol search -> CFG
await page.keyboard.press("Control+k");
await sleep(350);
await page.getByRole("button", { name: "Symbols", exact: true }).click().catch(() => {});
await sleep(300);
const inp = page.locator("[role=dialog] input").first();
await inp.fill("getDynAttribute");
await waitText("getDynAttribute", 10000);
await sleep(900);
const hit = page
  .locator("[role=dialog] button")
  .filter({ hasText: "getDynAttribute" })
  .filter({ hasText: "InterfaceWrapperHelper.java" })
  .first();
if (await hit.count()) await hit.click();
else await page.locator("[role=dialog] button").filter({ hasText: "getDynAttribute" }).first().click();
await sleep(1500);
await clearDialogs();
await sleep(800);
await page.getByRole("button", { name: "CFG", exact: true }).click().catch(() => {});
await waitText("CONTROL-FLOW EDGES", 30000);
await sleep(1600);
await shot("12-understand-cfg");

// Source/code navigation view
const source = page.getByText("Source", { exact: true }).first();
if (await source.count()) await source.scrollIntoViewIfNeeded().catch(() => {});
await sleep(900);
await shot("13-understand-source");

await browser.close();
console.log("scenes captured");
