import { useEffect, useRef } from "react"
import { useLocation } from "react-router-dom"

const titles = {
  "/": "Discover Your Perfect Drink",
  "/cocktails": "Explore Cocktails",
  "/favourites": "My Favourites",
  "/contact": "Contact Us"
}

export default function ScrollToTop() {
  const { pathname } = useLocation()
  const previous = useRef(pathname)

  useEffect(() => {
    const path = pathname.replace(/\/$/, "") || "/"
    const title = titles[path] || (/^\/cocktails\/[^/]+$/.test(path) ? "Cocktail Recipe" : "Page Not Found")
    document.title = `${title} | Cocktail Finder`
    if (previous.current !== pathname) {
      window.scrollTo(0, 0)
      document.getElementById("main-content")?.focus({ preventScroll: true })
      previous.current = pathname
    }
  }, [pathname])

  return null
}
