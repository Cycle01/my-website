import { Print } from "@/components/studio-file/props"
import { Ext, Sheet } from "@/components/studio-file/sheet"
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

/** § 6: the game jam record, one row per entry. A placing gets a trophy. */
export function JamsSheet() {
  const last = jams.record.length - 1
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
      </ol>
    </Sheet>
  )
}
