import type { APIRoute } from "astro";
import { generateOGImagePng, OG_CACHE_CONTROL } from "@/lib/og-satori";
import { getPostHogLogLogger } from "@/lib/posthog-logs";

export const prerender = false;

export const GET: APIRoute = async () => {
  const png = await generateOGImagePng({ template: "home" });
  getPostHogLogLogger()?.emit({
    severityText: "info",
    body: "Generated home Open Graph image",
    attributes: { "app.route": "/api/og/home.png", "og.template": "home" },
  });
  return new Response(new Uint8Array(png), {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": OG_CACHE_CONTROL,
    },
  });
};
