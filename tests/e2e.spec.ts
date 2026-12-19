import { test, expect } from "@playwright/test";

const routes = [
  "/",
  "/about",
  "/services",
  "/services/category/web-software-development",
  "/packages",
  "/industries",
  "/industries/perfume-brands",
  "/creative",
  "/products",
  "/projects",
  "/projects/avenro-studio",
  "/projects/ai-document-intelligence-platform",
  "/projects/talentflow-ai",
  "/insights",
  "/founder",
  "/contact",
];

const viewports = [
  { name: "mobile-360", width: 360, height: 800 },
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "laptop-1024", width: 1024, height: 768 },
  { name: "desktop-1440", width: 1440, height: 900 },
  { name: "desktop-1920", width: 1920, height: 1080 },
];

test.describe("AXTREVA TECHNOLOGIES — Full Site Verification", () => {
  test("homepage renders core brand copy, CTAs, and has zero console errors", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    await page.goto("/");
    await expect(page).toHaveTitle(/AXTREVA/);
    await expect(
      page.getByRole("heading", {
        name: /Everything Your Business Needs to Grow Digitally/i,
      })
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "START A PROJECT", exact: true })
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "EXPLORE OUR WORK", exact: true })
    ).toBeVisible();
    expect(consoleErrors).toEqual([]);
  });

  test("desktop navigation links to every primary route", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    const nav = page.getByRole("navigation", { name: "Primary Navigation" });
    for (const label of [
      "About",
      "Services",
      "Products",
      "Projects",
      "Insights",
      "Founder",
      "Contact",
    ]) {
      await nav.getByRole("link", { name: label, exact: true }).click();
      await expect(page.getByRole("heading", { level: 1 }).first()).toBeVisible();
    }
  });

  test("mobile navigation drawer opens, navigates, and closes", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const menuButton = page.getByRole("button", { name: /Open navigation menu/i });
    await menuButton.click();

    const mobileNav = page.getByRole("navigation", { name: "Mobile Navigation" });
    await expect(mobileNav).toBeVisible();
    await mobileNav.getByRole("link", { name: "Founder" }).click();
    await expect(page).toHaveURL(/\/founder$/);
    await expect(
      page.getByRole("heading", { level: 1, name: "Dharmik Valiya" })
    ).toBeVisible();
  });

  test("every route loads directly and survives browser reload without 404 or broken images", async ({
    page,
  }) => {
    for (const route of routes) {
      const response = await page.goto(route);
      expect(response?.status(), `Route ${route} status`).toBe(200);
      await page.reload();
      await expect(page.getByRole("heading", { level: 1 }).first()).toBeVisible();

      // Scroll to ensure any lazy-loaded images trigger and verify naturalWidth > 0
      const images = page.locator("img");
      const count = await images.count();
      for (let i = 0; i < count; i++) {
        const img = images.nth(i);
        await img.scrollIntoViewIfNeeded();
        await expect
          .poll(async () =>
            img.evaluate((el: HTMLImageElement) => el.naturalWidth)
          )
          .toBeGreaterThan(0);
      }
    }
  });

  test("contact form validates client-side and handles API submission", async ({
    page,
  }) => {
    await page.goto("/contact");

    // Submit empty form to trigger validation
    await page.getByRole("button", { name: /Submit Project Enquiry/i }).click();
    await expect(
      page.getByRole("alert").filter({ hasText: /Please review the highlighted/i })
    ).toBeVisible();
    await expect(page.locator("#fullName-error")).toBeVisible();

    // Fill valid values and submit to real /api/contact endpoint
    await page.fill("#fullName", "Aarav Mehta");
    await page.fill("#businessEmail", "aarav@example.com");
    await page.fill("#companyName", "Example Labs");
    await page.selectOption("#projectType", "SaaS Development");
    await page.fill(
      "#projectDescription",
      "We are looking to build a multi-tenant SaaS analytics workspace with automated reporting."
    );

    await page.getByRole("button", { name: /Submit Project Enquiry/i }).click();
    await expect(page.getByRole("heading", { name: "Enquiry Received" })).toBeVisible();
  });

  test("contact API returns 400 for invalid payload", async ({ request }) => {
    const res = await request.post("/api/contact", {
      data: {
        fullName: "A",
        businessEmail: "not-an-email",
        projectType: "SaaS Development",
        projectDescription: "Too short",
      },
    });
    expect(res.status()).toBe(400);
    const json = await res.json();
    expect(json.ok).toBe(false);
  });

  test("responsive viewports have no horizontal overflow and capture screenshots", async ({
    page,
  }) => {
    for (const vp of viewports) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/");
      await page.waitForLoadState("networkidle");

      const hasOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1
      );
      expect(hasOverflow, `Horizontal overflow at ${vp.name}`).toBe(false);
    }

    // Capture desktop (1440px) screenshots for major pages
    await page.setViewportSize({ width: 1440, height: 900 });
    const screenshotRoutes = [
      { path: "/", file: "home.png" },
      { path: "/about", file: "about.png" },
      { path: "/services", file: "services.png" },
      { path: "/products", file: "products.png" },
      { path: "/projects", file: "projects.png" },
      { path: "/projects/avenro-studio", file: "avenro-studio.png" },
      { path: "/founder", file: "founder.png" },
      { path: "/insights", file: "insights.png" },
      { path: "/contact", file: "contact.png" },
    ];

    for (const item of screenshotRoutes) {
      await page.goto(item.path);
      await page.waitForLoadState("networkidle");
      await page.screenshot({
        path: `test-screenshots/${item.file}`,
        fullPage: true,
      });
    }
  });

  test("text selection & image drag protection preserves forms, contact info, and insights", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    // 1. Hero heading and button have user-select: none and double-clicking does not select text
    const heroHeading = page.getByRole("heading", { level: 1 }).first();
    const heroUserSelect = await heroHeading.evaluate(
      (el) => getComputedStyle(el).userSelect
    );
    expect(heroUserSelect).toBe("none");

    await heroHeading.dblclick();
    const selectedHero = await page.evaluate(() => window.getSelection()?.toString() ?? "");
    expect(selectedHero).toBe("");

    // 2. Logo is non-draggable and founder image has draggable="false"
    const logoLink = page
      .getByRole("link", { name: "AXTREVA TECHNOLOGIES Home" })
      .first();
    await expect(logoLink).toHaveAttribute("draggable", "false");
    const founderImg = page.locator('img[alt*="Dharmik Valiya"]').first();
    await founderImg.scrollIntoViewIfNeeded();
    await expect(founderImg).toHaveAttribute("draggable", "false");

    // 3. Contact email and form inputs remain selectable/editable
    await page.goto("/contact");
    const emailLink = page.locator('a[href^="mailto:"]').first();
    const emailUserSelect = await emailLink.evaluate(
      (el) => getComputedStyle(el).userSelect
    );
    expect(emailUserSelect).toBe("text");

    const nameInput = page.locator("#fullName");
    const inputUserSelect = await nameInput.evaluate(
      (el) => getComputedStyle(el).userSelect
    );
    expect(inputUserSelect).toBe("text");
    await nameInput.fill("Test User");
    await nameInput.selectText();
    await expect(nameInput).toHaveValue("Test User");

    // 4. Insights article content remains selectable
    await page.goto("/insights/what-is-rag-in-artificial-intelligence");
    const article = page.locator('article[data-selectable="true"]');
    await expect(article).toBeVisible();
    const articleUserSelect = await article.evaluate(
      (el) => getComputedStyle(el).userSelect
    );
    expect(articleUserSelect).toBe("text");
  });
});
