/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "source.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "tailwindui.com",
      },
    ],
  },

  typescript: {
    // Set this to false if you want production builds to abort if there's type errors
    ignoreBuildErrors: true,
  },
  eslint: {
    // Set this to false if you want production builds to abort if there's lint errors
    ignoreDuringBuilds: true,
  },
  // typescript: {
  //   // Set this to false if you want production builds to abort if there's type errors
  //   ignoreBuildErrors: process.env.VERCEL_ENV === "production",
  // },
  // eslint: {
  //   /// Set this to false if you want production builds to abort if there's lint errors
  //   ignoreDuringBuilds: process.env.VERCEL_ENV === "production",
  // },
}

const { withSentryConfig } = require("@sentry/nextjs")

module.exports = withSentryConfig(nextConfig, {
  // Which Sentry project receives source maps (readable stack traces).
  // Set these, plus SENTRY_AUTH_TOKEN, in Vercel's environment variables.
  org: process.env.SENTRY_ORG,
  project: process.env.SENTRY_PROJECT,
  authToken: process.env.SENTRY_AUTH_TOKEN,

  // Only print upload logs in CI/Vercel builds.
  silent: !process.env.CI,

  // Upload a wider set of source maps for more readable stack traces.
  widenClientFileUpload: true,

  // Send browser errors through the site's own domain so ad blockers
  // don't stop them from reaching Sentry.
  tunnelRoute: "/monitoring",

  // Remove Sentry's debug logging from the visitor-facing bundle.
  disableLogger: true,
})
