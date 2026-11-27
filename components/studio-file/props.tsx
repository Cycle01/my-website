import type { CSSProperties, ReactNode } from "react"

/*
  The physical objects on the pages: paper clips and photo prints. Metal is drawn as a wire with an outline,
  a body and a specular line, and everything casts a soft shadow the same way
  (light from the top left), so the props sit on the paper rather than on top
  of the screen. All of it is decorative and hidden from assistive tech.
*/

type Style = CSSProperties & Record<`--${string}`, string | number>

/** Shared gradients and shadows. Render once per page. */
export function PropDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="sf-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e9ecef" />
          <stop offset="0.45" stopColor="#b8bec5" />
          <stop offset="0.7" stopColor="#d5d9dd" />
          <stop offset="1" stopColor="#8f969e" />
        </linearGradient>
        <filter id="sf-prop-shadow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="0.9" />
          <feOffset dx="1.1" dy="1.6" result="b" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.42" />
          </feComponentTransfer>
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
    </svg>
  )
}

/* A wire drawn three times: dark outline, metal body, then a thin highlight. */
function Wire({ d }: { d: string }) {
  return (
    <>
      <path d={d} fill="none" stroke="#5c636b" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke="url(#sf-metal)" strokeWidth="2.05" strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke="rgba(255,255,255,.9)" strokeWidth="0.55" strokeLinecap="round" transform="translate(-0.45 -0.4)" />
    </>
  )
}

/**
 * A Gem paper clip pushed over the top edge of a print. The bend that wraps the
 * edge shows above it, the front loop lies on the print, and the back loop is
 * hidden behind it, so the clip really holds the paper.
 */
export function PaperClip({ className = "", style }: { className?: string; style?: Style }) {
  return (
    <svg className={`sf-clip ${className}`} style={style} viewBox="1 4 32 92" aria-hidden="true" focusable="false">
      <g filter="url(#sf-prop-shadow)">
        {/* back leg, visible only above the edge (y < 24) */}
        <Wire d="M23 24 V16 A9 9 0 0 0 5 16" />
        {/* front loop */}
        <Wire d="M5 16 V80 A12 12 0 0 0 29 80 V34" />
      </g>
    </svg>
  )
}

export interface PrintProps {
  src: string
  srcSmall?: string
  alt: string
  width: number
  height: number
  /** Degrees. Prints sit slightly off-square, the way they get placed by hand. */
  rotate?: number
  clip?: "left" | "center" | "right"
  /** Crop to this aspect ratio, e.g. "4 / 3". */
  ratio?: string
  position?: string
  caption?: ReactNode
  className?: string
  eager?: boolean
}

/** A glossy photo print with a white border, optionally held by a paper clip. */
export function Print({ src, srcSmall, alt, width, height, rotate = 0, clip, ratio, position, caption, className = "", eager }: PrintProps) {
  const style: Style = { "--r": `${rotate}deg` }
  if (ratio) style["--ratio"] = ratio
  return (
    <figure className={`sf-print ${clip ? `has-clip clip-${clip}` : ""} ${ratio ? "has-ratio" : ""} ${className}`} style={style}>
      <span className="sf-print-photo">
        {clip && <PaperClip />}
        <picture>
          {srcSmall && <source media="(max-width: 760px)" srcSet={srcSmall} />}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            style={position ? { objectPosition: position } : undefined}
          />
        </picture>
      </span>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}
