"use client"

import { useEffect } from "react"

/** A CSS-style cubic-bezier easing curve. */
function bezier(x1: number, y1: number, x2: number, y2: number) {
  const at = (a: number, b: number, t: number) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3
  return (p: number) => {
    if (p <= 0) return 0
    if (p >= 1) return 1
    let lo = 0
    let hi = 1
    let t = p
    for (let i = 0; i < 24; i++) {
      t = (lo + hi) / 2
      if (at(x1, x2, t) < p) lo = t
      else hi = t
    }
    return at(y1, y2, t)
  }
}

const clamp01 = (n: number) => Math.min(1, Math.max(0, n))

/*
  Small behaviour on top of the static pages. Renders nothing.

  - the divider tabs: marks the section you are reading, and keeps its tab in
    view in the strip;
  - jumping to a section (a tab, the contents, any # link) glides there, and
    the destination's tab rises as soon as you click;
  - the opening: the cover stays put while the first page slides over it; the
    pop-up figure lies down in its sheet once it's out of sight, and stands up
    again when you come back to the top;
  - the intro: the pop-up figure turns a little toward the mouse.
*/
export function FolderController() {
  useEffect(() => {
    const html = document.documentElement
    const root = document.querySelector<HTMLElement>(".sf")
    if (!root) return
    const motion = html.dataset.motion === "on"
    const cleanups: (() => void)[] = []
    const on = <K extends keyof WindowEventMap>(type: K, fn: (e: WindowEventMap[K]) => void, opts?: AddEventListenerOptions) => {
      window.addEventListener(type, fn, opts)
      cleanups.push(() => window.removeEventListener(type, fn, opts))
    }

    /* ── Which section is being read ──────────────────────────────────────── */
    const navLinks = Array.from(root.querySelectorAll<HTMLAnchorElement>("a[data-nav]"))
    const sheets = Array.from(root.querySelectorAll<HTMLElement>("section.sf-sheet[id]"))
    const stripEl = root.querySelector<HTMLElement>(".sf-strip")
    const strip = stripEl?.querySelector<HTMLElement>("ol") ?? null
    let current: string | null = null
    let held: string | null = null // while gliding to a section, its tab stays marked
    const mark = (active: string) => {
      if (active === current) return
      current = active
      navLinks.forEach((a) => (a.dataset.nav === active ? a.setAttribute("aria-current", "location") : a.removeAttribute("aria-current")))
      const tab = strip?.querySelector<HTMLElement>(`a[data-nav="${active}"]`)
      if (strip && tab && strip.scrollWidth > strip.clientWidth) {
        const left = tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2
        strip.scrollTo({ left, behavior: motion ? "smooth" : "auto" })
      }
    }
    const track = () => {
      if (held !== null) return
      const line = window.innerHeight * 0.38
      let active = ""
      for (const s of sheets) if (s.getBoundingClientRect().top <= line) active = s.id
      mark(active === "top" ? "" : active)
    }

    /* ── The opening ─────────────────────────────────────────────────────── */
    const cover = root.querySelector<HTMLElement>(".sf-cover")
    const opening = cover?.parentElement?.classList.contains("sf-opening") ? cover.parentElement : null
    const firstPage = opening?.querySelector<HTMLElement>(":scope > section.sf-sheet:not(.sf-cover)") ?? null
    const popup = root.querySelector<HTMLElement>(".sf-popup")
    const world = popup?.querySelector<HTMLElement>(".sf-pop-world") ?? null
    const pinned = motion && !!(cover && opening && firstPage)
    if (pinned && cover) {
      // The cover's height decides where it stops (see .sf-cover in the stylesheet).
      const size = () => cover.style.setProperty("--cover-h", `${cover.offsetHeight}px`)
      size()
      const ro = new ResizeObserver(size)
      ro.observe(cover)
      cleanups.push(() => ro.disconnect())
    }
    let wasNear = true
    let folded = false
    const opened = () => {
      if (!pinned || !cover || !opening || !firstPage || !popup) return
      const vh = window.innerHeight
      const near = opening.getBoundingClientRect().bottom > -vh * 0.5
      if (!near && !wasNear) return
      wasNear = near
      // How far the first page has slid over the cover (0 to 1); the cover darkens under it.
      const over = clamp01((vh - firstPage.getBoundingClientRect().top) / vh)
      cover.style.setProperty("--shade", over.toFixed(3))
      // Covered, or scrolled away, the figure lies down in its sheet and the slow turn rests;
      // back at the top, it stands up again.
      const r = popup.getBoundingClientRect()
      const top = stripEl?.getBoundingClientRect().bottom ?? 0
      const gone = !near || over >= 0.98 || r.bottom < top + r.height * 0.3
      const back = over < 0.5 && r.top > top - r.height * 0.2
      if (!folded && gone) folded = true
      else if (folded && back) folded = false
      else return
      popup.classList.toggle("is-folded", folded)
    }

    let raf = 0
    const update = () => {
      raf = 0
      track()
      opened()
    }
    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(update)
    }
    update()
    on("scroll", schedule, { passive: true })
    on("resize", schedule)
    cleanups.push(() => window.cancelAnimationFrame(raf))

    /* ── Jumping to a section glides there ─────────────────────────────────── */
    const ease = bezier(0.3, 0, 0.12, 1)
    let glide = 0
    const stop = () => {
      if (!glide) return
      window.cancelAnimationFrame(glide)
      glide = 0
      held = null
      schedule()
    }
    const glideTo = (y: number, done: () => void) => {
      const from = window.scrollY
      const dist = y - from
      if (!motion || Math.abs(dist) < 2) {
        window.scrollTo({ top: y, behavior: "instant" })
        done()
        return
      }
      const ms = Math.min(1050, 420 + Math.sqrt(Math.abs(dist)) * 5)
      const t0 = performance.now()
      const frame = (now: number) => {
        const p = Math.min(1, (now - t0) / ms)
        window.scrollTo({ top: from + dist * ease(p), behavior: "instant" })
        if (p < 1) glide = window.requestAnimationFrame(frame)
        else {
          glide = 0
          done()
        }
      }
      glide = window.requestAnimationFrame(frame)
    }
    // The page a link lands on: the section itself, or the one an old alias anchor stands before.
    const pageOf = (el: HTMLElement) => {
      let n: Element | null = el.closest("section.sf-sheet[id]")
      if (!n && el.classList.contains("sf-anchor")) {
        n = el.nextElementSibling
        while (n && !n.matches("section.sf-sheet[id]")) n = n.nextElementSibling
      }
      return n as HTMLElement | null
    }
    const destination = (el: HTMLElement) => {
      if (cover?.contains(el)) return 0
      const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      return Math.max(0, Math.min(max, el.getBoundingClientRect().top + window.scrollY - margin))
    }
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="#"]')
      if (!a || !root.contains(a)) return
      const id = decodeURIComponent(a.hash.slice(1))
      const el = id ? document.getElementById(id) : null
      if (!el) return
      e.preventDefault()
      stop()
      const page = pageOf(el)
      held = !page || page.id === "top" ? "" : page.id
      mark(held)
      glideTo(destination(el), () => {
        held = null
        if (location.hash !== `#${id}`) history.pushState(null, "", `#${id}`)
        // Like a jump link: reading, and the Tab key, carry on from the page you landed on.
        const heading = el === page || el.classList.contains("sf-anchor") ? page?.querySelector<HTMLElement>("h1, h2") : el
        if (heading) {
          if (!heading.hasAttribute("tabindex") && !heading.matches("a, button, input, textarea, select")) heading.setAttribute("tabindex", "-1")
          heading.focus({ preventScroll: true })
        }
        schedule()
      })
    }
    document.addEventListener("click", onClick)
    cleanups.push(() => document.removeEventListener("click", onClick))
    // Any scrolling of your own takes over from a glide.
    for (const type of ["wheel", "touchstart", "pointerdown", "keydown"] as const) on(type, stop, { passive: true })
    cleanups.push(() => window.cancelAnimationFrame(glide))

    /* ── Keyboard focus never lands on the cover while it is held under the first page ── */
    if (pinned && cover && opening && firstPage) {
      const onFocus = (e: FocusEvent) => {
        const el = e.target as HTMLElement
        if (!cover.contains(el)) return
        const shift = cover.getBoundingClientRect().top - opening.getBoundingClientRect().top
        if (shift < 1) return
        const r = el.getBoundingClientRect()
        const top = stripEl?.getBoundingClientRect().bottom ?? 0
        const edge = firstPage.getBoundingClientRect().top
        let y = window.scrollY
        // Under the first page: slide the page back down, off it.
        if (r.bottom + 24 > edge) y -= r.bottom + 24 - edge
        // Higher up the cover, under the strip: let the cover scroll back into place.
        if (r.top < top + 8) y = Math.min(y, r.top + window.scrollY - shift - window.innerHeight * 0.4)
        if (y !== window.scrollY) window.scrollTo({ top: Math.max(0, y), behavior: "instant" })
      }
      document.addEventListener("focusin", onFocus)
      cleanups.push(() => document.removeEventListener("focusin", onFocus))
    }

    /* ── The pop-up turns a little toward the mouse ─────────────────────────── */
    if (world && motion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      let praf = 0
      let px = 0
      let py = 0
      const apply = () => {
        praf = 0
        world.style.setProperty("--tx", px.toFixed(3))
        world.style.setProperty("--ty", py.toFixed(3))
      }
      on(
        "pointermove",
        (e) => {
          if (window.scrollY > window.innerHeight) return
          px = e.clientX / window.innerWidth - 0.5
          py = e.clientY / window.innerHeight - 0.5
          if (!praf) praf = window.requestAnimationFrame(apply)
        },
        { passive: true },
      )
      // When the mouse leaves the window, the figure turns back to rest.
      const onOut = (e: MouseEvent) => {
        if (e.relatedTarget) return
        px = 0
        py = 0
        if (!praf) praf = window.requestAnimationFrame(apply)
      }
      document.addEventListener("mouseout", onOut)
      cleanups.push(() => {
        document.removeEventListener("mouseout", onOut)
        window.cancelAnimationFrame(praf)
      })
    }

    return () => cleanups.forEach((fn) => fn())
  }, [])

  return null
}
