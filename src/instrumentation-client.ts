// Sentry setup for the browser. Runs on every page visitors load.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/
import * as Sentry from "@sentry/nextjs"

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,

  // Only report from the live site and previews, not local development.
  enabled: process.env.NODE_ENV === "production",
  environment: process.env.NEXT_PUBLIC_VERCEL_ENV ?? process.env.NODE_ENV,

  // Performance tracing: sample 10% of page loads to stay within the free plan.
  tracesSampleRate: 0.1,

  // Don't send visitors' IP addresses or other personal data.
  sendDefaultPii: false,
})

// Lets Sentry trace client-side page navigations.
export const onRouterTransitionStart = Sentry.captureRouterTransitionStart
