"use client"

import { useEffect, useRef, useState } from "react"

/*
  The phone mesh demo: a festival map at night, every dot a phone (or a small
  group of them) with the app open. Tap the map and a message starts at the
  nearest phone, then hops from phone to phone over Bluetooth while people walk
  around. A simplified model with time sped up, in English and Romanian.
*/

type Lang = "en" | "ro"
type Kind = "queue" | "sos" | "alert"

interface Lead {
  lead: string
  text: string
}

const T = {
  en: {
    brand: "Offline mesh",
    title: "Phones that pass the message on",
    lead: "When the network collapses at a big festival, phones with the app open talk straight to each other over Bluetooth. Tap the map to send a message and watch it hop through the crowd.",
    hint: "Tap the map to send. Hover a phone to see its links.",
    histT: "Phones reached at each hop",
    histA: "source",
    histB: (n: number) => `hop ${n}`,
    tipOpen: "App open",
    tipClosed: "App closed",
    tipSrc: "The message started here",
    tipHop: (h: number) => `Got the message at hop ${h}`,
    tipNo: "No message yet",
    tipNb: (n: number) => `${n} neighbour${n === 1 ? "" : "s"} in range`,
    canvas: "Festival map with phones as dots. Tap to send a message from the nearest phone.",
    msg: "Message",
    kinds: { queue: "Queue", sos: "SOS", alert: "Staff" } as Record<Kind, string>,
    ttl: (n: number) => `${n} hops max`,
    reached: "of open phones have the message",
    prog: (g: number, o: number, h: number) => `${g} of ${o} phones · ${h} hop${h === 1 ? "" : "s"} so far`,
    done: (h: number) => `Every open phone has it, in ${h} hops.`,
    ttlHit: (t: number) => `Hop limit of ${t} reached: the news stays local on purpose.`,
    stall: (l: number) => `${l} phones are out of reach for now. They get it when someone walks past.`,
    send: "Send again",
    reset: "New crowd",
    nOpen: "Phones with the app open",
    dots: (n: number) => `${n} dots`,
    range: "Bluetooth range",
    ranges: ["Short", "Medium", "Long"],
    pkTitle: "What actually travels",
    pkSize: "20 of 31 bytes",
    pkParts: ["Type", "Sender", "Number", "Hops left", "Message", "Check"],
    packets: {
      queue: { label: "Queue", body: "Stand 14 · long", text: "“Burger stand: 20+ min queue”, sent as stand 14 + level “long”." },
      sos: { label: "SOS", body: "Zone 2 · medical", text: "“Medical help needed at the Trap stage”, sent as zone 2 + topic “medical”." },
      alert: { label: "Staff alert", body: "Map · Gate B", text: "“Open the emergency map, use Gate B”. Signed by staff, sent in a few extra pieces." },
    } as Record<Kind, { label: string; body: string; text: string }>,
    zones: ["Main stage", "Trap stage", "Tent", "Food", "Water", "Entrance"],
    how: "How it works",
    plainTag: "In plain words",
    plainH: "Like passing a note down a stadium row",
    plain: [
      "At a packed festival the phone network is the first thing to break. Normally your message goes up to a tower and back down. Here there's no tower: your phone tells the phones around you, and they tell the phones next to them.",
      "In a few minutes the whole park knows. When someone walks from one stage to another, their phone brings the news to the people over there.",
    ],
    plainList: [
      { lead: "Nothing to set up.", text: "No Wi-Fi, no pairing, no account. Keep the app open and your phone helps on its own." },
      { lead: "Tiny, fixed messages.", text: "Like “long queue at the burgers” or “medical help at stage 2”, picked from a list. Nobody can type a fake message that causes panic." },
      { lead: "Staff alerts are stamped.", text: "Only organizers' phones can send evacuation alerts, so the crowd can't fake one." },
      { lead: "The catch:", text: "phones in pockets with the app closed don't pass anything on. They get the news the moment they open the app." },
    ] as Lead[],
    plainNote: "It works well from roughly a thousand people with the app open at the same time, in a crowd of hundreds of thousands.",
    techTag: "For builders",
    techH: "Messages ride inside Bluetooth “I'm here” signals",
    tech: [
      { lead: "Shout.", text: "Every open phone sends a Bluetooth Low Energy advertisement a few times a second, the same kind of signal earbuds use to say “I'm here”. We put a ~20-byte message inside it. No connection, no pairing." },
      { lead: "Listen.", text: "Every open phone scans for those advertisements and reads the message out of them." },
      { lead: "Repeat.", text: "A phone that hears something new starts advertising it too, with the hop count one lower. At zero it stops: queue news stays local (6 hops), staff alerts cross the park (16)." },
      { lead: "Ignore repeats.", text: "Each message carries a sender id and a number, so a phone drops what it already has, and stops repeating once ~3 neighbours have it, to keep the air clear." },
      { lead: "Carry.", text: "Phones keep what they heard. People walking around bring it to groups that were out of range." },
      { lead: "Trust.", text: "Crowd messages are codes from the festival list, shown in each person's language. Staff alerts carry a digital signature, sent in a few pieces." },
    ] as Lead[],
    techNote: "Stack: BLE advertising and scanning. Android: BluetoothLeAdvertiser and BluetoothLeScanner. iOS: CoreBluetooth, with the data in the device-name field. App open only.",
    chartH: "More open phones, much faster spread",
    rows: ["200 open", "500 open", "1,000 open", "2,000 open", "5,000 open"],
    min: (v: number) => `${v} min`,
    never: "not in 30 min",
    chartNote:
      "Time for an SOS to reach 90% of open phones. From a 30-minute simulation: 300,000 people on about 0.7 km², 30,000 with the app, 25 m Bluetooth range, crowds packed at the stages. Estimates, not field measurements.",
    foot: "The demo above is a simplified model: a dot stands for a group of phones, and time is sped up.",
  },
  ro: {
    brand: "Mesh offline",
    title: "Telefoane care duc mesajul mai departe",
    lead: "Când rețeaua cade la un festival mare, telefoanele cu aplicația deschisă vorbesc direct între ele prin Bluetooth. Atinge harta ca să trimiți un mesaj și urmărește-l cum sare prin mulțime.",
    hint: "Atinge harta ca să trimiți. Treci peste un telefon ca să-i vezi legăturile.",
    histT: "Câte telefoane au primit la fiecare salt",
    histA: "sursa",
    histB: (n: number) => `saltul ${n}`,
    tipOpen: "Aplicație deschisă",
    tipClosed: "Aplicație închisă",
    tipSrc: "Aici a pornit mesajul",
    tipHop: (h: number) => `A primit mesajul la saltul ${h}`,
    tipNo: "Nu are încă mesajul",
    tipNb: (n: number) => `${n} ${n === 1 ? "vecin" : "vecini"} în rază`,
    canvas: "Harta festivalului, cu telefoanele ca puncte. Atinge ca să trimiți un mesaj de la cel mai apropiat telefon.",
    msg: "Mesaj",
    kinds: { queue: "Coadă", sos: "SOS", alert: "Staff" } as Record<Kind, string>,
    ttl: (n: number) => `max. ${n} salturi`,
    reached: "din telefoanele deschise au mesajul",
    prog: (g: number, o: number, h: number) => `${g} din ${o} telefoane · ${h} ${h === 1 ? "salt" : "salturi"} până acum`,
    done: (h: number) => `Toate telefoanele deschise îl au, în ${h} salturi.`,
    ttlHit: (t: number) => `Limita de ${t} salturi a fost atinsă: vestea rămâne locală, intenționat.`,
    stall: (l: number) => `${l} telefoane sunt deocamdată prea departe. Îl primesc când trece cineva pe lângă ele.`,
    send: "Trimite din nou",
    reset: "Mulțime nouă",
    nOpen: "Telefoane cu aplicația deschisă",
    dots: (n: number) => `${n} puncte`,
    range: "Raza Bluetooth",
    ranges: ["Scurtă", "Medie", "Lungă"],
    pkTitle: "Ce circulă de fapt",
    pkSize: "20 din 31 de octeți",
    pkParts: ["Tip", "Expeditor", "Număr", "Salturi rămase", "Mesaj", "Control"],
    packets: {
      queue: { label: "Coadă", body: "Stand 14 · lungă", text: "„Burger: peste 20 de minute la coadă”, trimis ca stand 14 + nivel „lung”." },
      sos: { label: "SOS", body: "Zona 2 · medical", text: "„E nevoie de ajutor medical la Trap stage”, trimis ca zona 2 + subiect „medical”." },
      alert: { label: "Alertă staff", body: "Hartă · Poarta B", text: "„Deschide harta de urgență, folosește Poarta B”. Semnat de staff, trimis în câteva bucăți în plus." },
    } as Record<Kind, { label: string; body: string; text: string }>,
    zones: ["Scena principală", "Trap stage", "Cort", "Mâncare", "Apă", "Intrare"],
    how: "Cum funcționează",
    plainTag: "Pe scurt",
    plainH: "Ca un bilet dat din mână în mână pe un rând de stadion",
    plain: [
      "La un festival plin, rețeaua mobilă e primul lucru care cade. De obicei mesajul tău urcă la o antenă și coboară înapoi. Aici nu există antenă: telefonul tău le spune telefoanelor din jur, iar ele le spun celor de lângă ele.",
      "În câteva minute află tot parcul. Când cineva merge de la o scenă la alta, telefonul lui duce vestea la oamenii de acolo.",
    ],
    plainList: [
      { lead: "Nimic de configurat.", text: "Fără Wi-Fi, fără împerechere, fără cont. Ții aplicația deschisă și telefonul ajută singur." },
      { lead: "Mesaje mici și fixe.", text: "De exemplu „coadă lungă la burgeri” sau „ajutor medical la scena 2”, alese dintr-o listă. Nimeni nu poate scrie un mesaj fals care să creeze panică." },
      { lead: "Alertele staff sunt ștampilate.", text: "Doar telefoanele organizatorilor pot trimite alerte de evacuare, deci mulțimea nu poate falsifica una." },
      { lead: "Limita:", text: "telefoanele din buzunar, cu aplicația închisă, nu transmit nimic mai departe. Primesc vestea în clipa în care deschid aplicația." },
    ] as Lead[],
    plainNote: "Merge bine de la aproximativ o mie de oameni cu aplicația deschisă în același timp, dintr-o mulțime de sute de mii.",
    techTag: "Pentru dezvoltatori",
    techH: "Mesajele călătoresc în semnalele Bluetooth „sunt aici”",
    tech: [
      { lead: "Strigă.", text: "Fiecare telefon deschis trimite de câteva ori pe secundă un anunț Bluetooth Low Energy, același tip de semnal prin care căștile spun „sunt aici”. În el punem un mesaj de ~20 de octeți. Fără conexiune, fără împerechere." },
      { lead: "Ascultă.", text: "Fiecare telefon deschis caută aceste anunțuri și citește mesajul din ele." },
      { lead: "Repetă.", text: "Un telefon care aude ceva nou începe să-l anunțe și el, cu numărul de salturi scăzut cu unu. La zero se oprește: vestea despre cozi rămâne locală (6 salturi), alertele staff traversează parcul (16)." },
      { lead: "Ignoră dublurile.", text: "Fiecare mesaj are un id de expeditor și un număr, așa că telefonul aruncă ce are deja și nu mai repetă după ce ~3 vecini îl au, ca să nu aglomereze aerul." },
      { lead: "Duce.", text: "Telefoanele păstrează ce au auzit. Oamenii care merg prin parc îl duc la grupuri care erau prea departe." },
      { lead: "Încredere.", text: "Mesajele din mulțime sunt coduri din lista festivalului, afișate în limba fiecăruia. Alertele staff au semnătură digitală, trimisă în câteva bucăți." },
    ] as Lead[],
    techNote: "Tehnologie: anunțuri și scanare BLE. Android: BluetoothLeAdvertiser și BluetoothLeScanner. iOS: CoreBluetooth, cu datele în câmpul de nume al dispozitivului. Doar cu aplicația deschisă.",
    chartH: "Mai multe telefoane deschise, răspândire mult mai rapidă",
    rows: ["200 deschise", "500 deschise", "1.000 deschise", "2.000 deschise", "5.000 deschise"],
    min: (v: number) => `${String(v).replace(".", ",")} min`,
    never: "nu în 30 min",
    chartNote:
      "Timpul până când un SOS ajunge la 90% din telefoanele deschise. Dintr-o simulare de 30 de minute: 300.000 de oameni pe circa 0,7 km², 30.000 cu aplicația, raza Bluetooth 25 m, mulțimea strânsă la scene. Estimări, nu măsurători reale.",
    foot: "Demo-ul de mai sus e un model simplificat: un punct reprezintă un grup de telefoane, iar timpul e accelerat.",
  },
}

