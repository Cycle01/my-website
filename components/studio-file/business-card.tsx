"use client"

import { useEffect, useRef, useState } from "react"
import { FigureMark } from "@/components/studio-file/figure-mark"
import { studioEmail } from "@/lib/studio-file"

/** Copies the studio address, with a mailto fallback when the clipboard is blocked. */
export function useCopyEmail() {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])
  const copy = async () => {
    try {
      if (!navigator.clipboard) throw new Error("no clipboard")
      await navigator.clipboard.writeText(studioEmail)
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${studioEmail}`
    }
  }
  return { copied, copy }
}

/**
 * The studio's business card, tucked into the die-cut slots on the inside
 * cover. The four slots hold its corners.
 */
export function BusinessCard({ className = "" }: { className?: string }) {
  const { copied, copy } = useCopyEmail()
  return (
    <div className={`sf-cardslot ${className}`}>
      <div className="sf-card">
        <div className="sf-card-top">
          <FigureMark className="sf-card-mark" />
          <p className="sf-card-studio">Cycle&apos;s Studios</p>
        </div>
        <p className="sf-card-name">Bogdan</p>
        <p className="sf-card-role">Cycle01 · solo game developer</p>
        <p className="sf-card-mail">
          <a href={`mailto:${studioEmail}`}>{studioEmail}</a>
          <button type="button" onClick={copy} className="sf-card-copy">
            {copied ? "Copied" : "Copy"}
          </button>
          <span role="status" className="sf-sr">
            {copied ? "Email address copied" : ""}
          </span>
        </p>
        <p className="sf-card-web">cycle01.itch.io</p>
      </div>
      <i className="sf-slit sf-slit-tl" aria-hidden="true" />
      <i className="sf-slit sf-slit-tr" aria-hidden="true" />
      <i className="sf-slit sf-slit-bl" aria-hidden="true" />
      <i className="sf-slit sf-slit-br" aria-hidden="true" />
    </div>
  )
}
