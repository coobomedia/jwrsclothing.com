"use client"

import { useEffect } from "react"
import Link from "next/link"

import JWRFooter from "@/components/jwr-footer"
import JWRHeader from "@/components/jwr-header"

/**
 * Shown instead of a blank "Application error" screen when something on a
 * page crashes. The header and footer stay usable so visitors can move on.
 */
export default function Error({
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
    <>
      <JWRHeader />
      <main className="container mx-auto flex w-full flex-auto flex-col justify-center py-24 sm:py-64">
        <p className="text-base font-semibold leading-8 text-primary-600">
          Oops
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-primary-900 sm:text-5xl">
          Something went wrong
        </h1>
        <p className="mt-6 text-base leading-7 text-primary-600">
          Sorry, this page didn’t load properly. Please try again, or call us at{" "}
          <a href="tel:9797045469" className="underline">
            979.704.5469
          </a>
          .
        </p>
        <div className="mt-10 flex items-center gap-x-8">
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-md bg-primary-900 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-700"
          >
            Try again
          </button>
          <Link
            href="/"
            className="text-sm font-semibold leading-7 text-primary-600"
          >
            <span aria-hidden="true">&larr;</span> Back to home
          </Link>
        </div>
      </main>
      <JWRFooter />
    </>
  )
}
