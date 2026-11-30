/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_POSTHOG_PROJECT_TOKEN?: string;
  readonly PUBLIC_POSTHOG_HOST?: string;
  readonly SANITY_API_READ_TOKEN?: string;
  readonly ISR_BYPASS_TOKEN?: string;
  readonly REVALIDATE_SECRET?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

type SanityPerspective = import("@sanity/client").ClientPerspective;

declare namespace App {
  interface Locals {
    draftMode: boolean;
    editorMode: boolean;
    perspective?: SanityPerspective;
  }
}
