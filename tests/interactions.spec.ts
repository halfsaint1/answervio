import { expect, test } from "@playwright/test";

const APP = "https://app.answervio.com";
// The rate limiter is in memory per server process, so each run uses fresh client keys.
const RUN = `test-${Date.now()}`;

test.describe("header", () => {
  test("the offer and signup fit on the first screen, with the form first on mobile", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const headline = page.getByRole("heading", { level: 1 });
    await expect(headline).toHaveText("AI call answering for UK trades Try it free for 7 days");
    for (const [width, height] of [[1440, 900], [774, 632], [390, 844], [320, 568]]) {
      await page.setViewportSize({ width, height });
      const field = await page.getByRole("combobox").boundingBox();
      const button = await page.getByRole("button", { name: "Start my free trial" }).boundingBox();
      const plan = await page.getByRole("heading", { name: "AI receptionist", exact: true }).boundingBox();
      expect(button!.y).toBeGreaterThan(field!.y + field!.height);
      if (width < 720) expect(plan!.y).toBeGreaterThan(button!.y + button!.height);
      else expect(plan!.x).toBeGreaterThan(button!.x + button!.width);
      await expect(page.getByRole("combobox", { name: "Your business name" })).toBeInViewport({ ratio: 1 });
      await expect(page.getByRole("button", { name: "Start my free trial" })).toBeInViewport({ ratio: 1 });
    }
  });

  test("the homepage header shows the logo, Log in, and Start free trial linking to the app", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    const header = page.locator("header");
    await expect(header.getByRole("link", { name: "Answervio home" })).toBeVisible();
    await expect(header.getByRole("link", { name: "Log in" })).toHaveAttribute("href", APP);
    await expect(header.getByRole("link", { name: "Start free trial" })).toHaveAttribute("href", APP + "/en/signup");
    await expect(header.locator("nav")).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Start my free trial" })).toBeInViewport();
    await expect(page.getByRole("combobox", { name: "Your business name" })).toBeVisible();
  });

  test("interior pages keep the same clean header with Log in and Start free trial", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    for (const path of ["/features", "/pricing", "/resources"]) {
      await page.goto(path);
      const header = page.locator("header");
      await expect(header.getByRole("link", { name: "Answervio home" })).toBeVisible();
      await expect(header.getByRole("link", { name: "Log in" })).toHaveAttribute("href", APP);
      await expect(header.getByRole("link", { name: "Start free trial" })).toHaveAttribute("href", APP + "/en/signup");
      await expect(header.locator("nav")).toHaveCount(0);
    }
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
  test("home and FAQ explain both trial limits and the opt-in monthly plan", async ({ page }) => {
    for (const path of ["/", "/faq"]) {
      await page.goto(path);
      await page.locator("#free-trial summary").click();
      await expect(page.locator("#free-trial .faq-answer")).toContainText(/switch on.*7 days or 30 minutes.*whichever comes first.*No card.*won’t be charged automatically/);
      const cost = page.locator(path === "/" ? "#after-trial" : "#cost");
      await cost.locator("summary").click();
      await expect(cost.locator(".faq-answer")).toContainText(/Starter costs £22 a month for 100 minutes, then 25p/);
      await expect(page.locator("main")).not.toContainText(/US dollars|free minutes a month|14-day phone/);
    }
  });

  test("trial details remain visible at the handoff to account creation", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("combobox").fill("example.co.uk");
    await page.getByRole("button", { name: "Start my free trial" }).click();
    await expect(page.getByText(/7 days or 30 call minutes.*No automatic charge/)).toBeVisible();
    await expect(page.getByRole("link", { name: "Create my account" })).toHaveAttribute("href", APP + "/en/signup?website=https%3A%2F%2Fexample.co.uk%2F");
  });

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

