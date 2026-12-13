"use client"

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react"

type Style = CSSProperties & Record<`--${string}`, string | number>

/** Wide enough for the live app to run inside the phone on the page. */
const WIDE = "(min-width: 760px)"

function useWide() {
  const [wide, setWide] = useState<boolean | null>(null)
  useEffect(() => {
    const mq = window.matchMedia(WIDE)
    const set = () => setWide(mq.matches)
    set()
    mq.addEventListener("change", set)
    return () => mq.removeEventListener("change", set)
  }, [])
  return wide
}

/*
  An iPhone with the real app inside. On a computer it runs the live app (an
  iframe at the size of an iPhone screen, its header just under the island),
  and the flag on its side starts it again from the top. On a phone, the page
  can't hold another phone's worth of app, so the screen shows a still and
  "Try it live" opens the app itself, full size.
*/
export function LivePhone({
  live,
  liveTitle,
  still,
}: {
  live: string
  liveTitle: string
  still: { src: string; alt: string }
}) {
  const wide = useWide()
  const [on, setOn] = useState(false)
  const [ready, setReady] = useState(false)
  const [run, setRun] = useState(0)

  // On a computer the live app loads straight away.
  useEffect(() => {
    if (wide) setOn(true)
  }, [wide])

  const restart = () => {
    if (!on) {
      setOn(true)
      return
    }
    setReady(false)
    setRun((n) => n + 1)
  }

  return (
    <figure className={`sf-device-wrap is-live${ready ? " is-ready" : ""}`}>
      <div className="sf-device-row">
        <div className="sf-iphone">
          <span className="sf-iphone-key is-action" aria-hidden="true" />
          <span className="sf-iphone-key is-up" aria-hidden="true" />
          <span className="sf-iphone-key is-down" aria-hidden="true" />
          <span className="sf-iphone-key is-power" aria-hidden="true" />
          <div className="sf-iphone-screen">
            <span className="sf-iphone-island" aria-hidden="true" />
            <div className="sf-iphone-view">
              {/* What shows before the app loads, and on phones: a still of its first screen. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="sf-iphone-still" src={still.src} alt={ready ? "" : still.alt} width={390} height={826} />
              {on && (
                <iframe
                  key={run}
                  className={`sf-iphone-frame${ready ? " is-ready" : ""}`}
                  src={live}
                  title={liveTitle}
                  loading="lazy"
                  sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-forms allow-modals"
                  referrerPolicy="strict-origin-when-cross-origin"
                  onLoad={() => setReady(true)}
                />
              )}
              <a className="sf-iphone-try" href={live} target="_blank" rel="noopener noreferrer">
                <span className="sf-live-dot" aria-hidden="true" />
                Try it live
                <span aria-hidden="true">↗</span>
                <span className="sf-sr"> (opens in a new tab)</span>
              </a>
            </div>
            <span className="sf-iphone-home" aria-hidden="true" />
          </div>
        </div>

        <p className="sf-flags sf-flags-live">
          <button type="button" className="sf-flag is-live" aria-pressed={on} onClick={restart} title={on ? "Start the app again" : undefined}>
            <span className="sf-live-dot" aria-hidden="true" />
            Try it live
          </button>
        </p>
      </div>
      <figcaption>The real app, running live. Click around.</figcaption>
    </figure>
  )
}

export interface GameShot {
  src: string
  alt: string
  caption: string
  label: string
}

/*
  An Android phone (Fling It is on Google Play) with the game's screens in it.
  The flags on its side, or a swipe across the screen, slide to the next one.
*/
export function GamePhone({ shots }: { shots: GameShot[] }) {
  const [at, setAt] = useState(0)
  const drag = useRef<{ id: number; x: number; dx: number } | null>(null)
  const track = useRef<HTMLDivElement>(null)

  const go = (n: number) => setAt((n + shots.length) % shots.length)

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return
    drag.current = { id: e.pointerId, x: e.clientX, dx: 0 }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId || !track.current) return
    d.dx = e.clientX - d.x
    track.current.style.setProperty("--drag", `${d.dx}px`)
    track.current.classList.add("is-dragging")
  }
  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    drag.current = null
    if (track.current) {
      track.current.classList.remove("is-dragging")
      track.current.style.setProperty("--drag", "0px")
    }
    if (Math.abs(d.dx) > 36) go(at + (d.dx < 0 ? 1 : -1))
  }

  return (
    <figure className="sf-device-wrap is-game">
      <div className="sf-device-row">
        <div className="sf-android">
          <span className="sf-android-key is-power" aria-hidden="true" />
          <span className="sf-android-key is-volume" aria-hidden="true" />
          <span className="sf-android-speaker" aria-hidden="true" />
          <span className="sf-android-cam" aria-hidden="true" />
          <div
            className="sf-android-screen"
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
          >
            <div className="sf-android-track" ref={track} style={{ "--at": at } as Style}>
              {shots.map((s, n) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={s.src}
                  src={s.src}
                  alt={s.alt}
                  aria-hidden={n !== at}
                  width={720}
                  height={1280}
                  draggable={false}
                  loading={n === 0 ? "eager" : "lazy"}
                  decoding="async"
                />
              ))}
            </div>
          </div>
          <span className="sf-android-speaker is-bottom" aria-hidden="true" />
        </div>

        <ul className="sf-flags" aria-label="Screens">
          {shots.map((s, n) => (
            <li key={s.src}>
              <button type="button" className="sf-flag" aria-pressed={n === at} onClick={() => go(n)}>
                {s.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <figcaption aria-live="polite">{shots[at].caption}</figcaption>
    </figure>
  )
}
