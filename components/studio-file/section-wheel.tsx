"use client"

import { useEffect, useRef, useState, type CSSProperties } from "react"
import { sections } from "@/lib/studio-file"

type Style = CSSProperties & Record<`--${string}`, string | number>

const N = sections.length
/** Each section's share of the disc, in degrees. */
const A = 360 / N
/** The disc rises BAND px above the bottom edge in the middle of the screen, and EDGE px at its sides. */
const BAND = 84
const EDGE = 30
const PHONE = "(max-width: 759px)"

const mod = (a: number, n: number) => ((a % n) + n) % n
const pad = (i: number) => String(i + 1).padStart(2, "0")
const dekOf = (i: number) => (sections[i].id === "for-mom" ? "A page for my mom" : sections[i].dek)

/** The radius that keeps the same curve on every phone width. */
const radiusFor = (width: number) => {
  const w = width / 2
  const d = BAND - EDGE
  return Math.round((w * w + d * d) / (2 * d))
}

/** A small click under the thumb, where the phone allows it (Android, once the page has been tapped). */
function tick() {
  try {
    const nav = navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }
    if (nav.vibrate && (!nav.userActivation || nav.userActivation.hasBeenActive)) nav.vibrate(6)
  } catch {}
}

/** A damped spring from `from` to `to`, starting at velocity v (degrees per second). Returns a stop function. */
function spring(from: number, to: number, v: number, onStep: (x: number) => void, onDone: () => void) {
  const k = 120
  const c = 2 * Math.sqrt(k) * 0.8
  let x = from - to
  let vel = v
  let last = performance.now()
  let raf = requestAnimationFrame(function frame(now) {
    const dt = Math.min(0.034, (now - last) / 1000)
    last = now
    const steps = Math.max(1, Math.ceil(dt / 0.006))
    const h = dt / steps
    for (let i = 0; i < steps; i++) {
      vel += (-k * x - c * vel) * h
      x += vel * h
    }
    if (Math.abs(x) < 0.02 && Math.abs(vel) < 0.2) {
      raf = 0
      onStep(to)
      onDone()
      return
    }
    onStep(to + x)
    raf = requestAnimationFrame(frame)
  })
  return () => {
    if (raf) cancelAnimationFrame(raf)
    raf = 0
  }
}

/** The printed disc: one coloured wedge per section, its name along the rim, its number and ticks inside. */
function Disc({ R }: { R: number }) {
  const P = (a: number, r: number) => {
    const t = (a * Math.PI) / 180
    return `${(r * Math.sin(t)).toFixed(2)} ${(-r * Math.cos(t)).toFixed(2)}`
  }
  const r0 = R - 44
  const r1 = R - 3
  const rName = R - 29.5
  const rNo = R - 62
  return (
    <svg viewBox={`${-R} ${-R} ${2 * R} ${2 * R}`} aria-hidden="true" focusable="false">
      <defs>
        {sections.map((s, i) => {
          const a0 = i * A - A / 2
          const a1 = i * A + A / 2
          return (
            <g key={s.id}>
              <path id={`sf-wheel-name-${i}`} d={`M ${P(a0, rName)} A ${rName} ${rName} 0 0 1 ${P(a1, rName)}`} />
              <path id={`sf-wheel-no-${i}`} d={`M ${P(a0, rNo)} A ${rNo} ${rNo} 0 0 1 ${P(a1, rNo)}`} />
            </g>
          )
        })}
      </defs>
      {sections.map((s, i) => {
        const a0 = i * A - A / 2
        const a1 = i * A + A / 2
        return (
          <g key={s.id}>
            <path
              d={`M ${P(a0 + 0.35, r1)} A ${r1} ${r1} 0 0 1 ${P(a1 - 0.35, r1)} L ${P(a1 - 0.35, r0)} A ${r0} ${r0} 0 0 0 ${P(a0 + 0.35, r0)} Z`}
              fill={s.color}
            />
            <text className="sf-wheel-name" fill={s.ink}>
              <textPath href={`#sf-wheel-name-${i}`} startOffset="50%" textAnchor="middle">
                {s.tab}
              </textPath>
            </text>
            <text className="sf-wheel-no">
              <textPath href={`#sf-wheel-no-${i}`} startOffset="50%" textAnchor="middle">
                {pad(i)}
              </textPath>
            </text>
            {[1, 2, 3].map((q) => {
              const a = a0 + (q * A) / 4
              return <path key={q} d={`M ${P(a, R - 52)} L ${P(a, R - 48)}`} className="sf-wheel-tick" />
            })}
            <path d={`M ${P(a0, R - 56)} L ${P(a0, R - 46)}`} className="sf-wheel-tick is-major" />
          </g>
        )
      })}
      <circle r={R - 46} className="sf-wheel-ring" />
      <circle r={R - 1} className="sf-wheel-rim" />
    </svg>
  )
}

