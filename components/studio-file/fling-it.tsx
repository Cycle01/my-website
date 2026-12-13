import { GamePhone, type GameShot } from "@/components/studio-file/devices"
import { ProjectFile, ProjectSheet, type ProjectTab } from "@/components/studio-file/project-file"
import { Print } from "@/components/studio-file/props"
import { Ext, Facts } from "@/components/studio-file/sheet"
import { asset } from "@/lib/asset"
import { policyHref } from "@/lib/privacy"
import { fling } from "@/lib/studio-file"

/* Fling It keeps its yellow divider from the main file; the others take the game's sky. */
export const flingTabs: ProjectTab[] = [
  { id: "fling-it", tab: "Fling It", title: "Fling It", dek: "My first mobile game, out now", color: "#e2c255", ink: "#1f1c19" },
  { id: "upgrades", tab: "Upgrades", title: "Upgrades", dek: "Upgrade, rebirth, go further", color: "#7cc6d6", ink: "#10222a" },
  { id: "how-it-started", tab: "How it started", title: "How it started", dek: "From a talk with a friend", color: "#2b3558", ink: "#eef2ff" },
]

const LABELS = ["Menu", "Launch", "Flight", "Results", "Upgrades"]

const shots: GameShot[] = fling.screenshots.map((s, i) => ({ ...s, label: LABELS[i] ?? s.caption }))

/** Fling It, with a page of its own: the game in an Android phone, its upgrades, and how it started. */
export function FlingItFile() {
  const upgradesShot = fling.screenshots[4]
  return (
    <ProjectFile name="Fling It" back={{ label: "Games", href: asset("/#games") }} tabs={flingTabs} className="sf-project-fling">
      {/* ── 01 The game ──────────────────────────────────────────────────── */}
      <ProjectSheet tabs={flingTabs} id="fling-it">
        <div className="sf-project-hero">
          <div className="sf-project-text">
            <p className="sf-project-mark">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset("/images/fling-it/icon.png")} alt="" width={96} height={96} />
              <span className="sf-gcard-meta">2026 · Mobile · Android</span>
            </p>
            <p className="sf-tagline">{fling.tagline}</p>
            {fling.intro.map((p) => (
              <p key={p.slice(0, 24)} className="sf-project-lead">
                {p}
              </p>
            ))}
            <p className="sf-actions">
              {fling.storeLinks.map((l) => (
                <Ext key={l.href} href={l.href} className="sf-btn">
                  {l.label}
                </Ext>
              ))}
              <a className="sf-btn sf-btn-quiet" href={policyHref("fling-it")}>
                Privacy policy
              </a>
            </p>
            <Facts items={fling.facts} />
          </div>

          <GamePhone shots={shots} />
        </div>
      </ProjectSheet>

      {/* ── 02 Upgrades ──────────────────────────────────────────────────── */}
      <ProjectSheet tabs={flingTabs} id="upgrades">
        <div className="sf-upgrades">
          <div>
            <p className="sf-label-sm">The eight upgrade tracks</p>
            <ol className="sf-list sf-upgrade-list">
              {fling.upgrades.map((u, i) => (
                <li key={u}>
                  <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  {u}
                </li>
              ))}
            </ol>
          </div>
          <Print src={upgradesShot.src} alt={upgradesShot.alt} width={720} height={1280} rotate={1.4} clip="center" />
        </div>
      </ProjectSheet>

      {/* ── 03 How it started ────────────────────────────────────────────── */}
      <ProjectSheet tabs={flingTabs} id="how-it-started">
        <div className="sf-story">
          {fling.story.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        <p className="sf-actions sf-story-actions">
          {fling.storeLinks.map((l) => (
            <Ext key={l.href} href={l.href} className="sf-btn">
              {l.label}
            </Ext>
          ))}
        </p>
      </ProjectSheet>
    </ProjectFile>
  )
}
