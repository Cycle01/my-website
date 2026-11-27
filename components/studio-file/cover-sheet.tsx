import { Contents } from "@/components/studio-file/folder"
import { PopUp } from "@/components/studio-file/popup"
import { Ext } from "@/components/studio-file/sheet"
import { links } from "@/lib/studio-file"

/** The first page: the pop-up intro, who the studio is, and what's in the file. */
export function CoverSheet() {
  return (
    <section id="top" className="sf-sheet sf-cover" aria-labelledby="cover-title">
      <span id="home" className="sf-anchor" aria-hidden="true" />
      <div className="sf-inner">
        <div className="sf-hero">
          <PopUp className="sf-hero-stage" />

          <div className="sf-hero-text">
            <h1 id="cover-title" className="sf-hero-title">
              <span className="sf-sr">Cycle&apos;s Studios: </span>
              Built from passion, made by one person.
            </h1>
            <p className="sf-hero-intro">
              Cycle&apos;s Studios is a one-person game studio run by me (Bogdan). I design, code, and come up with every idea behind the games myself, almost all of
              them in Unreal Engine 5.
            </p>
            <p className="sf-actions">
              <a className="sf-btn" href="#games">
                See the games
              </a>
              <a className="sf-btn sf-btn-quiet" href="#now">
                Now building
              </a>
              <Ext href={links.itch} className="sf-hero-itch">
                itch.io
              </Ext>
            </p>
          </div>
        </div>

        <Contents className="sf-cover-contents" />
      </div>
    </section>
  )
}
