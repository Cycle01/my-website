import type { CSSProperties, ReactNode } from "react"
import { FolderController } from "@/components/studio-file/controller"
import { FigureMark } from "@/components/studio-file/figure-mark"
import { PropDefs } from "@/components/studio-file/props"
import { ThemeSwitch } from "@/components/studio-file/theme-switch"
import { asset } from "@/lib/asset"
import { forMom } from "@/lib/studio-file"

type Style = CSSProperties & Record<`--${string}`, string | number>

/* Texture paths live here because CSS url() doesn't get the GitHub Pages base path. */
export const paperTextures = {
  "--tex-page": `url(${asset("/images/file/page.webp")})`,
  "--tex-manila": `url(${asset("/images/file/manila.webp")})`,
  "--tex-rice": `url(${asset("/images/file/ricepaper.webp")})`,
  "--tex-page-dark": `url(${asset("/images/file/page-dark.webp")})`,
  "--tex-rice-dark": `url(${asset("/images/file/ricepaper-dark.webp")})`,
} as CSSProperties

/** One divider of a project's own file. */
export interface ProjectTab {
  id: string
  tab: string
  title: string
  /** Can carry the project's own highlighted words. */
  dek: ReactNode
  color: string
  ink: string
}

const pad = (i: number) => String(i + 1).padStart(2, "0")
const tabStyle = (t: ProjectTab): Style => ({ "--tab": t.color, "--tab-ink": t.ink })

/*
  A project with a page of its own, kept as a smaller file of the same paper:
  the studio's name to go home, a way back to where you came from, the
  project's own dividers along the top, and one sheet per divider.
*/
export function ProjectFile({
  name,
  back,
  tabs,
  className = "",
  style,
  children,
}: {
  name: string
  back: { label: string; href: string }
  tabs: ProjectTab[]
  className?: string
  style?: Style
  children: ReactNode
}) {
  return (
    <div className={`sf sf-project ${className}`} style={{ ...paperTextures, ...style }}>
      <PropDefs />
      <FolderController />
      <a href={`#${tabs[0].id}`} className="sf-skip">
        Skip to the page
      </a>
      <nav className="sf-strip sf-project-strip" aria-label={`${name}, sections`}>
        <a href={asset("/")} className="sf-strip-home" aria-label="Cycle's Studios, the home page">
          <FigureMark />
          <span aria-hidden="true">Cycle&apos;s Studios</span>
        </a>
        <a href={back.href} className="sf-crumb">
          <span aria-hidden="true">←</span> {back.label}
        </a>
        <ol>
          {tabs.map((t, i) => (
            <li key={t.id}>
              <a href={`#${t.id}`} className="sf-tab" data-nav={t.id} style={tabStyle(t)}>
                <span className="sf-tab-no">{pad(i)}</span>
                <span className="sf-tab-label">{t.tab}</span>
              </a>
            </li>
          ))}
        </ol>
        <ThemeSwitch />
      </nav>

      <main id="main">{children}</main>

      <footer className="sf-end">
        <p className="sf-end-zh sf-brush" lang="zh-Hans">
          {forMom.signoff.zh}
        </p>
        <p>
          © {new Date().getFullYear()} Cycle&apos;s Studios ·{" "}
          <a href={asset("/")} className="sf-link">
            All my work
          </a>{" "}
          ·{" "}
          <a href={asset("/privacy/")} className="sf-link">
            Privacy policies
          </a>{" "}
          ·{" "}
          <a href={`#${tabs[0].id}`} className="sf-link">
            Back to top ↑
          </a>
        </p>
      </footer>
    </div>
  )
}

/** One sheet of a project's file, with its divider cut at its own place along the edge. */
export function ProjectSheet({
  tabs,
  id,
  title,
  className = "",
  children,
}: {
  tabs: ProjectTab[]
  id: string
  /** The title as set on the page, when it is more than the words (a wordmark). */
  title?: ReactNode
  className?: string
  children: ReactNode
}) {
  const index = tabs.findIndex((t) => t.id === id)
  if (index < 0) throw new Error(`Unknown tab: ${id}`)
  const tab = tabs[index]
  const Heading = index === 0 ? "h1" : "h2"
  const style: Style = { "--tab": tab.color, "--tab-ink": tab.ink, "--slot": index, "--slots": Math.max(1, tabs.length - 1) }
  return (
    <section id={tab.id} className={`sf-sheet sf-project-sheet ${className}`} aria-labelledby={`${tab.id}-title`} style={style}>
      <div className="sf-inner">
        <p className="sf-divtab" aria-hidden="true">
          <span>{pad(index)}</span>
          {tab.tab}
        </p>

        <header className="sf-titleblock">
          <Heading id={`${tab.id}-title`} aria-label={title ? tab.title : undefined}>
            {title ?? tab.title}
          </Heading>
          <p className="sf-dek">{tab.dek}</p>
        </header>

        <div className="sf-body">{children}</div>

        <p className="sf-folio" aria-hidden="true">
          p. {index + 1}
        </p>
      </div>
    </section>
  )
}
