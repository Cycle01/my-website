import type { CSSProperties } from "react"
import "./studio-file.css"
import { AboutSheet } from "@/components/studio-file/about"
import { ArchiveSheet } from "@/components/studio-file/archive"
import { ContactSheet } from "@/components/studio-file/contact"
import { FolderController } from "@/components/studio-file/controller"
import { CoverSheet } from "@/components/studio-file/cover-sheet"
import { FlingItSheet } from "@/components/studio-file/fling-it"
import { TabStrip } from "@/components/studio-file/folder"
import { ForMomSheet } from "@/components/studio-file/for-mom"
import { GamesSheet } from "@/components/studio-file/games"
import { JamsSheet } from "@/components/studio-file/jams"
import { NotesSheet } from "@/components/studio-file/notes"
import { NowSheet } from "@/components/studio-file/now"
import { PhotosSheet } from "@/components/studio-file/photos"
import { PropDefs } from "@/components/studio-file/props"
import { SectionWheel } from "@/components/studio-file/section-wheel"
import { ToolsSheet } from "@/components/studio-file/tools"
import { asset } from "@/lib/asset"
import { forMom } from "@/lib/studio-file"

/* Texture paths live here because CSS url() doesn't get the GitHub Pages base path. */
const textures = {
  "--tex-page": `url(${asset("/images/file/page.webp")})`,
  "--tex-manila": `url(${asset("/images/file/manila.webp")})`,
  "--tex-rice": `url(${asset("/images/file/ricepaper.webp")})`,
  "--tex-page-dark": `url(${asset("/images/file/page-dark.webp")})`,
  "--tex-rice-dark": `url(${asset("/images/file/ricepaper-dark.webp")})`,
} as CSSProperties

/*
  Cycle's Studios, kept as a studio file. The paper is the whole page: one
  sheet per section, each with its divider tab, and the dividers pinned along
  the top edge so you can jump anywhere.
*/
export default function StudioFilePage() {
  return (
    <div className="sf" style={textures}>
      <PropDefs />
      <FolderController />
      <a href="#now" className="sf-skip">
        Skip to the first section
      </a>
      <TabStrip />
      <SectionWheel />

      <main id="main">
        {/* The first page slides over the cover; they share this box so the cover only waits while it does. */}
        <div className="sf-opening">
          <CoverSheet />
          <NowSheet />
        </div>
        <GamesSheet />
        <FlingItSheet />
        <PhotosSheet />
        <ArchiveSheet />
        <JamsSheet />
        <ToolsSheet />
        <AboutSheet />
        <NotesSheet />
        <ForMomSheet />
        <ContactSheet />
      </main>

      <footer className="sf-end">
        <p className="sf-end-zh sf-brush" lang="zh-Hans">
          {forMom.signoff.zh}
        </p>
        <p>
          © {new Date().getFullYear()} Cycle&apos;s Studios ·{" "}
          <a href={asset("/privacy/")} className="sf-link">
            Privacy policies
          </a>{" "}
          ·{" "}
          <a href="#top" className="sf-link">
            Back to top ↑
          </a>
        </p>
      </footer>
    </div>
  )
}
