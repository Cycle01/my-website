import { GoldFlakes, GoldMoon, InkPlum, PaperCutLantern, Seal } from "@/components/studio-file/mom-art"
import { Sheet } from "@/components/studio-file/sheet"
import { forMom } from "@/lib/studio-file"

/** § 10: for Mom, on a sheet of gold-flecked rice paper. */
export function ForMomSheet() {
  return (
    <Sheet id="for-mom" paper="rice" decor={<GoldFlakes />}>
      <div className="sf-mom">
        <div className="sf-mom-art" aria-hidden="true">
          <GoldMoon />
          <InkPlum />
          <PaperCutLantern id="sf-lantern-home" glyph="家" className="sf-lantern-a" />
          <PaperCutLantern id="sf-lantern-peace" glyph="安" className="sf-lantern-b" />
        </div>

        <div className="sf-mom-poem">
          <p className="sf-mom-verse sf-brush" lang="zh-Hans">
            {forMom.poem.map((line, i) => (
              <span key={line}>
                {line}
                {i < forMom.poem.length - 1 && <span className="sf-sr">，</span>}
              </span>
            ))}
          </p>
          <p className="sf-mom-poet sf-brush" lang="zh-Hans">
            苏轼
          </p>
          <Seal text="平安" />
        </div>

        <div className="sf-mom-text">
          <blockquote className="sf-mom-quote">
            <p>&ldquo;{forMom.translation}&rdquo;</p>
            <footer>{forMom.poet}</footer>
          </blockquote>
          {forMom.text.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <p className="sf-mom-sign">
            <span className="sf-brush" lang="zh-Hans">
              {forMom.signoff.zh}
            </span>
            <span>{forMom.signoff.en}</span>
          </p>
        </div>
      </div>
    </Sheet>
  )
}
