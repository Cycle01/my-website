import type { CSSProperties } from "react"

/*
  The For Mom page is a sheet of gold-flecked rice paper: red paper-cut
  lanterns, a gold-leaf moon, a plum branch in ink, and the poem in brush with
  a seal under it. Everything here is decorative; the words on the page say it
  all in text as well.
*/

/** Small deterministic random numbers, so the server and the browser draw the same paper. */
function rand(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

/** Flecks of gold leaf pressed into the paper. */
export function GoldFlakes({ seed = 7, count = 46 }: { seed?: number; count?: number }) {
  const r = rand(seed)
  const flakes = Array.from({ length: count }, () => {
    const cx = r() * 1000
    const cy = r() * 1000
    const size = 1.4 + r() ** 2.2 * 6
    const n = 5 + Math.floor(r() * 3)
    const pts = Array.from({ length: n }, (_, k) => {
      const a = (k / n) * Math.PI * 2 + r() * 0.6
      const d = size * (0.45 + r() * 0.75)
      return `${(cx + Math.cos(a) * d).toFixed(1)},${(cy + Math.sin(a) * d * 0.8).toFixed(1)}`
    })
    return { pts: pts.join(" "), o: (0.55 + r() * 0.4).toFixed(2) }
  })
  return (
    <svg className="sf-flakes" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="sf-gold-leaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6e3a4" />
          <stop offset="0.45" stopColor="#d6ad55" />
          <stop offset="1" stopColor="#a87c2c" />
        </linearGradient>
      </defs>
      {flakes.map((f, i) => (
        <polygon key={i} points={f.pts} fill="url(#sf-gold-leaf)" opacity={f.o} />
      ))}
    </svg>
  )
}

/** A disc of gold leaf: the shared moon. */
export function GoldMoon({ className = "" }: { className?: string }) {
  return (
    <svg className={`sf-moon ${className}`} viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="sf-moon-gold" cx="38%" cy="34%" r="72%">
          <stop offset="0" stopColor="#fbedc0" />
          <stop offset="0.5" stopColor="#e7c77a" />
          <stop offset="1" stopColor="#c39643" />
        </radialGradient>
        <filter id="sf-moon-leaf" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="12" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 0.93  0 0 0 0 0.75  0 0 0 0.9 -0.32" result="hi" />
          <feComposite in="hi" in2="SourceAlpha" operator="in" result="hi2" />
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="3" result="g" />
          <feDisplacementMap in="SourceGraphic" in2="g" scale="2.2" result="edge" />
          <feMerge>
            <feMergeNode in="edge" />
            <feMergeNode in="hi2" />
          </feMerge>
        </filter>
      </defs>
      <circle cx="100" cy="100" r="92" fill="url(#sf-moon-gold)" filter="url(#sf-moon-leaf)" opacity="0.92" />
    </svg>
  )
}

type P = [number, number]

/** A brush stroke along a cubic curve that tapers from w0 to w1, as one filled shape. */
function stroke(p0: P, p1: P, p2: P, p3: P, w0: number, w1: number, wobble = 0.12, seed = 1): string {
  const r = rand(seed)
  const n = 28
  const left: string[] = []
  const right: string[] = []
  for (let i = 0; i <= n; i++) {
    const t = i / n
    const u = 1 - t
    const x = u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0]
    const y = u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]
    const dx = 3 * u * u * (p1[0] - p0[0]) + 6 * u * t * (p2[0] - p1[0]) + 3 * t * t * (p3[0] - p2[0])
    const dy = 3 * u * u * (p1[1] - p0[1]) + 6 * u * t * (p2[1] - p1[1]) + 3 * t * t * (p3[1] - p2[1])
    const len = Math.hypot(dx, dy) || 1
    const nx = -dy / len
    const ny = dx / len
    const w = (w0 + (w1 - w0) * t) * (1 + (r() - 0.5) * wobble) * 0.5
    left.push(`${(x + nx * w).toFixed(1)} ${(y + ny * w).toFixed(1)}`)
    right.push(`${(x - nx * w).toFixed(1)} ${(y - ny * w).toFixed(1)}`)
  }
  return `M${left.join(" L")} L${right.reverse().join(" L")} Z`
}

