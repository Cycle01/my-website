import type { CSSProperties } from "react"
import { Ext, Sheet } from "@/components/studio-file/sheet"
import { asset } from "@/lib/asset"
import { fling, inTheWorks, ledger, sectionInfo } from "@/lib/studio-file"

/* The art each card shows: key art where there is some, the cover otherwise. */
const ART: Record<string, { src: string; width: number; height: number; small?: boolean; position?: string }> = {
  "Secrets of Sundown": { src: asset("/images/studio/games/sos-key-sm.webp"), width: 1000, height: 500, position: "38% 50%" },
  "Moonfall: Protocol": { src: asset("/images/studio/games/moonfall-key-sm.webp"), width: 800, height: 458, position: "30% 50%" },
  IronMade: { src: asset("/images/ironmade-screenshot.webp"), width: 1400, height: 700 },
  "Safe Place": { src: asset("/images/safe-place.webp"), width: 1199, height: 602 },
  CyborgDash: { src: asset("/images/cyborgdash.webp"), width: 315, height: 250, small: true },
  "The Way Back Ball": { src: asset("/images/thewaybackball.webp"), width: 315, height: 250, small: true },
}

/* The two biggest games first, then the rest, newest first. */
const cards = [...ledger].sort(
  (a, b) => Number(!!b.game.featured) - Number(!!a.game.featured) || Number(b.game.year) - Number(a.game.year),
)

/** § 2: every released game as a card, then what's in the works. */
export function GamesSheet() {
  return (
    <Sheet id="games" aliases={["projects"]}>
      <p className="sf-intro">Everything I&apos;ve released so far.</p>

      <ul className="sf-cards">
        {/* The newest release, on mobile: three of its screens side by side. It has
            a page of its own, behind the divider that rises from the card. */}
        {fling.storeLinks[0] && (
          <li className="sf-gcard-wrap" id="fling-it">
            <a className="sf-pagetab" href={asset("/fling-it/")} style={{ "--tab": "#e2c255", "--tab-ink": "#1f1c19" } as CSSProperties}>
              Open its page<span className="sf-sr">: Fling It</span> <span aria-hidden="true">→</span>
            </a>
            <div className="sf-gcard">
              <a className="sf-gcard-art is-phones" href={asset("/fling-it/")} tabIndex={-1} aria-hidden="true">
                {[0, 2, 3].map((i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={i} src={fling.screenshots[i].src} alt="" width={720} height={1280} loading="lazy" decoding="async" />
                ))}
              </a>
              <div className="sf-gcard-body">
                <p className="sf-gcard-meta">2026 · Mobile · Android</p>
                <h3>Fling It</h3>
                <p className="sf-gcard-note">Out now on Google Play</p>
                <p className="sf-gcard-text">{fling.intro[0]}</p>
                <p className="sf-gcard-foot">
                  <Ext href={fling.storeLinks[0].href} className="sf-btn sf-btn-small">
                    {fling.storeLinks[0].label}
                  </Ext>
                  <a className="sf-btn sf-btn-small sf-btn-quiet sf-pagebtn" href={asset("/fling-it/")}>
                    Open its page
                  </a>
                </p>
              </div>
            </div>
          </li>
        )}
        {cards.map((e) => {
          const art = ART[e.game.title]
          return (
            <li key={e.game.title} className="sf-gcard">
              <a className={`sf-gcard-art${art?.small ? " is-small" : ""}`} href={e.action.href} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
                {art && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={art.src} alt="" width={art.width} height={art.height} loading="lazy" decoding="async" style={art.position ? { objectPosition: art.position } : undefined} />
                )}
              </a>
              <div className="sf-gcard-body">
                <p className="sf-gcard-meta">
                  {e.game.year} · {e.kind}
                </p>
                <h3>{e.game.title}</h3>
                <p className="sf-gcard-note">{e.note}</p>
                <p className="sf-gcard-text">{e.summary}</p>
                {e.honest && (
                  <details className="sf-gcard-honest">
                    <summary>{e.honest.title}</summary>
                    <p>{e.honest.text}</p>
                  </details>
                )}
                <p className="sf-gcard-foot">
                  <Ext href={e.action.href} className="sf-btn sf-btn-small">
                    {e.action.label}
                  </Ext>
                </p>
              </div>
            </li>
          )
        })}
      </ul>

      <h3 className="sf-h3">In the works</h3>
      <ul className="sf-works">
        {inTheWorks.map((w) => (
          <li key={w.title}>
            <p className="sf-works-status">{w.status}</p>
            <h4>{w.title}</h4>
            <p>{w.text}</p>
            {w.see && (
              <p>
                <a className="sf-link" href={`#${w.see}`}>
                  More on page {sectionInfo(w.see).page}
                </a>
              </p>
            )}
          </li>
        ))}
      </ul>
    </Sheet>
  )
}
