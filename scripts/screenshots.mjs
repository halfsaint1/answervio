// Usage: node scripts/screenshots.mjs [baseUrl] [outDir] [routes,comma,separated] [widths,comma,separated]
import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const base = process.argv[2] ?? "http://localhost:3100";
const outDir = process.argv[3] ?? "docs/screenshots";
const routes = (process.argv[4] ?? "/").split(",");
const widths = (process.argv[5] ?? "320,375,390,430,768,1024,1440,1920").split(",").map(Number);
const fullPage = process.env.FULL !== "0";

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
const results = [];

for (const width of widths) {
  const context = await browser.newContext({ viewport: { width, height: width < 768 ? 800 : 900 }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  for (const route of routes) {
    await page.goto(base + route, { waitUntil: "networkidle" });
    await page.evaluate(async () => {
      // Load lazy images before a full-page capture.
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo({ top: y, behavior: "instant" });
        await new Promise((r) => setTimeout(r, 40));
      }
      await Promise.race([
        Promise.all(
          [...document.images].map((img) =>
            img.complete
              ? null
              : new Promise((r) => {
                  img.addEventListener("load", r, { once: true });
                  img.addEventListener("error", r, { once: true });
                }),
          ),
        ),
        new Promise((r) => setTimeout(r, 4000)),
      ]);
      // The site sets scroll-behavior: smooth, so a plain scrollTo would still be animating at capture time.
      window.scrollTo({ top: 0, behavior: "instant" });
    });
    await page.waitForTimeout(300);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    const name = `${route === "/" ? "home" : route.replace(/^\//, "").replace(/\//g, "_")}-${width}.png`;
    const file = path.join(outDir, name);
    if (process.env.SEG) {
      const segH = Number(process.env.SEG);
      const total = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0, n = 0; y < total; y += segH, n++) {
        await page.screenshot({
          path: file.replace(/\.png$/, `-s${n}.png`),
          fullPage: true,
          clip: { x: 0, y, width, height: Math.min(segH, total - y) },
        });
      }
    } else {
      await page.screenshot({ path: file, fullPage });
    }
    results.push({ route, width, overflow, file });
  }
  await context.close();
}

await browser.close();
console.table(results);
