import { expect, test, type Page } from "@playwright/test";

async function setupPage(page: Page) {
  const errors: string[] = [];
  await page.route(/\/js\/ur?\.js$|t\.chasecee\.com/, (route) =>
    route.fulfill({ status: 204, body: "" }),
  );
  page.on("pageerror", (err) => errors.push(`pageerror: ${err.message}`));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(`console.error: ${msg.text()}`);
  });
  return errors;
}

test.beforeAll(async ({ browser }) => {
  const page = await browser.newPage();
  await page.route(/\/js\/ur?\.js$|t\.chasecee\.com/, (route) =>
    route.fulfill({ status: 204, body: "" }),
  );
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.close();
});

test("home renders physics hero and toggles See All", async ({ page }) => {
  const errors = await setupPage(page);
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

  const canvas = page.locator("canvas").first();
  await expect(canvas).toBeVisible();
  const box = await canvas.boundingBox();
  expect(box?.width).toBeGreaterThan(200);
  expect(box?.height).toBeGreaterThan(200);

  const toggle = page.locator("[data-see-all]").first();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(toggle).toContainText("Show less");

  expect(errors).toEqual([]);
});

test("about and music routes render cleanly", async ({ page }) => {
  const errors = await setupPage(page);

  for (const path of ["/about", "/music"]) {
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  }

  expect(errors).toEqual([]);
});

test("missing route returns 404", async ({ page }) => {
  const res = await page.goto("/this-page-does-not-exist-e2e");
  expect(res?.status()).toBe(404);
});

test("project page renders and PhotoSwipe lightbox opens, steps, and closes", async ({
  page,
}) => {
  const errors = await setupPage(page);
  await page.goto("/");

  const projectHref = await page
    .locator('a[href^="/projects/"]')
    .first()
    .getAttribute("href");
  expect(projectHref).toBeTruthy();

  const res = await page.goto(projectHref!);
  expect(res?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

  const galleryLink = page.locator("[data-pswp-gallery] a").first();
  await expect(galleryLink).toBeVisible();
  await galleryLink.click();

  const pswp = page.locator(".pswp.pswp--open");
  await expect(pswp).toBeVisible();
  await expect(pswp.locator(".pswp__counter")).toContainText("1 /");
  await pswp.getByRole("button", { name: "Next" }).click();
  await expect(pswp.locator(".pswp__counter")).toContainText("2 /");

  await expect(async () => {
    if (await pswp.isVisible()) {
      await pswp.getByRole("button", { name: "Close" }).click();
    }
    await expect(pswp).toBeHidden({ timeout: 500 });
  }).toPass({ timeout: 5000 });

  expect(errors).toEqual([]);
});

test("music detail page renders cleanly", async ({ page }) => {
  const errors = await setupPage(page);
  await page.goto("/music");

  const musicHref = await page
    .locator('a[href^="/music/"]')
    .first()
    .getAttribute("href");
  expect(musicHref).toBeTruthy();

  const res = await page.goto(musicHref!);
  expect(res?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

  expect(errors).toEqual([]);
});
