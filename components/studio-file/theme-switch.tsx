"use client"

import { useEffect, useState } from "react"

type Theme = "light" | "dark"

const KEY = "sf-theme"
const BAR = { light: "#f3efe6", dark: "#1b1a18" }

const current = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light")

/** The browser bar takes the paper's colour, whichever the visitor picked. */
function paintBar(theme: Theme) {
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => m.setAttribute("content", BAR[theme]))
}

/*
  Light or dark paper. The page starts on the visitor's own choice if they
  made one, else on their device's setting (the boot script in the layout
  sets it before the first paint); this button flips it and remembers. While
  nobody has chosen, the page follows the device when its setting changes.
*/
export function ThemeSwitch() {
  const [theme, setTheme] = useState<Theme | null>(null)

  useEffect(() => {
    const now = current()
    setTheme(now)
    let saved: string | null = null
    try {
      saved = localStorage.getItem(KEY)
    } catch {}
    if (saved) paintBar(now)
    const mq = window.matchMedia("(prefers-color-scheme: dark)")
    const follow = () => {
      try {
        if (localStorage.getItem(KEY)) return
      } catch {}
      const next: Theme = mq.matches ? "dark" : "light"
      document.documentElement.dataset.theme = next
      setTheme(next)
    }
    mq.addEventListener("change", follow)
    return () => mq.removeEventListener("change", follow)
  }, [])

  const flip = () => {
    const next: Theme = current() === "dark" ? "light" : "dark"
    const apply = () => {
      document.documentElement.dataset.theme = next
      paintBar(next)
    }
    // A short crossfade where the browser can do one; otherwise the paper just changes.
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown }
    if (document.documentElement.dataset.motion === "on" && doc.startViewTransition) doc.startViewTransition(apply)
    else apply()
    setTheme(next)
    try {
      localStorage.setItem(KEY, next)
    } catch {}
  }

  return (
    <button
      type="button"
      className="sf-theme"
      onClick={flip}
      aria-label="Dark paper"
      aria-pressed={theme === null ? undefined : theme === "dark"}
      title={theme === "dark" ? "Switch to light paper" : "Switch to dark paper"}
    >
      {/* Both icons are drawn; the stylesheet shows the right one, so it's right before the script runs too. */}
      <svg className="sf-theme-moon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M20.2 14.6A8.4 8.4 0 0 1 9.4 3.8a8.4 8.4 0 1 0 10.8 10.8z" />
      </svg>
      <svg className="sf-theme-sun" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="4.2" />
        <path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M5.4 18.6 7 17M17 7l1.6-1.6" />
      </svg>
    </button>
  )
}
