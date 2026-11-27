"use client"

import { useCallback, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent } from "react"
import { Ext, Sheet } from "@/components/studio-file/sheet"
import { gallery } from "@/lib/gallery"

type Style = CSSProperties & Record<`--${string}`, string | number>

const EASE = "cubic-bezier(0.22, 0.8, 0.2, 1)"
/* The full-size image's clip reaches past its edges once it has landed, so its shadow shows. */
const OPEN_CLIP = "inset(-140px -140px -140px -140px round 3px)"

const moving = () => document.documentElement.dataset.motion === "on"

/** The transform and clip that make the full-size image sit exactly over a thumbnail's crop of it. */
function onto(thumb: DOMRect, full: DOMRect) {
  const s = Math.max(thumb.width / full.width, thumb.height / full.height)
  const ix = Math.max(0, (full.width - thumb.width / s) / 2)
  const iy = Math.max(0, (full.height - thumb.height / s) / 2)
  const dx = thumb.left + thumb.width / 2 - (full.left + full.width / 2)
  const dy = thumb.top + thumb.height / 2 - (full.top + full.height / 2)
  return { transform: `translate(${dx}px, ${dy}px) scale(${s})`, clipPath: `inset(${iy}px ${ix}px ${iy}px ${ix}px round ${4 / s}px)` }
}

const onScreen = (r: DOMRect | undefined): r is DOMRect => !!r && r.width > 0 && r.bottom > 0 && r.top < window.innerHeight

