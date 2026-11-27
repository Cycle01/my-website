import { Print } from "@/components/studio-file/props"
import { Ext, Facts, Sheet } from "@/components/studio-file/sheet"
import { gallery } from "@/lib/gallery"
import { links, now } from "@/lib/studio-file"

/* Three of the Sundown 2 screenshots, as a first look. The rest are in Photos. */
const firstLook = (gallery.find((g) => g.slug === "secrets-of-sundown-2")?.photos ?? []).filter((_, i) => [0, 2, 4].includes(i))

/** § 1: Secrets of Sundown 2. */
export function NowSheet() {
  return (
    <Sheet id="now" aliases={["sundown-2"]}>
      <div className="sf-now">
        <div className="sf-now-text">
          <p className="sf-lead">{now.lead}</p>
          {now.body.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <Facts items={now.facts} />
          {now.quote && (
            <blockquote className="sf-quote">
              <p>&ldquo;{now.quote.text}&rdquo;</p>
              <footer>
                From my note &ldquo;{now.quote.source}&rdquo;, {now.quote.date}.{" "}
                <a className="sf-link" href="#news">
                  Read the note
                </a>
              </footer>
            </blockquote>
          )}
          <p className="sf-links">
            <Ext href={links.x}>Follow progress on X</Ext>
            <Ext href={links.youtube}>YouTube</Ext>
          </p>
        </div>

        <div className="sf-now-side">
          <Print {...now.image} rotate={-1.2} clip="left" className="sf-now-promo" />
          <div className="sf-original">
            <Print src={now.original.image} alt="Secrets of Sundown key art" width={1000} height={500} rotate={2.2} ratio="16 / 10" position="62% 50%" />
            <div>
              <p className="sf-label-sm">The first game</p>
              <p>
                {now.original.title} ({now.original.year}), rated {now.original.rating} on itch.io.
              </p>
              <p>
                <Ext href={now.original.link}>Play it</Ext>
              </p>
            </div>
          </div>
        </div>
      </div>

      {firstLook.length > 0 && (
        <div className="sf-firstlook">
          <h3 className="sf-h3">First look</h3>
          <ul className="sf-thumbs sf-thumbs-3">
            {firstLook.map((p) => (
              <li key={p.src}>
                <a className="sf-thumb" href="#stills" aria-label={`${p.alt}. See all screenshots`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.small} alt="" width={640} height={Math.round((640 * p.height) / p.width)} loading="lazy" decoding="async" />
                </a>
              </li>
            ))}
          </ul>
          <p className="sf-firstlook-more">
            <a className="sf-link" href="#stills">
              All screenshots
            </a>
          </p>
        </div>
      )}
    </Sheet>
  )
}