/* ── The model ──────────────────────────────────────────────────────────── */

const W = 1000
const H = 600
const ZONES = [
  { x: 720, y: 300, r: 150, w: 0.34 },
  { x: 240, y: 140, r: 95, w: 0.18 },
  { x: 280, y: 450, r: 80, w: 0.14 },
  { x: 500, y: 110, r: 60, w: 0.09 },
  { x: 480, y: 330, r: 45, w: 0.06 },
  { x: 80, y: 540, r: 55, w: 0.06 },
]
const TTL: Record<Kind, number> = { queue: 6, sos: 10, alert: 16 }
const RANGE = [45, 65, 90]
const MINS: (number | null)[] = [null, 19.7, 7.9, 4.8, 2.5]
// Hop colours: pale blush at the source, through blush pink, to plum at the far edge.
const STOPS = [
  [255, 236, 246],
  [255, 154, 203],
  [180, 102, 159],
]
function hopRGB(h: number) {
  const t = Math.min(h / 10, 1) * 2
  const i = Math.min(Math.floor(t), 1)
  const f = t - i
  const a = STOPS[i]
  const b = STOPS[i + 1]
  return [0, 1, 2].map((k) => Math.round(a[k] + (b[k] - a[k]) * f))
}
const rgba = (c: number[], a: number) => `rgba(${c[0]},${c[1]},${c[2]},${a})`