function Blossom({ x, y, r = 10, rot = 0, open = 1 }: { x: number; y: number; r?: number; rot?: number; open?: number }) {
  if (open < 0.5) {
    return (
      <g transform={`translate(${x} ${y})`}>
        <circle r={r * 0.42} fill="#b8283a" opacity="0.9" />
        <circle r={r * 0.42} cx={-r * 0.12} cy={-r * 0.12} fill="#d6455a" opacity="0.6" />
      </g>
    )
  }
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse
          key={a}
          cx={Math.cos((a * Math.PI) / 180) * r * 0.55}
          cy={Math.sin((a * Math.PI) / 180) * r * 0.55}
          rx={r * 0.52}
          ry={r * 0.47}
          transform={`rotate(${a} ${Math.cos((a * Math.PI) / 180) * r * 0.55} ${Math.sin((a * Math.PI) / 180) * r * 0.55})`}
          fill="url(#sf-petal)"
          opacity="0.88"
        />
      ))}
      <circle r={r * 0.3} fill="#9e1f30" opacity="0.85" />
      {[15, 75, 135, 195, 255, 315].map((a) => (
        <g key={a}>
          <line x1="0" y1="0" x2={Math.cos((a * Math.PI) / 180) * r * 0.62} y2={Math.sin((a * Math.PI) / 180) * r * 0.62} stroke="#5a2a1c" strokeWidth="0.6" />
          <circle cx={Math.cos((a * Math.PI) / 180) * r * 0.66} cy={Math.sin((a * Math.PI) / 180) * r * 0.66} r="0.9" fill="#e7b64a" />
        </g>
      ))}
    </g>
  )
}

/** A winter plum branch, painted: tapered ink strokes and red blossoms. */
export function InkPlum({ className = "" }: { className?: string }) {
  return (
    <svg className={`sf-plum ${className}`} viewBox="0 0 420 260" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="sf-petal" cx="40%" cy="40%" r="70%">
          <stop offset="0" stopColor="#f7d3d3" />
          <stop offset="0.45" stopColor="#e9798a" />
          <stop offset="1" stopColor="#c8364c" />
        </radialGradient>
        <filter id="sf-ink-bleed" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="9" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="1.8" xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation="0.3" />
        </filter>
      </defs>
      <g filter="url(#sf-ink-bleed)" fill="#2a211c" className="sf-plum-ink">
        <path d={stroke([0, 238], [70, 214], [118, 176], [168, 150], 11, 6.5, 0.18, 2)} opacity="0.92" />
        <path d={stroke([168, 150], [214, 126], [250, 120], [300, 84], 6.5, 3.4, 0.18, 3)} opacity="0.9" />
        <path d={stroke([300, 84], [330, 62], [362, 52], [414, 44], 3.4, 1.1, 0.2, 4)} opacity="0.85" />
        <path d={stroke([168, 150], [170, 122], [160, 98], [178, 66], 4.2, 1.2, 0.2, 5)} opacity="0.85" />
        <path d={stroke([250, 120], [262, 140], [286, 152], [318, 154], 3.2, 0.9, 0.2, 6)} opacity="0.8" />
        <path d={stroke([96, 190], [94, 168], [104, 150], [98, 126], 3.6, 1, 0.2, 7)} opacity="0.82" />
        <path d={stroke([330, 62], [338, 76], [352, 82], [370, 82], 2, 0.6, 0.2, 8)} opacity="0.78" />
      </g>
      <Blossom x={178} y={64} r={15} rot={12} />
      <Blossom x={98} y={124} r={13} rot={-20} />
      <Blossom x={318} y={152} r={14} rot={28} />
      <Blossom x={252} y={118} r={11} rot={4} />
      <Blossom x={370} y={80} r={10} rot={-14} />
      <Blossom x={140} y={162} r={7} open={0} />
      <Blossom x={292} y={88} r={7} open={0} />
      <Blossom x={410} y={44} r={6} open={0} />
      <Blossom x={58} y={214} r={6} open={0} />
      <Blossom x={214} y={130} r={6} open={0} />
    </svg>
  )
}

