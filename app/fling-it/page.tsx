import type { Metadata } from "next"
import "../studio-file.css"
import "../project-page.css"
import { FlingItFile } from "@/components/studio-file/fling-it"

export const metadata: Metadata = {
  title: "Fling It · Cycle's Studios",
  description:
    "Fling It, my first mobile game, out now on Google Play. Pull back, let go, and fling a tiny pixel-art astronaut as far as physics (and your upgrades) allow.",
}

export default function FlingItPage() {
  return <FlingItFile />
}
