import type { Metadata } from "next"
import "../studio-file.css"
import "../project-page.css"
import { StageFlowFile } from "@/components/studio-file/stageflow"

export const metadata: Metadata = {
  title: "StageFlow · Cycle's Studios",
  description:
    "StageFlow, made at HackStage 2026: a two-sided AI framework for big festivals, with a phone-to-phone mesh, AI for food and transport, and a 3D map with the emergency exits. Try the live app inside the page.",
}

export default function StageFlowPage() {
  return <StageFlowFile />
}
