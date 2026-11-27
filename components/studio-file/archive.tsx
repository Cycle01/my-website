import { Ext, Sheet } from "@/components/studio-file/sheet"
import { archive, sizeOf } from "@/lib/studio-file"

/** § 5: small projects made for fun. Each picture opens the clip. */
export function ArchiveSheet() {
  return (
    <Sheet id="archive">
      <p className="sf-intro">{archive.intro}</p>
      <ul className="sf-clips">
        {archive.tapes.map((t) => {
          const { width, height } = sizeOf(t.image ?? "")
          return (
            <li key={t.title}>
              <a className="sf-clip-art" href={t.clip.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
                {t.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={t.image} alt="" width={width} height={height} loading="lazy" decoding="async" />
                ) : (
                  <span className="sf-clip-blank">Clip on {t.clip.source}</span>
                )}
              </a>
              <h3>{t.title}</h3>
              <p>{t.description}</p>
              {t.note && <p className="sf-withdrawn">{t.note}</p>}
              <p className="sf-tags">{t.tags.join(" · ")}</p>
              <p>
                <Ext href={t.clip.url}>Watch on {t.clip.source}</Ext>
              </p>
            </li>
          )
        })}
      </ul>
    </Sheet>
  )
}
