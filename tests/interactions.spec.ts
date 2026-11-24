import { expect, test } from "@playwright/test";

const APP = "https://app.answervio.com";
// The rate limiter is in memory per server process, so each run uses fresh client keys.
const RUN = `test-${Date.now()}`;

test.describe("header", () => {
  test("desktop nav links and app links", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Main" }).first();
    for (const label of ["How it works", "Features", "Solutions", "Pricing", "Resources"]) {
      await expect(nav.getByRole("link", { name: label })).toBeVisible();
    }
    const header = page.locator("header");
    await expect(header.getByRole("link", { name: "Log in" })).toHaveAttribute("href", APP);
    await expect(header.getByRole("link", { name: "Get started" })).toHaveAttribute("href", APP);
    await nav.getByRole("link", { name: "Pricing" }).click();
    await expect(page).toHaveURL(/\/pricing$/);
    await expect(nav.getByRole("link", { name: "Pricing" })).toHaveAttribute("aria-current", "page");
  });

  test("mobile menu opens, traps focus, closes with Escape and returns focus", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Menu" });
    await toggle.click();
    const dialog = page.getByRole("dialog", { name: "Menu" });
    await expect(dialog).toBeVisible();
    for (let i = 0; i < 12; i++) {
      await page.keyboard.press("Tab");
      const inside = await page.evaluate(() => !!document.activeElement?.closest("dialog"));
      expect(inside).toBe(true);
    }
    expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe("hidden");
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(toggle).toBeFocused();
    expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe("");
  });

  test("mobile menu link navigates and closes", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    await page.goto("/");
    await page.getByRole("button", { name: "Menu" }).click();
    await page.getByRole("dialog", { name: "Menu" }).getByRole("link", { name: "Solutions" }).click();
    await expect(page).toHaveURL(/\/solutions$/);
    await expect(page.getByRole("dialog", { name: "Menu" })).toBeHidden();
  });

  test("skip link moves focus to main content", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to content" });
    await expect(skip).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#main$/);
    await expect(page.locator("main#main")).toBeFocused();
  });
});

test.describe("FAQ", () => {
  test("homepage accordions open and close by keyboard", async ({ page }) => {
    await page.goto("/");
    const item = page.locator("details#keep-number");
    await expect(item).not.toHaveAttribute("open", "");
    await item.locator("summary").focus();
    await page.keyboard.press("Enter");
    await expect(item).toHaveAttribute("open", "");
    await expect(item.locator(".faq-answer")).toBeVisible();
    await page.keyboard.press("Space");
    await expect(item).not.toHaveAttribute("open", "");
  });

  test("FAQ search filters questions", async ({ page }) => {
    await page.goto("/faq");
    await page.getByLabel("Search the questions").fill("calendar");
    await expect(page.getByText(/questions? found/)).toBeVisible();
    const visible = await page.locator("details.faq-item").count();
    expect(visible).toBeGreaterThan(0);
    expect(visible).toBeLessThan(20);
    await page.getByLabel("Search the questions").fill("zzzzqqq");
    await expect(page.getByText(/No questions match/)).toBeVisible();
  });
});

test.describe("call demo", () => {
  test("full transcript and booked sheet render before interaction", async ({ page }) => {
    await page.goto("/");
    const demo = page.locator(".call-demo");
    await expect(demo.getByText("It's Sarah Williams, TR1 2AB.")).toBeVisible();
    await expect(demo.locator('.sheet-status[data-stamped="true"]')).toHaveText(/Booked/);
    await expect(demo.locator("[aria-live]")).toHaveText("");
  });

  test("pause stops playback and announces lines only after interaction", async ({ page }) => {
    await page.goto("/");
    const demo = page.locator(".call-demo");
    await demo.getByRole("button", { name: "Start again" }).click();
    await demo.getByRole("button", { name: "Next line" }).click();
    await expect(demo.locator("[aria-live]")).not.toHaveText("");
    await demo.getByRole("button", { name: "Resume" }).click();
    await demo.getByRole("button", { name: "Pause" }).click();
    const filled = await demo.locator('.sheet-row[data-filled="true"]').count();
    await page.waitForTimeout(3000);
    await expect(demo.locator('.sheet-row[data-filled="true"]')).toHaveCount(filled);
    await expect(demo.getByRole("button", { name: "Resume" })).toBeVisible();
  });

  test("start again, step and play fill the sheet", async ({ page }) => {
    await page.goto("/");
    const demo = page.locator(".call-demo");
    await demo.getByRole("button", { name: "Start again" }).click();
    await expect(demo.locator('.sheet-row[data-filled="true"]')).toHaveCount(0);
    await expect(demo.locator('.sheet-status[data-stamped="false"]')).toHaveCount(1);
    await demo.getByRole("button", { name: "Next line" }).click();
    await expect(demo.locator('.sheet-row[data-filled="true"]')).toHaveCount(1);
    await demo.getByRole("button", { name: /Resume|Play the call/ }).click();
    await expect(demo.locator('.sheet-status[data-stamped="true"]')).toBeVisible({ timeout: 15_000 });
    await expect(demo.locator('.sheet-row[data-filled="true"]')).toHaveCount(4);
  });
});

