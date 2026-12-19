import { expect, test } from "@playwright/test";

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47]);

test("sitemap returns XML with URLs", async ({ request }) => {
  const res = await request.get("/sitemap.xml");
  expect(res.status()).toBe(200);
  const body = await res.text();
  expect(body).toContain("<urlset");
  expect(body).toContain("<loc>");
});

test("OG PNG endpoints return valid PNGs", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  const projectMatch = sitemap.match(/\/projects\/([^<\s/]+)/);
  expect(projectMatch?.[1]).toBeTruthy();

  for (const path of [
    "/api/og/home.png",
    "/api/og/about.png",
    `/api/og/project/${projectMatch![1]}.png`,
  ]) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(200);
    expect(res.headers()["content-type"]).toContain("image/png");
    const buf = await res.body();
    expect(buf.subarray(0, 4).equals(PNG_MAGIC), path).toBe(true);
  }
});

test("revalidate rejects missing auth", async ({ request }) => {
  const res = await request.post("/api/revalidate", {
    data: { _type: "page", slug: { current: "about" } },
  });
  expect(res.status()).toBe(401);
});

test("draft-mode enable rejects invalid secret and disable redirects", async ({
  request,
}) => {
  const enable = await request.get("/api/draft-mode/enable?sanity-preview-secret=invalid", {
    maxRedirects: 0,
  });
  expect(enable.status()).toBeGreaterThanOrEqual(400);
  expect(enable.status()).toBeLessThan(500);

  const disable = await request.get("/api/draft-mode/disable", {
    maxRedirects: 0,
  });
  expect(disable.status()).toBeGreaterThanOrEqual(300);
  expect(disable.status()).toBeLessThan(400);
});
