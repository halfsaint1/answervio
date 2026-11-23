// Captures interactive states for the test report. Usage: node scripts/state-screenshots.mjs [baseUrl] [outDir]
import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";

const base = process.argv[2] ?? "http://localhost:3200";
const out = process.argv[3] ?? "docs/screenshots/states";
await mkdir(out, { recursive: true });
const browser = await chromium.launch();

async function shot(width, height, name, fn) {
  const page = await browser.newPage({ viewport: { width, height } });
  await fn(page);
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${out}/${name}.png` });
  await page.close();
}

await shot(390, 844, "mobile-menu-open-390", async (p) => {
  await p.goto(base + "/");
  await p.getByRole("button", { name: "Menu" }).click();
});

await shot(1440, 900, "faq-open-1440", async (p) => {
  await p.goto(base + "/");
  await p.locator("details#keep-number summary").click();
  await p.locator("#faq-heading").scrollIntoViewIfNeeded();
});

await shot(1440, 900, "call-demo-mid-call-1440", async (p) => {
  await p.goto(base + "/");
  const demo = p.locator(".call-demo");
  await demo.scrollIntoViewIfNeeded();
  await demo.getByRole("button", { name: "Start again" }).click();
  for (let i = 0; i < 3; i++) await demo.getByRole("button", { name: "Next line" }).click();
});

await shot(390, 844, "contact-errors-390", async (p) => {
  await p.goto(base + "/contact");
  await p.getByRole("button", { name: "Send message" }).click();
});

await shot(1440, 900, "contact-not-configured-1440", async (p) => {
  await p.goto(base + "/contact");
  await p.locator("#field-name").fill("Test Person");
  await p.locator("#field-email").fill("test@example.co.uk");
  await p.locator("#field-message").fill("Automated screenshot run. Please ignore.");
  await p.waitForTimeout(2800);
  await p.getByRole("button", { name: "Send message" }).click();
  await p.locator("form [role=alert]").waitFor();
});

await browser.close();
console.log("State screenshots written to", out);