test.describe("claim form", () => {
  for (const width of [390, 1440]) {
    test(`the final action keeps the chosen business at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.goto("/");
      await expect(page.locator("header button, header nav")).toHaveCount(0);
      const field = page.getByRole("combobox", { name: "Your business name" });
      const finish = page.getByRole("link", { name: "Start my free trial" }).last();
      await finish.click();
      await expect(field).toBeFocused();
      await expect(field).toBeInViewport();
      await field.fill("Oak & Ash Joinery");
      await page.getByRole("button", { name: "Start my free trial" }).click();
      await finish.click();
      const signup = page.getByRole("link", { name: "Create my account" });
      await expect(signup).toBeFocused();
      await expect(signup).toBeInViewport();
      await expect(signup).toHaveAttribute("href", APP + "/en/signup?business=Oak+%26+Ash+Joinery");
    });
  }

  test("selecting a business keeps the address and place ID through signup", async ({ page }) => {
    await page.route("**/api/places?*", (route) => route.fulfill({
      json: { provider: "photon", suggestions: [
        { id: "123", name: "North & West Plumbing", address: "York, England", kind: "place" },
        { id: "456", name: "North & West Plumbing", address: "York, England", kind: "place" },
        { id: "789", name: "North & West Plumbing", address: "Leeds, England", kind: "place" },
      ] },
    }));
    await page.goto("/");
    const box = page.getByRole("combobox", { name: "Your business name" });
    await box.fill("plumb");
    const list = page.getByRole("listbox", { name: "Your business name" });
    await expect(list.getByRole("option", { name: /North & West Plumbing/ })).toHaveCount(2);
    await expect(list.getByRole("option", { name: /York/ })).toBeVisible();
    await box.press("ArrowDown");
    await box.press("Enter");
    await expect(page.getByRole("status")).toContainText("York, England");
    const signup = page.getByRole("link", { name: "Create my account" });
    await expect(signup).toBeFocused();
    await expect(signup).toHaveAttribute("href", APP + "/en/signup?business=North+%26+West+Plumbing&address=York%2C+England&placeId=123");
    await page.getByRole("button", { name: "Change" }).click();
    await box.fill("A & B");
    await box.press("Enter");
    await expect(signup).toHaveAttribute("href", APP + "/en/signup?business=A+%26+B");
  });

  test("manual entry stays available if the directory fails", async ({ page }) => {
    await page.route("**/api/places?*", (route) => route.fulfill({ status: 503 }));
    await page.goto("/");
    const box = page.getByRole("combobox");
    await box.fill("Taylor's Roofing");
    await expect(page.getByText(/Search is unavailable/)).toBeVisible();
    await page.getByRole("option", { name: /Use/ }).click();
    await expect(page.getByRole("link", { name: "Create my account" })).toHaveAttribute("href", APP + "/en/signup?business=Taylor%27s+Roofing");
  });

  test("Escape dismisses suggestions and a website can be used instead", async ({ page }) => {
    await page.route("**/api/places?*", (route) => route.fulfill({ json: { provider: "photon", suggestions: [] } }));
    await page.goto("/");
    const box = page.getByRole("combobox");
    await box.fill("Example");
    await expect(page.getByText(/No matches yet/)).toBeVisible();
    await box.press("Escape");
    await expect(page.getByRole("listbox")).toHaveCount(0);
    await box.fill("example.co.uk");
    await page.getByRole("button", { name: "Start my free trial" }).click();
    await expect(page.getByRole("link", { name: "Create my account" })).toHaveAttribute("href", APP + "/en/signup?website=https%3A%2F%2Fexample.co.uk%2F");
  });

  test("homepage stays free of the retired sections and developer instructions", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("main")).not.toContainText("NEXT_PUBLIC_");
    await expect(page.locator("body")).not.toContainText(/Arrange a call|Try the voice|Hear the receptionist/i);
    await expect(page.locator('#try-the-voice, a[href*="#try-the-voice"], #lobbystack-embed')).toHaveCount(0);
    await expect(page.locator("main img:not(#reviews img)")).toHaveCount(0);
    await expect(page.locator("main h2")).toHaveText([
      "AI receptionist",
      "How it works",
      "Answers calls the way your best receptionist would",
      "One missed £180 job costs eight months of Answervio.",
      "You’re in control",
      "What our customers say",
      "Frequently asked questions about AI Receptionist UK",
    ]);
    await expect(page.getByRole("region", { name: "How it works" }).getByRole("listitem")).toHaveCount(4);
    await expect(page.locator("#example-call, #features-heading, #trades-heading, #problem-heading, #before-after-heading")).toHaveCount(0);
    await expect(page.getByRole("link", { name: "Start my free trial" }).last()).toHaveAttribute("href", "#business-search");
  });

  test("reviews label samples, link to sources or invite feedback", async ({ page }) => {
    await page.goto("/");
    const section = page.locator("#reviews");
    const cards = section.locator("figure");
    const photos = section.locator("img");
    if (!(await cards.count()) || await section.locator("blockquote:not([cite])").count()) {
      await expect(photos).toHaveCount(3);
    }
    for (const photo of await photos.all()) {
      await photo.scrollIntoViewIfNeeded();
      await expect.poll(() => photo.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    }
    if (!(await cards.count())) {
      await expect(section.getByRole("link", { name: "Write a review" })).toHaveAttribute(
        "href", "mailto:admin@answervio.com?subject=My%20Answervio%20review",
      );
      return;
    }
    await expect(section.getByRole("heading", { level: 2 })).toHaveText("What our customers say");
    for (const card of await cards.all()) {
      await expect(card.locator("h3")).toBeVisible();
      await expect(card.locator("time")).toBeVisible();
      const source = await card.locator("blockquote").getAttribute("cite");
      if (source) {
        expect(source).toMatch(/^https:\/\//);
        await expect(card.getByRole("link")).toHaveAttribute("href", source);
      } else {
        await expect(card.locator("figcaption")).not.toContainText("Sample review");
      }
    }
    if (await cards.count() >= 3) {
      for (const width of [1280, 390]) {
        await page.setViewportSize({ width, height: 800 });
        const rows = await cards.evaluateAll((els) => els.slice(0, 3).map((el) => el.getBoundingClientRect().top));
        expect(new Set(rows).size).toBe(width === 1280 ? 1 : 3);
      }
    }
  });
});

test.describe("footer", () => {
  test("navigation and legal pages resolve, and login is available", async ({ page, request }) => {
    await page.goto("/");
    const footer = page.getByRole("contentinfo");
    await expect(footer.getByRole("link", { name: "Log in" })).toHaveAttribute("href", APP);
    const links = await footer.locator('a[href^="/"]').evaluateAll((els) => els.map((el) => el.getAttribute("href")));
    expect(links).toEqual(expect.arrayContaining(["/terms", "/privacy", "/cookies", "/contact", "/pricing"]));
    for (const href of links) {
      if (href && !href.includes("#")) expect((await request.get(href)).status(), href).toBe(200);
    }
  });

  test("compact mobile footer links to pricing and keeps the Answervio copyright", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const footer = page.getByRole("contentinfo");
    await expect(footer).toContainText("© " + new Date().getFullYear() + " Answervio.");
    await expect(footer).not.toContainText("LobbyStack");
    await footer.getByRole("link", { name: "Pricing" }).click();
    await expect(page).toHaveURL(/\/pricing$/);
    await expect(page.locator("header").getByRole("link", { name: "Start free trial" })).toBeVisible();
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
  test("home to features page to get started", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await page.getByRole("contentinfo").getByRole("link", { name: "Features" }).click();
    await expect(page).toHaveURL(/\/features$/);
    const cta = page.locator("main").getByRole("link", { name: "Start free trial" }).first();
    await expect(cta).toHaveAttribute("href", APP + "/en/signup");
  });

  test("the hero links to monthly GBP plans, the enquiry form and signup", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByText("Up to 30 free minutes")).toBeVisible();
    await expect(page.getByText("No card needed")).toBeVisible();
    await expect(page.getByText("From £22 a month")).toBeVisible();
    await page.getByRole("main").getByRole("link", { name: "Compare plans" }).click();
    await expect(page).toHaveURL(/\/pricing$/);
    await expect(page.getByText(/7 days or 30 minutes of calls/)).toBeVisible();
    const plans = page.locator("main dl");
    await expect(plans.locator("dt")).toHaveText(["Starter", "Growth", "Pro"]);
    await expect(plans).toContainText(/Starter.*£22.*100 minutes.*25p.*Growth.*£39.*250 minutes.*20p.*Pro.*£79.*600 minutes.*15p/);
    await page.getByRole("link", { name: /get a custom quote/ }).click();
    await expect(page).toHaveURL(/\/pricing#pricing-enquiry$/);
    await expect(page.locator("#field-topic")).toHaveValue("Pricing");
    await expect(page.locator("#field-name")).toBeInViewport();
    await page.getByRole("link", { name: "Start my free trial" }).click();
    await expect(page).toHaveURL(/\/#business-search$/);
    await expect(page.getByRole("combobox", { name: "Your business name" })).toBeInViewport();
  });

  test("monthly estimate compares included and extra minutes across all plans", async ({ page }) => {
    await page.goto("/pricing");
    await page.getByText("Estimate my monthly cost").click();
    const slider = page.getByRole("slider", { name: /Monthly call minutes/ });
    const estimate = page.locator("main output");
    await expect(estimate).toContainText("Starter at £22.00");
    await slider.press("ArrowRight");
    await expect(estimate).toContainText("Starter at £24.50 a month including 10 extra minutes");
    await slider.press("PageUp");
    await expect(estimate).toContainText("Growth at £39.00");
    await slider.press("End");
    await expect(estimate).toContainText("Pro at £169.00 a month including 600 extra minutes");
  });

  test("home to pricing enquiry with the topic preselected", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await page.getByRole("contentinfo").getByRole("link", { name: "Pricing" }).click();
    await expect(page).toHaveURL(/\/pricing$/);
    await expect(page.locator("#field-topic")).toHaveValue("Pricing");
  });

  test("how it works page to contact", async ({ page }) => {
    await page.goto("/how-it-works");
    await page.locator("main").getByRole("link", { name: /Email us|Contact/i }).first().click();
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
