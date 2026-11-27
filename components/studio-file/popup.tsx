import { FIGURE_PATH, FIGURE_VIEWBOX } from "@/components/studio-file/figure-mark"

/* Thickness of the die-cut card: a stack of slightly offset copies of the figure. */
const LAYERS = 9

/**
 * The intro: the studio's figure as a die-cut card on a sheet of paper, seen
 * in perspective like a pop-up book. When the page opens it folds up out of
 * the hole it was cut from, settles, and casts its shadow; the view turns
 * slowly, and a little with the mouse. Decorative: the page says it all in text.
 */
export function PopUp({ className = "" }: { className?: string }) {
  return (
    <div className={`sf-popup ${className}`} aria-hidden="true">
      <div className="sf-pop-world">
        <div className="sf-pop-spin">
          <div className="sf-pop-sheet" />
          <svg className="sf-pop-hole" viewBox={FIGURE_VIEWBOX} focusable="false">
            <path d={FIGURE_PATH} />
          </svg>
          <div className="sf-pop-shadow">
            <svg viewBox={FIGURE_VIEWBOX} focusable="false">
              <path d={FIGURE_PATH} />
            </svg>
          </div>
          <p className="sf-pop-name">
            Cycle&apos;s Studios
            <small>Cycle01</small>
          </p>
          <span className="sf-pop-hinge" />
          <div className="sf-pop-figure">
            {Array.from({ length: LAYERS }, (_, i) => (
              <svg key={i} className="sf-pop-layer" style={{ ["--z" as string]: i }} viewBox={FIGURE_VIEWBOX} focusable="false">
                <path d={FIGURE_PATH} />
              </svg>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
