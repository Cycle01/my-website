import type { Metadata } from "next"
import { PortfolioRedirect } from "@/components/studio-file/portfolio-redirect"

export const metadata: Metadata = {
  title: "Cycle's Studios",
  robots: { index: false },
}

export default function PortfolioPage() {
  return <PortfolioRedirect />
}
