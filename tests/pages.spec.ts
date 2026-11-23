import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { routes } from "./routes";

for (const route of routes) {
  test.describe(`page ${route}`, () => {
    test("renders with one h1, metadata and no serious axe violations", async ({ page }) => {
      const res = await page.goto(route);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      expect((await page.title()).length).toBeGreaterThan(10);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{50,}/);
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);

      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
    });

    test("has no horizontal overflow at 320px", async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 720 });
      await page.goto(route);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  });
}

test("every page has a unique title", async ({ page }) => {
  const titles = new Map<string, string>();
  for (const route of routes) {
    await page.goto(route);
    const title = await page.title();
    expect(titles.has(title), `${route} shares a title with ${titles.get(title)}`).toBe(false);
    titles.set(title, route);
  }
});

test("unknown pages return 404 with navigation", async ({ page }) => {
  const res = await page.goto("/not-a-real-page");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("didn");
  await expect(page.locator("header").getByRole("link", { name: "Answervio home" })).toBeVisible();
  await expect(page.locator("main").getByRole("link", { name: "Contact" })).toBeVisible();
});

test("sitemap and robots are served", async ({ request }) => {
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  const xml = await sitemap.text();
  for (const route of routes.filter((r) => r !== "/")) expect(xml).toContain(route);
  const robots = await request.get("/robots.txt");
  const robotsText = await robots.text();
  expect(robotsText).toContain("Sitemap:");
  expect(robotsText).toContain("Disallow: /api/");
});

test("JSON-LD has no rating or price data", async ({ page }) => {
  await page.goto("/");
  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
  expect(blocks.length).toBeGreaterThanOrEqual(2);
  const joined = blocks.join(" ");
  expect(joined).toContain('"Organization"');
  expect(joined).toContain('"SoftwareApplication"');
  expect(joined).not.toMatch(/aggregateRating|"offers"|"price"/);
});
