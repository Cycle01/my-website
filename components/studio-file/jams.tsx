import type { CSSProperties } from "react"
import { Print } from "@/components/studio-file/props"
import { Ext, Sheet } from "@/components/studio-file/sheet"
import { asset } from "@/lib/asset"
import { stageflow, stageflowLinks } from "@/lib/stageflow"
import { jams, sizeOf } from "@/lib/studio-file"

function Trophy() {
  return (
    <svg className="sf-trophy" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M7 3h10v2h3v2.5A4.5 4.5 0 0 1 16.2 12 5 5 0 0 1 13 14.9V18h3v3H8v-3h3v-3.1A5 5 0 0 1 7.8 12 4.5 4.5 0 0 1 4 7.5V5h3V3Zm0 4H6v.5a2.5 2.5 0 0 0 1.3 2.2A5 5 0 0 1 7 8V7Zm10 0v1c0 .6-.1 1.2-.3 1.7A2.5 2.5 0 0 0 18 7.5V7h-1Z"
        fill="currentColor"
      />
    </svg>
  )
}

/** § 6: the game jam record, one row per entry. A placing gets a trophy. StageFlow, the hackathon, has a page of its own. */
export function JamsSheet() {
  const last = jams.record.length - 1
  const page = asset("/stageflow/")
  const { entry } = stageflow
  return (
    <Sheet id="jams">
      {jams.intro && <p className="sf-intro">{jams.intro}</p>}
      <ol className="sf-record">
        {jams.record.map((r, i) => {
          const { width, height } = sizeOf(r.image ?? "")
          const placed = /\d/.test(r.result)
          return (
            <li key={r.title} className={i === last ? "is-best" : undefined}>
              <p className="sf-record-year">{r.year}</p>
              {r.image && <Print src={r.image} alt={`${r.title} cover`} width={width} height={height} rotate={[1.2, -1.4, 0.9][i % 3]} className="sf-record-print" />}
              <div className="sf-record-text">
                <h3>{r.title}</h3>
                <p className="sf-label-sm">{r.event}</p>
                <p>{r.text}</p>
                <p>
                  <Ext href={r.link}>Play it on itch.io</Ext>
                </p>
              </div>
              <p className={`sf-record-result${placed ? "" : " is-quiet"}`}>
                {placed && <Trophy />}
                {r.result}
              </p>
            </li>
          )
        })}

        {/* The hackathon: behind its cover, a divider to its own page rises when you point at it. */}
        <li className="sf-record-project" id="stageflow">
          <p className="sf-record-year">{stageflow.year}</p>
          <div className="sf-record-art">
            <a className="sf-pagetab" href={page} style={{ "--tab": "#ff9acb", "--tab-ink": "#2a0a1f" } as CSSProperties}>
              Open its page<span className="sf-sr">: StageFlow</span> <span aria-hidden="true">→</span>
            </a>
            <a className="sf-record-artlink" href={page} tabIndex={-1} aria-hidden="true">
              <Print src={entry.cover.src} alt="" width={entry.cover.width} height={entry.cover.height} rotate={-1} className="sf-record-print" />
            </a>
          </div>
          <div className="sf-record-text">
            <h3>{stageflow.title}</h3>
            <p className="sf-label-sm">{entry.event}</p>
            <p>{entry.text}</p>
            <p className="sf-record-links">
              <a className="sf-btn sf-btn-small sf-pagebtn" href={page}>
                Open its page
              </a>
              <Ext href={stageflowLinks.live}>Try the live app</Ext>
              <Ext href={stageflowLinks.code}>Code on GitHub</Ext>
            </p>
          </div>
          <p className="sf-record-result is-quiet">{entry.result}</p>
        </li>
      </ol>
    </Sheet>
  )
}