/** A red paper-cut lantern, the character cut out of its body. */
export function PaperCutLantern({ id, glyph, className = "", style }: { id: string; glyph: string; className?: string; style?: CSSProperties }) {
  return (
    <svg className={`sf-papercut ${className}`} style={style} viewBox="0 0 120 262" aria-hidden="true" focusable="false">
      <defs>
        <mask id={`${id}-cut`} maskUnits="userSpaceOnUse" x="0" y="0" width="120" height="262">
          <rect width="120" height="262" fill="#fff" />
          <g fill="#000">
            {[44, 52, 60, 68, 76].map((x) => (
              <rect key={x} x={x - 1.1} y="44.5" width="2.2" height="7.5" rx="1.1" />
            ))}
            {[48, 56, 64, 72].map((x) => (
              <rect key={x} x={x - 1.1} y="185.5" width="2.2" height="7" rx="1.1" />
            ))}
            {[51.5, 55.5, 59.5, 63.5, 67.5].map((x) => (
              <rect key={x} x={x} y="226" width="1.5" height="28" rx="0.7" />
            ))}
            <path d="M60 201.5 L63.5 205 L60 208.5 L56.5 205 Z" />
            <text x="60" y="137" textAnchor="middle" fontSize="44" style={{ fontFamily: "var(--f-brush)" }}>
              {glyph}
            </text>
          </g>
          <g fill="none" stroke="#000" strokeWidth="2.1" strokeLinecap="round">
            <ellipse cx="60" cy="120" rx="46" ry="57" strokeDasharray="15 3.5" />
            <path d="M60 70 C 30 88, 28 152, 60 170" strokeDasharray="11 3" />
            <path d="M60 70 C 90 88, 92 152, 60 170" strokeDasharray="11 3" />
            <path d="M 22 120 h 6 M 92 120 h 6" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${id}-cut)`} fill="#c22a27" className="sf-papercut-paper">
        <rect x="58.8" y="0" width="2.4" height="42" />
        <rect x="34" y="40" width="52" height="16" rx="3" />
        <ellipse cx="60" cy="120" rx="54" ry="66" />
        <rect x="38" y="181" width="44" height="15" rx="3" />
        <path d="M60 195 L69 205 L60 215 L51 205 Z" />
        <path d="M50 214 H70 L73.5 257 H46.5 Z" />
      </g>
    </svg>
  )
}

/** The red seal stamped under the poem: characters cut white out of the red. */
export function Seal({ text, className = "" }: { text: string; className?: string }) {
  const chars = Array.from(text)
  return (
    <svg className={`sf-seal ${className}`} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <defs>
        <mask id="sf-seal-cut" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">
          <rect width="64" height="64" fill="#fff" />
          <g fill="#000" fontSize="25" textAnchor="middle" style={{ fontFamily: "var(--f-brush)" }}>
            {chars.map((c, i) => (
              <text key={i} x="32" y={27 + i * 25}>
                {c}
              </text>
            ))}
          </g>
        </mask>
        <filter id="sf-seal-ink" x="-6%" y="-6%" width="112%" height="112%">
          <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="2" seed="21" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.4" xChannelSelector="R" yChannelSelector="G" result="d" />
          <feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="1" seed="5" result="speck" />
          <feColorMatrix in="speck" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -7 5.2" result="holes" />
          <feComposite in="d" in2="holes" operator="in" />
        </filter>
      </defs>
      <g filter="url(#sf-seal-ink)">
        <rect x="4" y="4" width="56" height="56" rx="3" fill="#b8302a" mask="url(#sf-seal-cut)" />
      </g>
    </svg>
  )
}
