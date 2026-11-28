import type { CSSProperties } from "react"
import { Print } from "@/components/studio-file/props"
import { Ext, Facts, Sheet } from "@/components/studio-file/sheet"
import { policyHref } from "@/lib/privacy"
import { fling } from "@/lib/studio-file"

const TILT = [-1.6, 0.8, -0.6, 1.2, -1]

/** § 3: Fling It, out now: the game, its screens, and how it started. */
export function FlingItSheet() {
  return (
    <Sheet id="fling-it">
      <div className="sf-fling-top">
        <div>
          <p className="sf-tagline">{fling.tagline}</p>
          {fling.intro.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          {fling.storeLinks.length > 0 && (
            <p className="sf-actions">
              {fling.storeLinks.map((l) => (
                <Ext key={l.href} href={l.href} className="sf-btn">
                  {l.label}
                </Ext>
              ))}
              <a className="sf-btn sf-btn-quiet" href={policyHref("fling-it")}>
                Privacy policy
              </a>
            </p>
          )}
        </div>
        <Facts items={fling.facts} />
      </div>

      <ul className="sf-screens" aria-label="Screenshots">
        {fling.screenshots.map((s, i) => (
          <li key={s.src} style={{ "--i": i } as CSSProperties}>
            <Print src={s.src} alt={s.alt} width={720} height={1280} rotate={TILT[i]} caption={s.caption} />
          </li>
        ))}
      </ul>

      <h3 className="sf-h3">How it started</h3>
      <div className="sf-story">
        {fling.story.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </div>
    </Sheet>
  )
}
