import { Print } from "@/components/studio-file/props"
import { Ext, Sheet } from "@/components/studio-file/sheet"
import { policyBySlug, policyHref } from "@/lib/privacy"
import { tools } from "@/lib/studio-file"
import type { Extension } from "@/lib/projects"

/* Screenshots from each extension's store listing. Tall popup shots sit side by side; wide ones stack. */
function Shots({ x }: { x: Extension }) {
  const wide = x.screenshots.some((s) => (s.width ?? 780) > (s.height ?? 1280))
  return (
    <div className={`sf-tool-shots${wide ? " is-wide" : ""}`}>
      {x.screenshots.map((s, i) => (
        <Print key={s.src} src={s.src} alt={s.alt} width={s.width ?? 780} height={s.height ?? 1280} rotate={i ? 1.2 : -1} caption={s.caption} />
      ))}
    </div>
  )
}

/** § 7: the Chrome extensions, one spec sheet each. */
export function ToolsSheet() {
  return (
    <Sheet id="tools">
      <p className="sf-intro">{tools.intro}</p>
      <div className="sf-tools">
        {tools.extensions.map((x, i) => (
          <article key={x.slug} className="sf-tool" aria-labelledby={`tool-${x.slug}`}>
            <div className="sf-tool-text">
              <p className="sf-label-sm">Chrome extension {String(i + 1).padStart(2, "0")}</p>
              <h3 id={`tool-${x.slug}`}>
                {x.icon && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img className="sf-tool-icon" src={x.icon} alt="" width={44} height={44} loading="lazy" decoding="async" />
                )}
                {x.name}
              </h3>
              <p className="sf-tool-tagline">{x.tagline}</p>
              <p>{x.description}</p>
              <ul className="sf-list">
                {x.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <p>
                <Ext href={x.link}>Get it on the Chrome Web Store</Ext>
                {policyBySlug(x.slug) && (
                  <>
                    {" · "}
                    <a className="sf-link" href={policyHref(x.slug)}>
                      Privacy policy
                    </a>
                  </>
                )}
              </p>
            </div>
            {x.screenshots.length > 0 && <Shots x={x} />}
          </article>
        ))}
      </div>
    </Sheet>
  )
}
