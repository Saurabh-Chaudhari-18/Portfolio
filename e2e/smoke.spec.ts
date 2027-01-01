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

  for (const id of ["hero", "stack", "experience", "proof", "project1", "project2", "project3", "project4", "design", "contact"]) {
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

test("design project pop-up opens and closes", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "View more" }).first().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText("Véloura");
  await expect(dialog.getByRole("img", { name: "Véloura storefront home page" })).toHaveCount(1);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("home links each featured project to its case-study page", async ({ page }) => {
  await page.goto("/");
  for (const slug of ["medicore", "pulseops", "omnipost", "servicehub"]) {
    await expect(page.locator(`a[href="/projects/${slug}"]`)).toHaveCount(1);
  }
  // The stack is readable as text, not only on the 3D keys.
  await expect(page.locator('[data-kb-section="stack"]')).toContainText("Spring Boot");
});

for (const cs of [
  { slug: "medicore", h1: "MediCore", text: "not in live use yet" },
  { slug: "pulseops", h1: "PulseOps", text: "row-level security on 33 tables" },
  { slug: "omnipost", h1: "OmniPost", text: "nothing double-posts" },
  { slug: "servicehub", h1: "ServiceHub", text: "in daily use at three businesses" },
]) {
  test(`case study /projects/${cs.slug} has its own page`, async ({ page, request }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(`/projects/${cs.slug}`);
    await expect(page).toHaveTitle(/Case study · Saurabh Chaudhari/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(cs.h1);
    await expect(page.locator("main")).toContainText(cs.text);
    for (const label of ["What I built", "Hardest decision", "Result"]) {
      await expect(page.getByRole("heading", { name: label, exact: true })).toHaveCount(1);
    }
    await expect(page.getByRole("link", { name: "Download CV" }).first()).toHaveAttribute("href", "/cv.pdf");
    for (const other of ["medicore", "pulseops", "omnipost", "servicehub"].filter((o) => o !== cs.slug)) {
      await expect(page.locator(`main a[href="/projects/${other}"]`)).toHaveCount(1);
    }

    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    const types = blocks.map((b) => JSON.parse(b)["@type"]);
    expect(types).toEqual(expect.arrayContaining(["TechArticle", "BreadcrumbList"]));
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://saurabhbuilds.co.in/projects/${cs.slug}`);

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
    expect((await request.get(`/og/case-${cs.slug}.png`)).status()).toBe(200);
    expect(errors).toEqual([]);
  });
}

test("MediCore screens load and never name the hospital", async ({ page, request }) => {
  for (const path of ["/", "/projects/medicore", "/work-with-me"]) {
    expect(await (await request.get(path)).text()).not.toMatch(/patil hospital|chopda/i);
  }
  await page.goto("/projects/medicore");
  await expect(page.locator("main")).toContainText("made-up demo data");
  for (const f of ["dashboard", "bed-board", "appointments", "claims"]) {
    expect((await request.get(`/projects/medicore/${f}.webp`)).status()).toBe(200);
  }
});

test("site matches the CV: skills, project order, education", async ({ page, request }) => {
  for (const path of ["/", "/projects/medicore", "/work-with-me"]) {
    expect(await (await request.get(path)).text()).not.toMatch(/kafka/i);
  }
  await page.goto("/");
  await expect(page.locator('[data-kb-section="stack"]')).toContainText("MySQL");
  for (const [i, name] of ["MediCore", "PulseOps", "ServiceHub", "OmniPost"].entries()) {
    await expect(page.locator(`[data-kb-section="project${i + 1}"] h2`)).toContainText(name);
  }
  const experience = page.locator('[data-kb-section="experience"]');
  await expect(experience).toContainText("PG-Diploma in Advanced Computing (PG-DAC)");
  await expect(experience.getByRole("link", { name: /^View certificate/ })).toHaveCount(3);
  await page.goto("/projects/medicore");
  await expect(page.locator("main")).toContainText("I built most of the backend modules");
});

test("unknown case study is a 404, and the sitemap lists the real ones", async ({ request }) => {
  expect((await request.get("/projects/nope")).status()).toBe(404);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const slug of ["medicore", "pulseops", "omnipost", "servicehub"]) expect(sitemap).toContain(`/projects/${slug}`);
});

