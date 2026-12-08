import React, { useEffect } from "react"

interface SmoothScrollWithOffsetProps {
  hash: string
}

const NAVBAR_HEIGHT = 112 // Adjust to match your fixed nav height

/**
 * Scrolls to the element matching `targetHash` (e.g. "#polos"), leaving room
 * for the sticky header. Animates unless the visitor prefers reduced motion.
 * Returns false if no matching element is on the page.
 */
export function scrollToHash(targetHash: string): boolean {
  const element = targetHash ? document.querySelector(targetHash) : null
  if (!element) return false

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches
  const top =
    element.getBoundingClientRect().top + window.scrollY - NAVBAR_HEIGHT

  window.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" })
  return true
}

/**
 * If `href` points to a section on the current page (e.g. "/clothing#polos"
 * while on /clothing), updates the URL and scrolls there. Returns true when
 * handled, so the caller can skip a full router navigation.
 */
export function scrollToSamePageHash(href: string): boolean {
  const url = new URL(href, window.location.href)
  if (url.pathname !== window.location.pathname || !url.hash) return false
  if (!scrollToHash(url.hash)) return false

  history.pushState(null, "", url.hash)
  return true
}

const SmoothScrollWithOffset: React.FC<SmoothScrollWithOffsetProps> = ({
  hash,
}) => {
  useEffect(() => {
    if (hash) {
      scrollToHash(hash)
    }

    const handleHashChange = () => {
      scrollToHash(window.location.hash)
    }

    // Intercept in-page anchor clicks
    const handleClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest("a")
      const href = anchor?.getAttribute("href")
      if (href?.startsWith("#") && scrollToHash(href)) {
        e.preventDefault()
        history.pushState(null, "", href)
      }
    }

    window.addEventListener("hashchange", handleHashChange)
    document.addEventListener("click", handleClick)

    return () => {
      window.removeEventListener("hashchange", handleHashChange)
      document.removeEventListener("click", handleClick)
    }
  }, [hash])

  return null
}

export default SmoothScrollWithOffset
