"use client"

import { useEffect } from "react"
import { asset } from "@/lib/asset"

/**
 * The personal portfolio now lives inside the studio file. Old links such as
 * /portfolio/#fling-it keep their anchor (every old anchor exists on the main
 * page); a bare /portfolio opens the About section.
 */
export function PortfolioRedirect() {
  useEffect(() => {
    const hash = window.location.hash && window.location.hash !== "#" ? window.location.hash : "#about"
    window.location.replace(asset("/") + hash)
  }, [])

  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24, background: "#1e1f22", color: "#ece6da", fontFamily: "var(--font-mono-plex), ui-monospace, monospace", fontSize: 14 }}>
      <p>
        The portfolio is now part of the studio file. <a href={asset("/#about")} style={{ color: "inherit" }}>Open it here</a>.
      </p>
    </main>
  )
}
