import type { APIRoute } from "astro";
import { generateOGImagePng, OG_CACHE_CONTROL } from "@/lib/og-satori";
import { getPostHogLogLogger } from "@/lib/posthog-logs";

export const prerender = false;

export const GET: APIRoute = async () => {
  const png = await generateOGImagePng({ template: "page", title: "About" });
  getPostHogLogLogger()?.emit({
    severityText: "info",
    body: "Generated about Open Graph image",
    attributes: { "app.route": "/api/og/about.png", "og.template": "page" },
  });
  return new Response(new Uint8Array(png), {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": OG_CACHE_CONTROL,
    },
  });
};
