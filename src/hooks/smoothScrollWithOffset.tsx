import React, { useEffect } from "react"

interface SmoothScrollWithOffsetProps {
  hash: string
}

const SmoothScrollWithOffset: React.FC<SmoothScrollWithOffsetProps> = ({ hash }) => {
  useEffect(() => {
    const navbarHeight = 112 // Adjust to match your fixed nav height

    const smoothScrollToHash = (targetHash: string) => {
      const element = document.querySelector(targetHash)
      if (element) {
        const elementPosition = element.getBoundingClientRect().top + window.scrollY
        const offsetPosition = elementPosition - navbarHeight
        window.scrollTo({ top: offsetPosition, behavior: "smooth" })
      }
    }

    if (hash) {
      smoothScrollToHash(hash)
    }

    const handleHashChange = () => {
      smoothScrollToHash(window.location.hash)
    }

    // Intercept in-page anchor clicks
    const handleClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest("a")
      if (anchor && anchor.getAttribute("href")?.startsWith("#")) {
        e.preventDefault()
        const targetHash = anchor.getAttribute("href")!
        history.pushState(null, "", targetHash)
        smoothScrollToHash(targetHash)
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
