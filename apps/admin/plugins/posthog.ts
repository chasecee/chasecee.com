// PostHog analytics and error tracking for Sanity Studio.
import { useEffect } from "react";
import posthog from "posthog-js";
import { definePlugin, useCurrentUser, type LayoutProps } from "sanity";

const token = process.env.SANITY_STUDIO_POSTHOG_PROJECT_TOKEN;
const host = process.env.SANITY_STUDIO_POSTHOG_HOST;
let started = false;

function ensurePostHog() {
  if (started) return;
  if (!token || !host) {
    throw new Error(
      "SANITY_STUDIO_POSTHOG_PROJECT_TOKEN and SANITY_STUDIO_POSTHOG_HOST are required",
    );
  }
  posthog.init(token, {
    api_host: host,
    ui_host: "https://us.posthog.com",
    defaults: "2026-08-30",
    person_profiles: "identified_only",
    capture_exceptions: {
      capture_unhandled_errors: true,
      capture_unhandled_rejections: true,
      capture_console_errors: false,
    },
  });
  posthog.register({ app: "admin" });
  started = true;
}

function PostHogLayout(props: LayoutProps) {
  const user = useCurrentUser();

  useEffect(() => {
    ensurePostHog();
  }, []);

  useEffect(() => {
    if (!user) return;
    posthog.identify(user.id, {
      email: user.email,
      name: user.name,
    });
  }, [user]);

  return props.renderDefault(props);
}

export const posthogPlugin = definePlugin({
  name: "posthog",
  studio: {
    components: {
      layout: PostHogLayout,
    },
  },
});