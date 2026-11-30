import { OTLPLogExporter } from "@opentelemetry/exporter-logs-otlp-http";
import { resourceFromAttributes } from "@opentelemetry/resources";
import { BatchLogRecordProcessor, LoggerProvider } from "@opentelemetry/sdk-logs";

let logger: ReturnType<LoggerProvider["getLogger"]> | undefined;
let initialized = false;

/**
 * Creates the dedicated logger used only for PostHog logs added in this project.
 * It deliberately does not attach to the application's existing loggers.
 */
export function getPostHogLogLogger() {
  if (initialized) return logger;
  initialized = true;

  const token = import.meta.env.PUBLIC_POSTHOG_PROJECT_TOKEN;
  const host = import.meta.env.PUBLIC_POSTHOG_HOST;

  if (!token || !host) {
    if (!import.meta.env.PROD) {
      const missingVariable = token
        ? "PUBLIC_POSTHOG_HOST"
        : "PUBLIC_POSTHOG_PROJECT_TOKEN";
      console.warn(
        `${missingVariable} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missingVariable} is configured`,
      );
    }
    return logger;
  }

  const exporter = new OTLPLogExporter({
    url: new URL("/i/v1/logs", host).toString(),
    headers: { Authorization: `Bearer ${token}` },
  });
  const loggerProvider = new LoggerProvider({
    resource: resourceFromAttributes({
      "service.name": "chasecee-site",
      "deployment.environment": import.meta.env.MODE,
    }),
    processors: [new BatchLogRecordProcessor(exporter)],
  });

  logger = loggerProvider.getLogger("posthog-site");
  return logger;
}
