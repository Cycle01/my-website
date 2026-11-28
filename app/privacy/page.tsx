import type { CSSProperties } from "react"
import type { Metadata } from "next"
import { policies, policyHref } from "@/lib/privacy"

export const metadata: Metadata = {
  title: "Privacy policies · Cycle's Studios",
  description: "Privacy policies for Fling It and the Chrome extensions made by Cycle's Studios.",
}

/** Every privacy policy, one line each. */
export default function PrivacyIndex() {
  return (
    <article className="pp-sheet pp-index" aria-labelledby="pp-title">
      <header className="pp-head pp-head-plain">
        <div>
          <p className="pp-kicker">Cycle&apos;s Studios</p>
          <h1 id="pp-title">Privacy policies</h1>
          <p className="pp-date">How each game and extension handles your information.</p>
        </div>
      </header>
      <ul className="pp-list">
        {policies.map((p) => (
          <li key={p.slug} style={{ "--tab": p.tab.color } as CSSProperties}>
            <a href={policyHref(p.slug)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.icon} alt="" width={44} height={44} />
              <span className="pp-list-name">{p.product}</span>
              <span className="pp-list-meta">
                {p.kind} · updated {p.updated}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </article>
  )
}
