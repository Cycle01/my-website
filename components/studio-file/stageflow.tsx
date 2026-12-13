import type { CSSProperties } from "react"
import { LivePhone } from "@/components/studio-file/devices"
import { MeshDemo } from "@/components/studio-file/mesh-demo"
import { ProjectFile, ProjectSheet, type ProjectTab } from "@/components/studio-file/project-file"
import { Print } from "@/components/studio-file/props"
import { Ext, Facts } from "@/components/studio-file/sheet"
import { asset } from "@/lib/asset"
import {
  architecture,
  crowdSide,
  dataNote,
  mesh,
  organizerSide,
  phoneStill,
  problem,
  stack,
  stageflow,
  stageflowLinks,
  type Chip,
} from "@/lib/stageflow"

const INK = "#2a0a1f"
const LIGHT = "#fff4fa"

/* The words the deck sets in pink, set in pink here too. */
const Hl = ({ children }: { children: string }) => <span className="sf-hl">{children}</span>

/* StageFlow's own dividers, in the app's pinks and plums; the mesh keeps its teal from the deck. */
export const stageflowTabs: ProjectTab[] = [
  { id: "stageflow", tab: "StageFlow", title: "StageFlow", dek: "HackStage 2026 · Live & Festivals track", color: "#ff9acb", ink: INK },
  {
    id: "problem",
    tab: "The problem",
    title: "The problem",
    dek: (
      <>
        The best night of summer, spent in <Hl>queues</Hl> and <Hl>dead zones</Hl>
      </>
    ),
    color: "#f084b3",
    ink: INK,
  },
  { id: "the-app", tab: "The app", title: "For the crowd", dek: "One app for the whole night", color: "#d4679f", ink: LIGHT },
  {
    id: "organizers",
    tab: "Organizers",
    title: "For the organizer",
    dek: (
      <>
        A control room that <Hl>moves the crowd</Hl>
      </>
    ),
    color: "#8e3b77",
    ink: LIGHT,
  },
  {
    id: "mesh",
    tab: "Mesh",
    title: "StageFlow Mesh",
    dek: (
      <>
        When the network dies, phones <Hl>talk to each other</Hl>
      </>
    ),
    color: "#63c9b2",
    ink: "#0f2620",
  },
  { id: "built", tab: "How it's built", title: "How it's built", dek: "The app, backend, organizer panel, 3D map and the mesh, in one repo", color: "#3d1636", ink: "#ffc4e1" },
]

const TILT = [-1.4, 1, -0.8, 1.3, -1.1]

function ChipLabel({ chip }: { chip: Chip }) {
  return (
    <span className="sf-chip" style={{ "--chip": chip.color } as CSSProperties}>
      {chip.label}
    </span>
  )
}