test("ServiceHub diagrams use the product's name", async ({ request }) => {
  for (const f of ["request-path", "safeguards"]) {
    const svg = await (await request.get(`/projects/service-center/${f}.svg`)).text();
    expect(svg).toContain("ServiceHub");
    expect(svg).not.toContain("Service Center SaaS");
  }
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

test("freelance page describes the business as Saurabh Builds", async ({ page }) => {
  await page.goto("/work-with-me");
  await expect(page).toHaveTitle(/Saurabh Builds/);
  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
  const data = blocks.map((b) => JSON.parse(b)).find((d) => d["@type"] === "ProfessionalService") ?? {};
  expect(data.name).toBe("Saurabh Builds");
  expect(data.telephone).toBe("+91-79726-37505");
  expect(data.founder.name).toBe("Saurabh Chaudhari");
});

test("freelance page has WhatsApp, about, worldwide and FAQ sections", async ({ page }) => {
  await page.goto("/work-with-me");
  await expect(page.getByRole("link", { name: "Chat with Saurabh on WhatsApp" })).toHaveAttribute("href", /^https:\/\/wa\.me\/917972637505/);
  await expect(page.getByRole("link", { name: "WhatsApp me" })).toHaveAttribute("href", /^https:\/\/wa\.me\/917972637505/);
  await expect(page.getByRole("heading", { name: "Hi, I’m Saurabh." })).toHaveCount(1);
  await expect(page.locator("details.faq", { hasText: "clients outside India" })).toContainText("UTC+5:30");
  const faq = page.locator("details.faq").first();
  await faq.locator("summary").scrollIntoViewIfNeeded();
  await faq.locator("summary").click();
  await expect(faq.locator("p")).toBeVisible();
  await expect(page.getByRole("img", { name: "Saurabh Chaudhari" })).toHaveCount(1);
  await expect(page.locator('img[src^="/projects/servicehub/"]')).toHaveCount(4);
  // Placeholder slots stay hidden until real content is added.
  await expect(page.locator("#testimonials")).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Book a 20-min call" })).toHaveCount(0);
});

test("freelance page renders with services, work and a quote link", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/work-with-me");
  await expect(page).toHaveTitle(/Freelance/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("business software");
  await expect(page.getByRole("heading", { name: "What I can build for you" })).toBeVisible();
  for (const name of ["ServiceHub", "OmniPost", "Kettle & Crumb", "Véloura", "StayNest"]) {
    await expect(page.getByRole("heading", { name, exact: true })).toHaveCount(1);
  }
  await expect(page.getByRole("link", { name: "Get a free quote" }).first()).toHaveAttribute("href", "#contact");
  await expect(page.locator('main a[href="/projects/servicehub"]')).toHaveCount(1);
  await expect(page.locator('main a[href="/projects/omnipost"]')).toHaveCount(1);
  await expect(page.getByRole("button", { name: "Send enquiry" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Email me your project" })).toHaveAttribute(
    "href",
    /^mailto:saurabh@saurabhbuilds\.co\.in\?subject=/
  );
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

test.describe("enquiry form", () => {
  async function fillForm(page: import("@playwright/test").Page) {
    await page.goto("/work-with-me#contact");
    await page.getByLabel("Your name *").fill("Test Client");
    await page.getByLabel("Email *").fill("client@example.com");
    await page.getByLabel("Project type *").selectOption("Business website");
    await page.getByLabel("What do you want to build? *").fill("A five-page website for my bakery with an order form.");
  }

  test("successful submit shows a thank-you message", async ({ page }) => {
    let sent: Record<string, unknown> | null = null;
    await page.route("**/api/enquiry", async (route) => {
      sent = route.request().postDataJSON();
      await route.fulfill({ json: { ok: true } });
    });
    await fillForm(page);
    await page.getByRole("button", { name: "Send enquiry" }).click();
    await expect(page.getByRole("status").filter({ hasText: "your enquiry is on its way" })).toBeVisible();
    expect(sent).toMatchObject({ name: "Test Client", email: "client@example.com", projectType: "Business website", website: "" });
  });

  test("unconfigured server falls back to the email link", async ({ page }) => {
    await fillForm(page);
    await page.waitForTimeout(3200); // past the anti-bot minimum fill time
    await page.getByRole("button", { name: "Send enquiry" }).click();
    const alert = page.getByRole("alert").filter({ hasText: "isn't connected yet" });
    await expect(alert).toContainText("isn't connected yet");
    await expect(alert.getByRole("link", { name: /Email me directly/ })).toHaveAttribute("href", /^mailto:/);
  });
});

test("enquiry API validates input and filters bots", async ({ request }, info) => {
  test.skip(info.project.name !== "desktop", "API checks run once");
  const base = {
    name: "A", email: "a@example.com", phone: "", projectType: "SaaS / MVP",
    budget: "", message: "We need an MVP for our startup.", website: "",
  };
  const old = Date.now() - 10_000;

  // Honeypot filled or submitted too fast: silently accepted, nothing sent.
  expect(await (await request.post("/api/enquiry", { data: { ...base, website: "spam", startedAt: old } })).json()).toEqual({ ok: true });
  expect(await (await request.post("/api/enquiry", { data: { ...base, startedAt: Date.now() } })).json()).toEqual({ ok: true });

  // Invalid email is rejected.
  const bad = await request.post("/api/enquiry", { data: { ...base, email: "nope", startedAt: old } });
  expect(bad.status()).toBe(400);

  // Valid, but no Resend key in this environment.
  const unconfigured = await request.post("/api/enquiry", { data: { ...base, startedAt: old } });
  expect(unconfigured.status()).toBe(503);
  expect((await unconfigured.json()).code).toBe("not_configured");
});

for (const p of [
  { path: "/service-center-software", h1: "service center", demo: "Open the live system", type: "Custom business software", shots: "/projects/servicehub/" },
  { path: "/cafe-website", h1: "orders and bookings", demo: "Try the café demo", type: "Business website", shots: "/projects/kettle-and-crumb/" },
]) {
  test(`industry page ${p.path} renders with demo, WhatsApp and enquiry form`, async ({ page, request }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(p.path);
    await expect(page).toHaveTitle(/Saurabh Builds/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(p.h1);
    await expect(page.getByRole("link", { name: p.demo }).first()).toHaveAttribute("href", /^https:\/\//);
    await expect(page.getByRole("link", { name: "Chat with Saurabh on WhatsApp" })).toHaveAttribute("href", /^https:\/\/wa\.me\/917972637505/);
    await expect(page.locator(`img[src^="${p.shots}"]`)).toHaveCount(5);
    await expect(page.getByLabel("Project type *")).toHaveValue(p.type);

    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    const types = blocks.map((b) => JSON.parse(b)["@type"]);
    expect(types).toEqual(expect.arrayContaining(["Service", "FAQPage"]));

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
    expect((await request.get(`${p.path}/opengraph-image.png`)).status()).toBe(200);
    expect(errors).toEqual([]);
  });
}

test("freelance page links to the industry pages, sitemap lists them", async ({ page, request }) => {
  await page.goto("/work-with-me");
  await expect(page.locator('#industries a[href="/service-center-software"]')).toHaveCount(1);
  await expect(page.locator('#industries a[href="/cafe-website"]')).toHaveCount(1);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("/service-center-software");
  expect(sitemap).toContain("/cafe-website");
});
