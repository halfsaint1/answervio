// Reports horizontal overflow (px) for every route at every test width. Usage: node scripts/overflow-matrix.mjs [baseUrl]
import { chromium } from "@playwright/test";

const base = process.argv[2] ?? "http://localhost:3200";
const widths = [320, 375, 390, 430, 768, 1024, 1440, 1920];
const routes = [
  "/", "/how-it-works", "/features", "/solutions", "/solutions/plumbers", "/solutions/electricians",
  "/solutions/heating-engineers", "/solutions/roofers", "/solutions/builders", "/solutions/property-maintenance",
  "/pricing", "/faq", "/contact", "/resources", "/privacy", "/terms", "/cookies",
];

const browser = await chromium.launch();
let worst = 0;
const rows = [];
for (const route of routes) {
  const row = { route };
  for (const width of widths) {
    const page = await browser.newPage({ viewport: { width, height: 800 } });
    await page.goto(base + route, { waitUntil: "load" });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    row[width] = overflow;
    worst = Math.max(worst, overflow);
    await page.close();
  }
  rows.push(row);
}
await browser.close();
console.table(rows);
console.log(`Worst overflow: ${worst}px`);
process.exit(worst > 0 ? 1 : 0);
