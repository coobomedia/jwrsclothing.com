import * as Sentry from "@sentry/nextjs"

// Loads the right Sentry setup for where the code runs (server or edge).
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    await import("../sentry.server.config")
  }

  if (process.env.NEXT_RUNTIME === "edge") {
    await import("../sentry.edge.config")
  }
}

// Reports server-side request errors (used by Next.js 15+; harmless on 13).
export const onRequestError = Sentry.captureRequestError