interface Node {
  x: number
  y: number
  tx: number
  ty: number
  open: boolean
  has: boolean
  pend: boolean
  hops: number
  quiet: boolean
  nb: number
}
interface Flight {
  a: Node
  b: Node
  t: number
}

const rnd = (a: number, b: number) => a + Math.random() * (b - a)
const gauss = () => Math.sqrt(-2 * Math.log(Math.random() + 1e-9)) * Math.cos(2 * Math.PI * Math.random())
function spot(): [number, number] {
  const u = Math.random()
  let acc = 0
  for (const z of ZONES) {
    acc += z.w
    if (u < acc) return [z.x + gauss() * z.r * 0.45, z.y + gauss() * z.r * 0.45]
  }
  return [rnd(20, W - 20), rnd(20, H - 20)]
}
const clampP = (p: [number, number]): [number, number] => [Math.max(8, Math.min(W - 8, p[0])), Math.max(8, Math.min(H - 8, p[1]))]

interface Stats {
  pct: number
  status: string
  hist: { h: number; c: number; max: number }[]
  ttl: number
}

export function MeshDemo() {
  const [lang, setLang] = useState<Lang>("en")
  const [kind, setKind] = useState<Kind>("sos")
  const [count, setCount] = useState(200)
  const [rangeIx, setRangeIx] = useState(1)
  const [stats, setStats] = useState<Stats>({ pct: 0, status: "", hist: [], ttl: TTL.sos })
  const [seq, setSeq] = useState(17)

  const canvas = useRef<HTMLCanvasElement>(null)
  const tip = useRef<HTMLDivElement>(null)
  // The running model, steered by the controls through these.
  const api = useRef<{ send: (x: number, y: number) => void; crowd: (n: number) => void; fromZone: () => void } | null>(null)
  const live = useRef({ lang: "en" as Lang, kind: "sos" as Kind, range: RANGE[1] })

  useEffect(() => {
    try {
      const s = localStorage.getItem("meshLang")
      if (s === "en" || s === "ro") setLang(s)
    } catch {}
  }, [])
  useEffect(() => {
    live.current.lang = lang
  }, [lang])
  useEffect(() => {
    live.current.kind = kind
  }, [kind])
  useEffect(() => {
    live.current.range = RANGE[rangeIx]
  }, [rangeIx])

  useEffect(() => {
    const cv = canvas.current
    const tipEl = tip.current
    if (!cv || !tipEl) return
    const ctx = cv.getContext("2d")
    if (!ctx) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const font = getComputedStyle(cv).fontFamily || "sans-serif"

    let nodes: Node[] = []
    let links: [Node, Node, number][] = []
    let travel: Flight[] = []
    let tree: Flight[] = []
    let rings: { x: number; y: number; t: number }[] = []
    let msg: { src: Node; last: number; maxHop: number; ttl: number } | null = null
    let hover: Node | null = null
    let sc = 1
    let raf = 0
    let alive = true

    const relink = () => {
      links = []
      for (const d of nodes) d.nb = 0
      const range = live.current.range
      const open = nodes.filter((d) => d.open)
      for (let i = 0; i < open.length; i++)
        for (let j = i + 1; j < open.length; j++) {
          const a = open[i]
          const b = open[j]
          const dist = Math.hypot(a.x - b.x, a.y - b.y)
          if (dist <= range) {
            links.push([a, b, dist])
            a.nb++
            b.nb++
          }
        }
    }

    const crowd = (n: number) => {
      nodes = []
      const total = Math.round(n * 1.35)
      for (let i = 0; i < total; i++) {
        const p = clampP(spot())
        nodes.push({ x: p[0], y: p[1], tx: p[0], ty: p[1], open: i < n, has: false, pend: false, hops: 0, quiet: false, nb: 0 })
      }
      links = []
      travel = []
      tree = []
      rings = []
      msg = null
      hover = null
      relink()
    }

    const send = (fx: number, fy: number) => {
      let best: Node | null = null
      let bd = 1e12
      for (const d of nodes)
        if (d.open) {
          const q = (d.x - fx) ** 2 + (d.y - fy) ** 2
          if (q < bd) {
            bd = q
            best = d
          }
        }
      if (!best) return
      for (const d of nodes) {
        d.has = false
        d.pend = false
        d.hops = 0
        d.quiet = false
      }
      best.has = true
      travel = []
      tree = []
      msg = { src: best, last: performance.now(), maxHop: 0, ttl: TTL[live.current.kind] }
      setSeq((s) => s + 1)
      rings.push({ x: best.x, y: best.y, t: 0 })
    }

    const arrive = (f: Flight) => {
      if (!msg) return
      const b = f.b
      b.has = true
      b.pend = false
      if (b.hops > msg.maxHop) msg.maxHop = b.hops
      tree.push(f)
      msg.last = performance.now()
    }

    const report = () => {
      const t = T[live.current.lang]
      const open = nodes.filter((d) => d.open)
      const got = open.filter((d) => d.has).length
      const pct = open.length ? Math.round((got / open.length) * 100) : 0
      const ttl = msg ? msg.ttl : TTL[live.current.kind]
      const counts = new Array(ttl + 1).fill(0)
      for (const d of nodes) if (d.has && d.hops <= ttl) counts[d.hops]++
      const max = Math.max(1, ...counts)
      let status = ""
      if (msg) {
        const quiet = performance.now() - msg.last > 2500 && !travel.length
        const left = open.length - got
        status = t.prog(got, open.length, msg.maxHop)
        if (quiet && left === 0) status = t.done(msg.maxHop)
        else if (quiet && msg.maxHop >= msg.ttl) status = t.ttlHit(msg.ttl)
        else if (quiet) status = t.stall(left)
      }
      setStats({ pct, status, ttl, hist: counts.map((c, h) => ({ h, c, max })) })
    }

    const tick = () => {
      // Apps open and close; closed phones keep what they heard.
      for (const d of nodes) if (Math.random() < 0.004) d.open = !d.open
      relink()
      const range = live.current.range
      if (msg) {
        for (const [p, q, dist] of links) {
          for (const [a, b] of [
            [p, q],
            [q, p],
          ]) {
            if (!a.has || b.has || b.pend || a.hops >= msg.ttl || a.quiet) continue
            const pr = dist < range * 0.35 ? 0.55 : (0.55 * (range - dist)) / (range * 0.65)
            if (Math.random() < pr) {
              b.pend = true
              b.hops = a.hops + 1
              const f = { a, b, t: 0 }
              if (reduce) arrive(f)
              else travel.push(f)
            }
          }
        }
        // A phone whose neighbours mostly have it already goes quiet, to keep the air clear.
        const cnt = new Map<Node, number>()
        for (const [a, b] of links)
          if (a.has && b.has) {
            cnt.set(a, (cnt.get(a) || 0) + 1)
            cnt.set(b, (cnt.get(b) || 0) + 1)
          }
        for (const d of nodes) d.quiet = (cnt.get(d) || 0) > 6
      }
      report()
    }

    const move = () => {
      for (const d of nodes) {
        if (Math.random() < 0.0015) {
          const p = clampP(spot())
          d.tx = p[0]
          d.ty = p[1]
        }
        const dx = d.tx - d.x
        const dy = d.ty - d.y
        const l = Math.hypot(dx, dy)
        if (l > 1) {
          d.x += (dx / l) * 0.55
          d.y += (dy / l) * 0.55
        }
      }
    }

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      sc = cv.clientWidth / W
      cv.width = Math.round(cv.clientWidth * dpr)
      cv.height = Math.round(cv.clientHeight * dpr)
      ctx.setTransform(dpr * sc, 0, 0, dpr * sc, 0, 0)
    }
    const ro = new ResizeObserver(size)
    ro.observe(cv)

    const scenery = () => {
      const names = T[live.current.lang].zones
      ctx.textAlign = "center"
      ctx.font = `600 ${Math.max(14 / sc, 14)}px ${font}`
      ZONES.forEach((z, k) => {
        ctx.fillStyle = "rgba(255,196,225,0.035)"
        ctx.beginPath()
        ctx.arc(z.x, z.y, z.r, 0, 7)
        ctx.fill()
        ctx.fillStyle = "#A88499"
        ctx.fillText(names[k], z.x, z.y - z.r - 8)
      })
    }

    const tipText = (d: Node) => {
      const t = T[live.current.lang]
      const head = msg && d === msg.src ? t.tipSrc : d.has ? t.tipHop(d.hops) : t.tipNo
      return { head, body: `${d.open ? t.tipOpen : t.tipClosed} · ${t.tipNb(d.nb)}` }
    }

    const draw = () => {
      if (!alive) return
      move()
      const range = live.current.range
      ctx.clearRect(0, 0, W, H)
      scenery()
      // The paths the message took, thin and quiet.
      ctx.lineWidth = 1
      for (const f of tree) {
        ctx.strokeStyle = rgba(hopRGB(f.b.hops), 0.3)
        ctx.beginPath()
        ctx.moveTo(f.a.x, f.a.y)
        ctx.lineTo(f.b.x, f.b.y)
        ctx.stroke()
      }
      // The hovered phone: its Bluetooth links and range.
      if (hover) {
        ctx.strokeStyle = "rgba(255,244,250,0.35)"
        ctx.beginPath()
        for (const [a, b] of links)
          if (a === hover || b === hover) {
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
          }
        ctx.stroke()
        ctx.strokeStyle = "rgba(255,244,250,0.18)"
        ctx.setLineDash([3, 5])
        ctx.beginPath()
        ctx.arc(hover.x, hover.y, range, 0, 7)
        ctx.stroke()
        ctx.setLineDash([])
      }
      rings = rings.filter((r) => (r.t += 0.012) < 1)
      for (const r of rings) {
        ctx.strokeStyle = `rgba(255,236,246,${(1 - r.t) * 0.5})`
        ctx.lineWidth = 1.5
        ctx.beginPath()
        ctx.arc(r.x, r.y, range * 1.4 * r.t + 4, 0, 7)
        ctx.stroke()
      }
      // Messages on their way along a link.
      const done: Flight[] = []
      for (const f of travel) {
        f.t += 0.06
        const k = Math.min(f.t, 1)
        const x = f.a.x + (f.b.x - f.a.x) * k
        const y = f.a.y + (f.b.y - f.a.y) * k
        ctx.strokeStyle = rgba(hopRGB(f.b.hops), 0.7)
        ctx.lineWidth = 1.2
        ctx.beginPath()
        ctx.moveTo(f.a.x, f.a.y)
        ctx.lineTo(x, y)
        ctx.stroke()
        ctx.fillStyle = "#FFF4FA"
        ctx.beginPath()
        ctx.arc(x, y, 1.8, 0, 7)
        ctx.fill()
        if (f.t >= 1) done.push(f)
      }
      if (done.length) {
        travel = travel.filter((f) => f.t < 1)
        for (const f of done) arrive(f)
      }
      // The phones.
      for (const d of nodes) {
        if (!d.open) {
          ctx.fillStyle = d.has ? "rgba(255,154,203,0.3)" : "#3E2738"
          ctx.beginPath()
          ctx.arc(d.x, d.y, 2, 0, 7)
          ctx.fill()
          continue
        }
        ctx.fillStyle = d.has ? rgba(hopRGB(d.hops), 1) : "#FFF4FA"
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.has ? 3.6 : 2.8, 0, 7)
        ctx.fill()
      }
      if (msg) {
        ctx.strokeStyle = "#FFF4FA"
        ctx.lineWidth = 1.5
        ctx.beginPath()
        ctx.arc(msg.src.x, msg.src.y, 8, 0, 7)
        ctx.stroke()
      }
      if (hover) {
        ctx.strokeStyle = "#FFF4FA"
        ctx.lineWidth = 1.2
        ctx.beginPath()
        ctx.arc(hover.x, hover.y, 7, 0, 7)
        ctx.stroke()
        tipEl.style.left = `${hover.x * sc}px`
        tipEl.style.top = `${hover.y * sc}px`
      }
      raf = requestAnimationFrame(draw)
    }

    const at = (e: MouseEvent) => {
      const b = cv.getBoundingClientRect()
      return [((e.clientX - b.left) / b.width) * W, ((e.clientY - b.top) / b.height) * H]
    }
    const onMove = (e: MouseEvent) => {
      const [x, y] = at(e)
      let best: Node | null = null
      let bd = 18 * 18
      for (const d of nodes) {
        const q = (d.x - x) ** 2 + (d.y - y) ** 2
        if (q < bd) {
          bd = q
          best = d
        }
      }
      hover = best
      if (best) {
        const { head, body } = tipText(best)
        tipEl.replaceChildren()
        const b = document.createElement("b")
        b.textContent = head
        tipEl.append(b, body)
        tipEl.style.display = "block"
      } else tipEl.style.display = "none"
    }
    const onLeave = () => {
      hover = null
      tipEl.style.display = "none"
    }
    const onClick = (e: MouseEvent) => {
      const [x, y] = at(e)
      send(x, y)
    }
    cv.addEventListener("mousemove", onMove)
    cv.addEventListener("mouseleave", onLeave)
    cv.addEventListener("click", onClick)

    const fromZone = () => {
      const k = live.current.kind
      const z = ZONES[k === "alert" ? 5 : k === "queue" ? 3 : 1]
      send(z.x, z.y)
    }
    api.current = { send, crowd, fromZone }

    size()
    crowd(200)
    const iv = window.setInterval(tick, 160)
    raf = requestAnimationFrame(draw)
    const first = window.setTimeout(fromZone, 500)

    return () => {
      alive = false
      cancelAnimationFrame(raf)
      window.clearInterval(iv)
      window.clearTimeout(first)
      ro.disconnect()
      cv.removeEventListener("mousemove", onMove)
      cv.removeEventListener("mouseleave", onLeave)
      cv.removeEventListener("click", onClick)
      api.current = null
    }
  }, [])

  const t = T[lang]
  const pk = t.packets[kind]
  const parts: [string, string, boolean?][] = [
    [t.pkParts[0], pk.label],
    [t.pkParts[1], "7f3a·91c4"],
    [t.pkParts[2], `#${seq}`],
    [t.pkParts[3], String(TTL[kind])],
    [t.pkParts[4], pk.body, true],
    [t.pkParts[5], "9e41"],
  ]

  const pickLang = (l: Lang) => {
    setLang(l)
    try {
      localStorage.setItem("meshLang", l)
    } catch {}
  }
  const pickKind = (k: Kind) => {
    setKind(k)
    live.current.kind = k
    api.current?.fromZone()
  }

  return (
    <div className="sf-mesh" lang={lang === "ro" ? "ro" : undefined}>
      <div className="sf-mesh-head">
        <div>
          <p className="sf-label-sm">{t.brand}</p>
          <h3 className="sf-mesh-title">{t.title}</h3>
        </div>
        <div className="sf-seg sf-mesh-lang" role="group" aria-label="Language / Limbă">
          {(["en", "ro"] as Lang[]).map((l) => (
            <button key={l} type="button" aria-pressed={lang === l} onClick={() => pickLang(l)} lang={l}>
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
      <p className="sf-mesh-lead">{t.lead}</p>

      <div className="sf-mesh-demo">
        <div className="sf-mesh-map">
          <canvas ref={canvas} aria-label={t.canvas} role="img" />
          <div className="sf-mesh-tip" ref={tip} />
          <p className="sf-mesh-hint">{t.hint}</p>
        </div>

        <div className="sf-mesh-panel">
          <div className="sf-mesh-sec">
            <p className="sf-mesh-lbl">
              <span>{t.msg}</span>
              <span>{t.ttl(TTL[kind])}</span>
            </p>
            <div className="sf-seg" role="group" aria-label={t.msg}>
              {(["queue", "sos", "alert"] as Kind[]).map((k) => (
                <button key={k} type="button" aria-pressed={kind === k} onClick={() => pickKind(k)}>
                  {t.kinds[k]}
                </button>
              ))}
            </div>
          </div>

          <div className="sf-mesh-sec">
            <p className="sf-mesh-pct">{stats.pct}%</p>
            <p className="sf-mesh-sub">{t.reached}</p>
            <div className="sf-mesh-bar" aria-hidden="true">
              <i style={{ width: `${stats.pct}%` }} />
            </div>
            <p className="sf-mesh-status" aria-live="polite">
              {stats.status}
            </p>
            <p className="sf-actions">
              <button type="button" className="sf-btn sf-btn-small" onClick={() => api.current?.fromZone()}>
                {t.send}
              </button>
              <button
                type="button"
                className="sf-btn sf-btn-small sf-btn-quiet"
                onClick={() => {
                  api.current?.crowd(count)
                  api.current?.fromZone()
                }}
              >
                {t.reset}
              </button>
            </p>
          </div>

          <div className="sf-mesh-sec">
            <p className="sf-mesh-lbl">
              <span>{t.histT}</span>
            </p>
            <div className="sf-mesh-hist" aria-hidden="true">
              {stats.hist.map(({ h, c, max }) => (
                <i key={h} style={{ height: `${c ? Math.max(6, (c / max) * 100) : 3}%`, background: c ? rgba(hopRGB(h), 1) : undefined }} />
              ))}
            </div>
            <p className="sf-mesh-histx">
              <span>{t.histA}</span>
              <span>{t.histB(stats.ttl)}</span>
            </p>
          </div>

          <div className="sf-mesh-sec">
            <label className="sf-mesh-lbl" htmlFor="sf-mesh-n">
              <span>{t.nOpen}</span>
              <b>{t.dots(count)}</b>
            </label>
            <input
              id="sf-mesh-n"
              type="range"
              min={60}
              max={600}
              step={20}
              value={count}
              onChange={(e) => setCount(+e.target.value)}
              onPointerUp={() => {
                api.current?.crowd(count)
                api.current?.fromZone()
              }}
              onKeyUp={() => {
                api.current?.crowd(count)
                api.current?.fromZone()
              }}
            />
            <label className="sf-mesh-lbl" htmlFor="sf-mesh-r">
              <span>{t.range}</span>
              <b>{t.ranges[rangeIx]}</b>
            </label>
            <input id="sf-mesh-r" type="range" min={0} max={2} step={1} value={rangeIx} onChange={(e) => setRangeIx(+e.target.value)} />
          </div>

          <div className="sf-mesh-sec">
            <p className="sf-mesh-lbl">
              <span>{t.pkTitle}</span>
              <span>{t.pkSize}</span>
            </p>
            <div className="sf-mesh-pk">
              {parts.map(([label, value, body]) => (
                <span key={label} className={body ? "is-body" : undefined}>
                  <b>{value}</b>
                  {label}
                </span>
              ))}
            </div>
            <p className="sf-mesh-pkt">{pk.text}</p>
          </div>
        </div>
      </div>

      <h3 className="sf-h3">{t.how}</h3>
      <div className="sf-mesh-how">
        <article>
          <p className="sf-label-sm">{t.plainTag}</p>
          <h4>{t.plainH}</h4>
          {t.plain.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <ul className="sf-list">
            {t.plainList.map((l) => (
              <li key={l.lead}>
                <span className="sf-mesh-leadin">{l.lead}</span> {l.text}
              </li>
            ))}
          </ul>
          <p className="sf-mesh-note">{t.plainNote}</p>
        </article>
        <article>
          <p className="sf-label-sm">{t.techTag}</p>
          <h4>{t.techH}</h4>
          <ol className="sf-mesh-steps">
            {t.tech.map((l) => (
              <li key={l.lead}>
                <span className="sf-mesh-leadin">{l.lead}</span> {l.text}
              </li>
            ))}
          </ol>
          <p className="sf-mesh-note">{t.techNote}</p>
        </article>
      </div>

      <h3 className="sf-h3">{t.chartH}</h3>
      <div className="sf-mesh-chart">
        {MINS.map((v, i) => (
          <div key={t.rows[i]} className="sf-mesh-row">
            <span>{t.rows[i]}</span>
            <span className="sf-mesh-track">
              <i className={v == null ? "is-never" : undefined} style={{ width: `${v == null ? 100 : (v / 30) * 100}%` }} />
            </span>
            <span className="sf-mesh-val">{v == null ? t.never : t.min(v)}</span>
          </div>
        ))}
      </div>
      <p className="sf-mesh-note">{t.chartNote}</p>
      <p className="sf-mesh-note">{t.foot}</p>
    </div>
  )
}