/*
  § 4: screenshots from every game, grouped by game. Any one opens full size
  in a viewer (native <dialog>) that steps through all of them: arrow
  buttons, arrow keys, and a swipe that follows the finger. The photo grows
  out of its thumbnail and shrinks back into it on close; Esc or a click
  outside closes it, and focus goes back to the photo's thumbnail.
*/
export function PhotosSheet() {
  const all = useMemo(() => gallery.flatMap((g) => g.photos.map((p, i) => ({ ...p, game: g.title, n: i + 1, of: g.photos.length }))), [])
  const dialogRef = useRef<HTMLDialogElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const thumbs = useRef<(HTMLButtonElement | null)[]>([])
  const shown = useRef<number | null>(null)
  const turn = useRef<0 | 1 | -1>(0)
  const closing = useRef(false)
  const drag = useRef<{ id: number; x: number; y: number; t: number; dx: number; on: boolean } | null>(null)
  const [index, setIndex] = useState<number | null>(null)

  const step = useCallback(
    (dir: 1 | -1) => {
      if (closing.current) return
      turn.current = dir
      setIndex((cur) => (cur === null ? cur : (cur + dir + all.length) % all.length))
    },
    [all.length],
  )

  /* Opening, and every change of photo: grow out of the thumbnail the first time, slide in after that. */
  useLayoutEffect(() => {
    const d = dialogRef.current
    const img = imgRef.current
    if (index === null || !d || !img) return
    shown.current = index
    const first = !d.open
    if (first) {
      d.showModal()
      document.documentElement.classList.add("sf-locked")
    }
    // The neighbours load in the background, so stepping shows them at once.
    for (const j of [index + 1, index - 1]) {
      const pre = new Image()
      pre.decoding = "async"
      pre.src = all[(j + all.length) % all.length].src
    }
    const dir = turn.current
    turn.current = 0
    if (!moving()) return
    if (first) {
      const from = thumbs.current[index]?.querySelector("img")?.getBoundingClientRect()
      const to = img.getBoundingClientRect()
      if (onScreen(from) && to.width > 0) img.animate([onto(from, to), { transform: "none", clipPath: OPEN_CLIP }], { duration: 560, easing: EASE })
      else img.animate([{ opacity: 0, transform: "scale(0.97)" }, { opacity: 1, transform: "none" }], { duration: 320, easing: EASE })
    } else if (dir) {
      img.animate([{ opacity: 0, transform: `translateX(${dir * 6}%)` }, { opacity: 1, transform: "none" }], { duration: 380, easing: EASE })
    }
  }, [index, all])

  /* Closing shrinks the photo back into its thumbnail, bringing that into view behind the viewer first. */
  const close = useCallback(() => {
    const d = dialogRef.current
    const img = imgRef.current
    const i = shown.current
    if (!d?.open || closing.current) return
    if (!moving() || !img || i === null) {
      d.close()
      return
    }
    closing.current = true
    // Closing in the middle of a step or the opening starts from where the photo rests.
    img.getAnimations().forEach((a) => a.cancel())
    const thumb = thumbs.current[i]
    if (thumb) {
      const r = thumb.getBoundingClientRect()
      const strip = document.querySelector(".sf-strip")?.getBoundingClientRect().bottom ?? 0
      if (r.top < strip + 12 || r.bottom > window.innerHeight - 12) window.scrollBy({ top: r.top + r.height / 2 - (strip + window.innerHeight) / 2, behavior: "instant" })
    }
    const from = thumb?.querySelector("img")?.getBoundingClientRect()
    d.classList.add("is-closing")
    const anim = onScreen(from)
      ? img.animate([{ transform: "none", clipPath: OPEN_CLIP }, onto(from, img.getBoundingClientRect())], { duration: 440, easing: "cubic-bezier(0.4, 0, 0.2, 1)", fill: "forwards" })
      : img.animate([{ opacity: 1 }, { opacity: 0, transform: "scale(0.97)" }], { duration: 260, easing: "ease", fill: "forwards" })
    const done = () => d.open && d.close()
    anim.finished.then(done, done)
  }, [])

  const onClose = () => {
    const i = shown.current
    shown.current = null
    closing.current = false
    drag.current = null
    dialogRef.current?.classList.remove("is-closing")
    document.documentElement.classList.remove("sf-locked")
    setIndex(null)
    if (i !== null) thumbs.current[i]?.focus({ preventScroll: true })
  }

  /* On touch screens the photo follows the finger; let go past a short distance (or flick) to step. */
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" || closing.current) return
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp, dx: 0, on: false }
  }
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const g = drag.current
    if (!g || g.id !== e.pointerId) return
    const dx = e.clientX - g.x
    if (!g.on) {
      if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(e.clientY - g.y)) return
      g.on = true
      e.currentTarget.setPointerCapture(e.pointerId)
    }
    g.dx = dx
    const img = imgRef.current
    if (img && moving()) {
      img.style.transform = `translateX(${dx}px)`
      img.style.opacity = String(1 - Math.min(0.45, Math.abs(dx) / window.innerWidth))
    }
  }
  const onPointerEnd = (e: PointerEvent<HTMLDivElement>) => {
    const g = drag.current
    drag.current = null
    if (!g || g.id !== e.pointerId || !g.on) return
    const img = imgRef.current
    const at = { transform: `translateX(${g.dx}px)`, opacity: img?.style.opacity || "1" }
    if (img) {
      img.style.transform = ""
      img.style.opacity = ""
    }
    const flick = Math.abs(g.dx) / Math.max(1, e.timeStamp - g.t) > 0.45 && Math.abs(g.dx) > 24
    if (e.type === "pointerup" && (Math.abs(g.dx) > 64 || flick)) {
      const dir = g.dx < 0 ? 1 : -1
      if (img && moving()) img.animate([at, { transform: `translateX(${-dir * 35}%)`, opacity: 0 }], { duration: 170, easing: "ease-in", fill: "forwards" }).finished.then(() => step(dir), () => {})
      else step(dir)
    } else if (img && moving()) {
      img.animate([at, { transform: "none", opacity: 1 }], { duration: 300, easing: EASE })
    }
  }

  const current = index === null ? null : all[index]
  let flat = 0

  return (
    <Sheet id="stills">
      {gallery.map((g) => (
        <section key={g.slug} className="sf-shots" aria-labelledby={`shots-${g.slug}`}>
          <header className="sf-shots-head">
            <h3 id={`shots-${g.slug}`}>{g.title}</h3>
            <p>
              {g.year} · {g.photos.length} screenshots
              {g.link && (
                <>
                  {" · "}
                  <Ext href={g.link}>Store page</Ext>
                </>
              )}
            </p>
          </header>
          <ul className="sf-thumbs">
            {g.photos.map((p) => {
              const i = flat++
              return (
                <li key={p.src}>
                  <button
                    type="button"
                    className="sf-thumb"
                    ref={(el) => {
                      thumbs.current[i] = el
                    }}
                    onClick={() => {
                      turn.current = 0
                      setIndex(i)
                    }}
                    aria-label={`View full size: ${p.alt}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.small} alt="" width={640} height={Math.round((640 * p.height) / p.width)} loading="lazy" decoding="async" />
                  </button>
                </li>
              )
            })}
          </ul>
        </section>
      ))}

      <dialog
        ref={dialogRef}
        className="sf-lightbox"
        aria-label={current ? `${current.game}: ${current.alt}. Screenshot ${current.n} of ${current.of}` : "Screenshot"}
        onClose={onClose}
        onCancel={(e) => {
          if (e.cancelable && moving()) {
            e.preventDefault()
            close()
          }
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault()
            step(1)
          } else if (e.key === "ArrowLeft") {
            e.preventDefault()
            step(-1)
          }
        }}
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        {current && (
          <div
            className="sf-lightbox-inner"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerEnd}
            onPointerCancel={onPointerEnd}
            onClick={(e) => !(e.target as HTMLElement).closest("img, button, p") && close()}
          >
            <div className="sf-lightbox-bar">
              <p>
                {current.game} · {current.n} / {current.of}
              </p>
              <button type="button" className="sf-lightbox-btn" onClick={close} aria-label="Close">
                Close
              </button>
            </div>
            <div className="sf-lightbox-stage">
              <button type="button" className="sf-lightbox-btn sf-lightbox-prev" onClick={() => step(-1)} aria-label="Previous screenshot">
                ←
              </button>
              <figure className="sf-lightbox-shot" style={{ "--ar": `${current.width} / ${current.height}` } as Style}>
                {/* The thumbnail shows underneath while the full size loads. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  key={current.src}
                  ref={imgRef}
                  src={current.src}
                  alt={current.alt}
                  width={current.width}
                  height={current.height}
                  decoding="async"
                  style={{ backgroundImage: `url("${current.small}")` }}
                />
              </figure>
              <button type="button" className="sf-lightbox-btn sf-lightbox-next" onClick={() => step(1)} aria-label="Next screenshot">
                →
              </button>
            </div>
          </div>
        )}
      </dialog>
    </Sheet>
  )
}