/*
  The section wheel, for phones: a paper wheel chart along the bottom edge,
  with every section printed around its rim. Turn it with a thumb (or flick
  it) and let go, and the page glides to the section in the window, exactly
  as if its tab had been tapped. While you scroll, it turns along with you,
  so the window always shows where you are. Tap a name to go there. With a
  keyboard it's a slider: arrow keys turn it a section at a time.
  Hidden above phone width, where the tab row has room.
*/
export function SectionWheel() {
  const [R, setR] = useState<number | null>(null)
  const rootRef = useRef<HTMLDivElement>(null)
  const discRef = useRef<HTMLDivElement>(null)
  const shadeRef = useRef<HTMLDivElement>(null)
  const nameRef = useRef<HTMLElement>(null)
  const dekRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const size = () => setR(radiusFor(window.innerWidth))
    size()
    window.addEventListener("resize", size)
    return () => window.removeEventListener("resize", size)
  }, [])

  useEffect(() => {
    const el = rootRef.current
    const disc = discRef.current
    const shade = shadeRef.current
    if (!R || !el || !disc || !shade) return
    const phone = window.matchMedia(PHONE)
    const motion = document.documentElement.dataset.motion === "on"
    const sheets = sections.map((s) => document.getElementById(s.id))
    const links = sections.map((s) => document.querySelector<HTMLAnchorElement>(`.sf-strip a[data-nav="${s.id}"]`))
    const cleanups: (() => void)[] = []
    const on = <K extends keyof WindowEventMap>(type: K, fn: (e: WindowEventMap[K]) => void, opts?: AddEventListenerOptions) => {
      window.addEventListener(type, fn, opts)
      cleanups.push(() => window.removeEventListener(type, fn, opts))
    }

    // The disc darkens toward the screen's sides, so the window reads as the place to look.
    const w = window.innerWidth
    const l = ((R - w / 2) / (2 * R)) * 100
    shade.style.background = `linear-gradient(90deg, var(--wheel-shade) ${l}%, transparent ${l + 13}%, transparent ${100 - l - 13}%, var(--wheel-shade) ${100 - l}%)`

    /* ── Where the page is ── */
    let margins = sheets.map((s) => (s ? parseFloat(getComputedStyle(s).scrollMarginTop) || 0 : 0))
    const targets = () => sheets.map((s, i) => (s ? s.getBoundingClientRect().top + window.scrollY - margins[i] : 0))
    // The section being read, with a fraction: 2.5 is halfway through the third. The cover is below 0.
    const progress = () => {
      const t = targets()
      const y = window.scrollY + 1
      if (y < t[0]) return -1 + y / Math.max(1, t[0])
      const max = document.documentElement.scrollHeight - window.innerHeight
      for (let i = N - 1; i >= 0; i--) {
        if (y >= t[i]) {
          const end = i + 1 < N ? t[i + 1] : Math.max(t[i] + 1, max)
          // The last section only turns partway, so the disc never comes round to the first one.
          return i + (i + 1 < N ? 1 : 0.4) * Math.min(1, (y - t[i]) / Math.max(1, end - t[i]))
        }
      }
      return 0
    }

    /* ── Turning the disc ── */
    let theta = 0
    let idx = -1
    let busy = false
    let stopAnim: (() => void) | null = null
    let hold: { i: number; until: number } | null = null
    const indexAt = (th: number) => mod(Math.round(-th / A), N)
    const set = (th: number) => {
      theta = th
      disc.style.transform = `rotate(${mod(th, 360).toFixed(3)}deg)`
      const i = indexAt(th)
      if (i === idx) return
      idx = i
      if (busy) tick()
      el.setAttribute("aria-valuenow", String(i + 1))
      el.setAttribute("aria-valuetext", sections[i].title)
      if (nameRef.current) nameRef.current.textContent = sections[i].title
      if (nameRef.current) nameRef.current.dataset.no = pad(i)
      if (dekRef.current) dekRef.current.textContent = dekOf(i)
    }

    // While you scroll, the disc turns with the page. After a jump, it waits at the destination until the page arrives.
    const follow = () => {
      if (busy || stopAnim || !phone.matches) return
      const p = progress()
      if (hold) {
        if (Math.abs(p - hold.i) > 0.02 && performance.now() < hold.until) return
        hold = null
      }
      set(-Math.max(0, p) * A)
    }
    let raf = 0
    const schedule = () => {
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0
          follow()
        })
    }
    on("scroll", schedule, { passive: true })
    cleanups.push(() => cancelAnimationFrame(raf))
    const onResize = () => {
      margins = sheets.map((s) => (s ? parseFloat(getComputedStyle(s).scrollMarginTop) || 0 : 0))
      schedule()
    }
    on("resize", onResize)
    phone.addEventListener("change", schedule)
    cleanups.push(() => phone.removeEventListener("change", schedule))
    // Scrolling of your own takes over from a jump.
    for (const type of ["wheel", "touchstart", "pointerdown", "keydown"] as const)
      on(
        type,
        (e) => {
          if (!el.contains(e.target as Node)) hold = null
        },
        { passive: true },
      )

    // Go to section i, the same way its tab does: a glide, the address, and focus on its heading.
    const go = (i: number) => {
      hold = { i, until: performance.now() + 1600 }
      const a = links[i]
      if (a) a.click()
      else sheets[i]?.scrollIntoView()
    }
    let hide = 0
    const settle = (to: number, v: number) => {
      const done = () => {
        stopAnim = null
        busy = false
        go(indexAt(to))
        window.clearTimeout(hide)
        hide = window.setTimeout(() => el.classList.remove("is-showing"), 900)
      }
      if (!motion) {
        set(to)
        done()
        return
      }
      stopAnim = spring(theta, to, v, set, done)
    }
    cleanups.push(() => {
      stopAnim?.()
      window.clearTimeout(hide)
    })

    /* ── The thumb ── */
    type Drag = { id: number; x: number; y: number; t: number; start: number; last: number; moved: number; samples: { t: number; v: number }[] }
    let drag: Drag | null = null
    const angle = (e: PointerEvent) => {
      const r = disc.getBoundingClientRect()
      return (Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2))) * 180) / Math.PI
    }
    const down = (e: PointerEvent) => {
      if (e.button > 0 || !(e.target as Element).closest(".sf-wheel-disc")) return
      // No focus or text selection from the thumb: focus belongs on the heading the wheel leads to.
      e.preventDefault()
      stopAnim?.()
      stopAnim = null
      busy = true
      hold = null
      el.setPointerCapture(e.pointerId)
      const a = angle(e)
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), start: a, last: a, moved: 0, samples: [{ t: performance.now(), v: theta }] }
      el.classList.add("is-held", "is-showing")
    }
    const move = (e: PointerEvent) => {
      if (!drag || drag.id !== e.pointerId) return
      const a = angle(e)
      const delta = mod(a - drag.last + 180, 360) - 180
      drag.last = a
      drag.moved = Math.max(drag.moved, Math.hypot(e.clientX - drag.x, e.clientY - drag.y))
      set(theta + delta)
      drag.samples.push({ t: performance.now(), v: theta })
      if (drag.samples.length > 12) drag.samples.shift()
    }
    const up = (e: PointerEvent) => {
      if (!drag || drag.id !== e.pointerId) return
      const d = drag
      drag = null
      el.classList.remove("is-held")
      if (e.type === "pointerup" && d.moved < 7 && performance.now() - d.t < 400) {
        // A tap: turn the name that was tapped into the window.
        const j = mod(Math.round((d.start - theta) / A), N)
        settle(theta + mod(-j * A - theta + 180, 360) - 180, 0)
        return
      }
      // A flick carries on a little, then the disc settles on the nearest section.
      const now = performance.now()
      const recent = d.samples.filter((s) => now - s.t < 90)
      const v = recent.length > 1 ? ((recent[recent.length - 1].v - recent[0].v) / Math.max(1, recent[recent.length - 1].t - recent[0].t)) * 1000 : 0
      settle(Math.round((theta + v * 0.22) / A) * A, v)
    }
    const key = (e: KeyboardEvent) => {
      const step = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -1 : 0
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault()
        go(idx)
        return
      }
      if (!step) return
      e.preventDefault()
      stopAnim?.()
      stopAnim = null
      busy = true
      el.classList.add("is-showing")
      settle(Math.round(theta / A) * A - step * A, 0)
    }
    el.addEventListener("pointerdown", down)
    el.addEventListener("pointermove", move)
    el.addEventListener("pointerup", up)
    el.addEventListener("pointercancel", up)
    el.addEventListener("keydown", key)
    cleanups.push(() => {
      el.removeEventListener("pointerdown", down)
      el.removeEventListener("pointermove", move)
      el.removeEventListener("pointerup", up)
      el.removeEventListener("pointercancel", up)
      el.removeEventListener("keydown", key)
    })

    follow()
    return () => cleanups.forEach((fn) => fn())
  }, [R])

  return (
    <div
      ref={rootRef}
      className="sf-wheel"
      style={R ? ({ "--wheel-r": `${R}px` } as Style) : undefined}
      role="slider"
      tabIndex={0}
      aria-label="Sections. Use the arrow keys to turn, Enter to go."
      aria-valuemin={1}
      aria-valuemax={N}
      aria-orientation="horizontal"
    >
      <p className="sf-wheel-cap" aria-hidden="true">
        <b ref={nameRef} />
        <span ref={dekRef} />
      </p>
      <div className="sf-wheel-lift">
        <div ref={discRef} className="sf-wheel-disc">
          {R && <Disc R={R} />}
        </div>
        <div ref={shadeRef} className="sf-wheel-shade" />
        <div className="sf-wheel-window" />
        <div className="sf-wheel-index" />
      </div>
    </div>
  )
}