/** StageFlow: the hackathon project, with the live app running inside an iPhone. */
export function StageFlowFile() {
  return (
    <ProjectFile name="StageFlow" back={{ label: "Jams", href: asset("/#jams") }} tabs={stageflowTabs} className="sf-project-stageflow">
      {/* ── 01 The project, and the app running live ─────────────────────── */}
      <ProjectSheet
        tabs={stageflowTabs}
        id="stageflow"
        title={
          <span className="sf-wordmark">
            Stage<span className="sf-hl">Flow</span>
          </span>
        }
      >
        <div className="sf-project-hero">
          <div className="sf-project-text">
            <p className="sf-project-mark">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={stageflow.icon} alt="" width={76} height={76} />
              <span className="sf-gcard-meta">{stageflow.year} · Hackathon · Team of four</span>
            </p>
            <p className="sf-tagline">{stageflow.tagline}</p>
            {stageflow.intro.map((p) => (
              <p key={p.slice(0, 24)} className="sf-project-lead">
                {p}
              </p>
            ))}
            <p className="sf-actions">
              <Ext href={stageflowLinks.live} className="sf-btn">
                Open the live app
              </Ext>
              <Ext href={stageflowLinks.code} className="sf-btn sf-btn-quiet">
                Code on GitHub
              </Ext>
            </p>
            <Facts items={stageflow.facts} />
          </div>

          <LivePhone live={stageflowLinks.live} liveTitle="StageFlow, the live app" still={phoneStill} />
        </div>
      </ProjectSheet>

      {/* ── 02 The problem, from the deck ─────────────────────────────────── */}
      <ProjectSheet tabs={stageflowTabs} id="problem">
        <ul className="sf-problems">
          {problem.cards.map((c) => (
            <li key={c.chip.label}>
              <p className="sf-chip-line">
                <ChipLabel chip={c.chip} />
              </p>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </li>
          ))}
        </ul>
      </ProjectSheet>

      {/* ── 03 For the crowd: the five tabs of the app ────────────────────── */}
      <ProjectSheet tabs={stageflowTabs} id="the-app">
        <p className="sf-intro">{crowdSide.intro}</p>
        <ol className="sf-features">
          {crowdSide.features.map((f, i) => (
            <li key={f.name} style={{ "--i": i } as CSSProperties}>
              <Print
                src={f.screen.src}
                alt={f.screen.alt}
                width={390}
                height={844}
                rotate={TILT[i]}
                className="sf-feature-print"
              />
              <div className="sf-feature-text">
                <p className="sf-label-sm">
                  {String(i + 1).padStart(2, "0")} · {f.name}
                </p>
                <h3>{f.title}</h3>
                {f.text.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </ProjectSheet>

      {/* ── 04 For the organizer: the control room ────────────────────────── */}
      <ProjectSheet tabs={stageflowTabs} id="organizers">
        <p className="sf-intro">{organizerSide.intro}</p>
        <ul className="sf-org">
          {organizerSide.tools.map((t) => (
            <li key={t.label}>
              <p className="sf-chip-line">
                <ChipLabel chip={t} />
              </p>
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </li>
          ))}
        </ul>
        <p className="sf-org-note">
          Both sides run on the same backend: when an organizer flags a stand or starts an offer, the copilot&apos;s next answers already take it into account.
        </p>
      </ProjectSheet>

      {/* ── 05 StageFlow Mesh ──────────────────────────────────────────────── */}
      <ProjectSheet tabs={stageflowTabs} id="mesh">
        <div className="sf-mesh-top">
          <p className="sf-project-lead">{mesh.intro}</p>
          <ul className="sf-mesh-results">
            {mesh.results.map((r) => (
              <li key={r.value}>
                <b>
                  {r.value}
                  <small> {r.unit}</small>
                </b>
                <span>{r.text}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="sf-mesh-note">{mesh.resultsNote}</p>
        <ul className="sf-mesh-safety">
          {mesh.safety.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ul>

        <MeshDemo />
      </ProjectSheet>

      {/* ── 06 How it's built ──────────────────────────────────────────────── */}
      <ProjectSheet tabs={stageflowTabs} id="built">
        <Print
          src={architecture.src}
          alt={architecture.alt}
          width={architecture.width}
          height={architecture.height}
          rotate={-0.4}
          clip="right"
          className="sf-arch-print"
        />
        <div className="sf-built">
          <Facts items={stack} className="sf-stack" />
          <div className="sf-built-side">
            <p className="sf-label-sm">Links</p>
            <p className="sf-links">
              <Ext href={stageflowLinks.live}>{stageflowLinks.liveLabel}</Ext>
              <Ext href={stageflowLinks.code}>github.com/Cycle01/StageFlow</Ext>
            </p>
            <p className="sf-built-team">
              Made by {stageflow.team.slice(0, -1).join(", ")} and {stageflow.team.at(-1)}.
            </p>
            <p className="sf-withdrawn">{dataNote}</p>
          </div>
        </div>
      </ProjectSheet>
    </ProjectFile>
  )
}
