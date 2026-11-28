import type { CSSProperties } from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { PolicyBlock } from "@/app/privacy/rich"
import { contactEmail, policies, policyBySlug } from "@/lib/privacy"

type Params = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return policies.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = policyBySlug((await params).slug)
  if (!p) return {}
  return {
    title: `${p.product} privacy policy · Cycle's Studios`,
    description: `How ${p.product}, a ${p.kind.toLowerCase()} by Cycle's Studios, handles your information.`,
  }
}

export default async function PolicyPage({ params }: Params) {
  const p = policyBySlug((await params).slug)
  if (!p) notFound()
  const tab = { "--tab": p.tab.color, "--tab-ink": p.tab.ink } as CSSProperties

  return (
    <article className="pp-sheet" style={tab} aria-labelledby="pp-title">
      <p className="pp-divider" aria-hidden="true">
        <span>{p.product}</span>
      </p>

      <header className="pp-head">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="pp-icon" src={p.icon} alt="" width={56} height={56} />
        <div>
          <p className="pp-kicker">Privacy policy · {p.kind}</p>
          <h1 id="pp-title">{p.product}</h1>
          <p className="pp-date">
            Last updated {p.updated}
            {p.scope ? ` · ${p.scope}` : ""}
          </p>
        </div>
      </header>

      {p.sections.map((s) => (
        <section key={s.heading} className="pp-section">
          <h2>{s.heading}</h2>
          {s.blocks.map((b, i) => (
            <PolicyBlock key={i} block={b} />
          ))}
        </section>
      ))}

      <section className="pp-section">
        <h2>Contact</h2>
        <p>
          Questions about this policy or about your data: <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
        </p>
      </section>

      <p className="pp-store">
        <a href={p.store.href} target="_blank" rel="noopener noreferrer">
          {p.store.label}
          <span aria-hidden="true"> ↗</span>
        </a>
      </p>
    </article>
  )
}
