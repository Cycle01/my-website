import { FigureMark } from "@/components/studio-file/figure-mark"
import { Sheet } from "@/components/studio-file/sheet"
import { notes } from "@/lib/studio-file"

/** § 9: notes from the dev, set as letters on the studio's letterhead. */
export function NotesSheet() {
  return (
    <Sheet id="news">
      {notes.map((n) => (
        <article key={n.title} className="sf-letter" aria-labelledby={`note-${n.title.replace(/\W+/g, "-").toLowerCase()}`}>
          <header className="sf-letterhead">
            <FigureMark className="sf-letterhead-mark" />
            <p className="sf-letterhead-name">
              Cycle&apos;s Studios
              <span>Bogdan (Cycle01), solo developer</span>
            </p>
            <p className="sf-letter-date">{n.date}</p>
          </header>
          <h3 id={`note-${n.title.replace(/\W+/g, "-").toLowerCase()}`}>{n.title}</h3>
          {n.body.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <p className="sf-letter-sign">
            <span>{n.signoff}</span>
          </p>
        </article>
      ))}
    </Sheet>
  )
}
