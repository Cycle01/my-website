import type { CSSProperties } from "react"
import { FigureMark } from "@/components/studio-file/figure-mark"
import { ThemeSwitch } from "@/components/studio-file/theme-switch"
import { sections, sectionInfo } from "@/lib/studio-file"

type Style = CSSProperties & Record<`--${string}`, string | number>

const tabStyle = (color: string, ink: string): Style => ({ "--tab": color, "--tab-ink": ink })

/** The index dividers along the top edge, pinned while you read. */
export function TabStrip() {
  return (
    <nav className="sf-strip" aria-label="Sections">
      <a href="#top" className="sf-strip-home" aria-label="Cycle's Studios, back to the first page">
        <FigureMark />
        <span aria-hidden="true">Cycle&apos;s Studios</span>
      </a>
      <ol>
        {sections.map((s, i) => (
          <li key={s.id}>
            <a href={`#${s.id}`} className="sf-tab" data-nav={s.id} style={tabStyle(s.color, s.ink)}>
              <span className="sf-tab-no">{String(i + 1).padStart(2, "0")}</span>
              <span className="sf-tab-label">{s.tab}</span>
            </a>
          </li>
        ))}
      </ol>
      <ThemeSwitch />
    </nav>
  )
}

/** The table of contents that comes with a set of dividers: one coloured number per tab. */
export function Contents({ className = "" }: { className?: string }) {
  return (
    <nav className={`sf-contents ${className}`} aria-label="Contents">
      <h2 className="sf-contents-head">Contents</h2>
      <ol>
        {sections.map((s) => {
          const { number, page } = sectionInfo(s.id)
          return (
            <li key={s.id}>
              <a href={`#${s.id}`} data-nav={s.id}>
                <span className="sf-contents-no" style={tabStyle(s.color, s.ink)}>
                  {number}
                </span>
                <span className="sf-contents-title">{s.title}</span>
                <span className="sf-contents-dek">{s.id === "for-mom" ? "A page for my mom" : s.dek}</span>
                <span className="sf-contents-page">p. {page}</span>
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
