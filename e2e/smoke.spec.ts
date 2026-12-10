import { expect, test } from "@playwright/test";

// Fast checks that the built site renders, has no runtime errors and that the
// key recruiter paths (CV, projects, contact, share card) work.

test("home renders without runtime errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    // Headless browsers without a GPU emit WebGL fallback noise; ignore it.
    if (m.type() === "error" && !/webgl|gpu|swiftshader/i.test(m.text())) {
      errors.push(m.text());
    }
  });

  await page.goto("/");
  await expect(page).toHaveTitle(/Saurabh Chaudhari/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Saurabh");
  await expect(page.getByRole("link", { name: /Download CV/i })).toHaveAttribute("href", "/cv.pdf");

  for (const id of ["hero", "stack", "experience", "proof", "project1", "project2", "project3", "design", "contact"]) {
    await expect(page.locator(`[data-kb-section="${id}"]`)).toHaveCount(1);
  }

  await page.waitForTimeout(1500); // let the lazy 3D chunk mount
  expect(errors).toEqual([]);
});

test("page never scrolls sideways", async ({ page }) => {
  await page.goto("/");
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth
  );
  expect(overflow).toBeLessThanOrEqual(1);
});

test("project case study opens and closes", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "View more" }).first().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText("PulseOps");
  await expect(dialog).toContainText("// problem");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("CV, share image and icon are served", async ({ request }) => {
  for (const path of ["/cv.pdf", "/opengraph-image.png", "/icon.svg"]) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(200);
  }
});

test("structured data describes the person", async ({ page }) => {
  await page.goto("/");
  const raw = await page.locator('script[type="application/ld+json"]').first().textContent();
  const data = JSON.parse(raw ?? "{}");
  expect(data["@type"]).toBe("Person");
  expect(data.name).toBe("Saurabh Chaudhari");
  expect(data.sameAs).toContain("https://github.com/Saurabh-Chaudhari-18");
});

test("freelance page renders with services, work and a quote link", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/work-with-me");
  await expect(page).toHaveTitle(/Freelance/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("business software");
  await expect(page.getByRole("heading", { name: "What I can build for you" })).toBeVisible();
  for (const name of ["ServiceHub", "OmniPost", "Véloura", "Velvet Roast", "StayNest"]) {
    await expect(page.getByRole("heading", { name, exact: true })).toHaveCount(1);
  }
  const quote = page.getByRole("link", { name: "Get a free quote" });
  await expect(quote).toHaveAttribute("href", /^mailto:saurabh@saurabhbuilds\.co\.in\?subject=/);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(1);
  await page.waitForTimeout(1500);
  expect(errors).toEqual([]);
});

test("the two pages link to each other, sitemap lists both", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.locator('a[href="/work-with-me"]')).toHaveCount(1);
  await page.goto("/work-with-me");
  await expect(page.getByRole("link", { name: /engineering portfolio and CV/ })).toHaveAttribute("href", "/");
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("/work-with-me");
  expect((await request.get("/work-with-me/opengraph-image.png")).status()).toBe(200);
});
