import { expect, test } from "@playwright/test";

const studioURL = process.env.E2E_STUDIO_URL ?? "http://localhost:3334";

test("Sanity Studio boots cleanly without runtime errors", async ({ page }) => {
  const pageErrors: string[] = [];
  page.on("pageerror", (err) => pageErrors.push(err.message));

  const res = await page.goto(studioURL);
  expect(res?.status()).toBe(200);

  const root = page.locator("#sanity");
  await expect(root).not.toBeEmpty({ timeout: 30_000 });
  await expect(page.locator("vite-error-overlay")).toHaveCount(0);

  expect(pageErrors).toEqual([]);
});
