"use client"

import { useEffect } from "react"

/**
 * Last-resort fallback for crashes in the root layout itself (for example the
 * header failing everywhere). It replaces the whole page, so it can't rely on
 * the site's layout, fonts or stylesheet; styles are inline on purpose.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Once Sentry is installed, report the crash here:
    // Sentry.captureException(error)
    console.error(error)
  }, [error])

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "system-ui, -apple-system, sans-serif",
          color: "#1c1917",
          background: "#fff",
          padding: "0 16px",
        }}
      >
        <main style={{ maxWidth: 480 }}>
          <p style={{ fontWeight: 600, color: "#57534e", margin: 0 }}>
            JwR&apos;s Clothing
          </p>
          <h1 style={{ fontSize: 32, margin: "12px 0 0" }}>
            Something went wrong
          </h1>
          <p style={{ lineHeight: 1.6, color: "#57534e", marginTop: 16 }}>
            Sorry, the site didn&apos;t load properly. Please try again, or call
            us at <a href="tel:9797045469">979.704.5469</a>.
          </p>
          <div style={{ display: "flex", gap: 24, marginTop: 32 }}>
            <button
              type="button"
              onClick={() => reset()}
              style={{
                background: "#1c1917",
                color: "#fff",
                border: 0,
                borderRadius: 6,
                padding: "10px 16px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Try again
            </button>
            {/* Plain <a> on purpose: a full reload is the most reliable recovery here. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/" style={{ alignSelf: "center", color: "#57534e" }}>
              Back to home
            </a>
          </div>
        </main>
      </body>
    </html>
  )
}
