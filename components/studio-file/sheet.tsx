import type { CSSProperties, ReactNode } from "react"
import { sectionInfo, sections } from "@/lib/studio-file"

type Style = CSSProperties & Record<`--${string}`, string | number>

/** Zero-height anchors before a page, for the old links (#projects, #studio, ...). */
export function Anchors({ ids }: { ids: string[] }) {
  return (
    <>
      {ids.map((id) => (
        <span key={id} id={id} className="sf-anchor" aria-hidden="true" />
      ))}
    </>
  )
}

/**
 * One page of the file, the full width of the screen. Its divider tab sticks
 * up from the top edge, offset along the width the way a real tabbed set is
 * cut, and the page number sits at the bottom.
 */
export function Sheet({
  id,
  aliases = [],
  paper = "office",
  decor,
  children,
}: {
  id: string
  aliases?: string[]
  paper?: "office" | "rice"
  /** Things that belong to the paper itself, spread over the whole sheet. */
  decor?: ReactNode
  children: ReactNode
}) {
  const { section, number, page } = sectionInfo(id)
  const no = String(number).padStart(2, "0")
  return (
    <>
      <Anchors ids={aliases} />
      <section
        id={id}
        className={`sf-sheet sf-paper-${paper} sf-s-${id}`}
        aria-labelledby={`${id}-title`}
        style={{ "--tab": section.color, "--tab-ink": section.ink, "--slot": number - 1, "--slots": sections.length - 1 } as Style}
      >
        {decor}
        <div className="sf-inner">
          <p className="sf-divtab" aria-hidden="true">
            <span>{no}</span>
            {section.tab}
          </p>

          <header className="sf-titleblock">
            <h2 id={`${id}-title`}>{section.title}</h2>
            <p className={`sf-dek${id === "for-mom" ? " sf-brush" : ""}`} lang={id === "for-mom" ? "zh-Hans" : undefined}>
              {section.dek}
            </p>
          </header>

          <div className="sf-body">{children}</div>

          <p className="sf-folio" aria-hidden="true">
            p. {page}
          </p>
        </div>
      </section>
    </>
  )
}

/** A label and a value on one line, the way a fact sheet prints them. */
export function Facts({ items, className = "" }: { items: { label: string; value: ReactNode }[]; className?: string }) {
  return (
    <dl className={`sf-facts ${className}`}>
      {items.map((f) => (
        <div key={f.label}>
          <dt>{f.label}</dt>
          <dd>{f.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function Ext({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a className={`sf-link ${className}`} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sf-ext" aria-hidden="true">
        ↗
      </span>
      <span className="sf-sr"> (opens in a new tab)</span>
    </a>
  )
}