test.describe("contact form", () => {
  test("empty submit shows an error summary and inline errors", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: "Send message" }).click();
    const summary = page.locator("form [role=alert]");
    await expect(summary).toBeFocused();
    await expect(summary).toContainText("Please check");
    await expect(page.locator("#field-name")).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("#field-email")).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("#field-message")).toHaveAttribute("aria-invalid", "true");
  });

  test("invalid email is rejected", async ({ page }) => {
    await page.goto("/contact");
    await page.locator("#field-name").fill("Test Person");
    await page.locator("#field-email").fill("not-an-email");
    await page.locator("#field-message").fill("Testing the contact form validation.");
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.locator("#email-error")).toBeVisible();
    await expect(page.locator("#field-name")).not.toHaveAttribute("aria-invalid", "true");
  });

  test("valid submit reports the real server outcome, never a fake success", async ({ page }) => {
    await page.setExtraHTTPHeaders({ "x-forwarded-for": `${RUN}-ui` });
    await page.goto("/contact");
    await page.locator("#field-name").fill("Test Person");
    await page.locator("#field-email").fill("test@example.co.uk");
    await page.locator("#field-message").fill("Automated test message. Please ignore.");
    await page.waitForTimeout(2800);
    const responsePromise = page.waitForResponse("**/api/contact");
    await page.getByRole("button", { name: "Send message" }).click();
    const response = await responsePromise;
    const body = await response.json();
    if (response.status() === 503) {
      expect(body.code).toBe("not_configured");
      await expect(page.locator("form [role=alert]")).toContainText("wasn");
      await expect(page.locator("form [role=alert]").getByRole("link", { name: /admin@answervio\.com/ })).toBeVisible();
    } else {
      expect(response.status()).toBe(200);
      await expect(page.getByRole("heading", { name: /on its way/ })).toBeVisible();
    }
  });
});

test.describe("contact API", () => {
  test("rejects non-JSON and too-fast submissions", async ({ request }) => {
    const notJson = await request.post("/api/contact", { data: "x", headers: { "content-type": "text/plain" } });
    expect(notJson.status()).toBe(415);
    const fast = await request.post("/api/contact", {
      data: { name: "A", email: "a@example.com", topic: "Pricing", message: "Hello there, testing", startedAt: Date.now() },
      headers: { "x-forwarded-for": `${RUN}-10` },
    });
    expect(fast.status()).toBe(400);
    expect((await fast.json()).ok).toBe(false);
  });

  test("honeypot submissions are not reported as sent", async ({ request }) => {
    const res = await request.post("/api/contact", {
      data: { name: "Bot", email: "b@example.com", topic: "Pricing", message: "Buy things now please", website: "spam", startedAt: Date.now() - 10_000 },
      headers: { "x-forwarded-for": `${RUN}-11` },
    });
    expect(res.status()).toBe(400);
    expect((await res.json()).ok).toBe(false);
  });

  test("server-side validation returns field errors", async ({ request }) => {
    const res = await request.post("/api/contact", {
      data: { name: "", email: "bad", topic: "Nope", message: "", startedAt: Date.now() - 10_000 },
      headers: { "x-forwarded-for": `${RUN}-12` },
    });
    expect(res.status()).toBe(422);
    const body = await res.json();
    expect(Object.keys(body.errors)).toEqual(expect.arrayContaining(["name", "email", "topic", "message"]));
  });

  test("rate limit kicks in after five requests", async ({ request }) => {
    const statuses: number[] = [];
    for (let i = 0; i < 7; i++) {
      const res = await request.post("/api/contact", {
        data: { name: "", email: "", topic: "", message: "", startedAt: Date.now() - 10_000 },
        headers: { "x-forwarded-for": `${RUN}-99` },
      });
      statuses.push(res.status());
    }
    expect(statuses.slice(0, 5).every((s) => s === 422)).toBe(true);
    expect(statuses.slice(5)).toEqual([429, 429]);
  });
});

test.describe("conversion journey", () => {
  test("home to trade page to get started", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await page.getByRole("link", { name: /^Heating engineers/ }).first().click();
    await expect(page).toHaveURL(/\/solutions\/heating-engineers$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("first cold morning");
    const cta = page.locator("main").getByRole("link", { name: "Get started" }).first();
    await expect(cta).toHaveAttribute("href", APP);
  });

  test("home to pricing enquiry with the topic preselected", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await page.getByRole("navigation", { name: "Main" }).first().getByRole("link", { name: "Pricing" }).click();
    await expect(page).toHaveURL(/\/pricing$/);
    await expect(page.locator("#field-topic")).toHaveValue("Pricing");
  });

  test("trade page to contact", async ({ page }) => {
    await page.goto("/solutions/plumbers");
    await page.locator("main").getByRole("link", { name: "Ask us a question" }).click();
    await expect(page).toHaveURL(/\/contact$/);
    await expect(page.locator("#field-name")).toBeVisible();
  });

  test("feature anchors resolve", async ({ page }) => {
    await page.goto("/features");
    for (const id of ["call-answering", "booking", "caller-details", "transfers", "business-knowledge", "summaries"]) {
      await expect(page.locator(`#${id}`)).toHaveCount(1);
    }
    await page.getByRole("navigation", { name: "Features on this page" }).getByRole("link", { name: "Transfers and messages" }).click();
    await expect(page).toHaveURL(/#transfers$/);
  });
});
