import type { CSSProperties, ReactNode } from "react"
import { asset } from "@/lib/asset"
import { contactEmail } from "@/lib/privacy"
import "./privacy.css"

/* CSS url() doesn't get the GitHub Pages base path, so the paper comes in through custom properties. */
const paper = {
  "--pp-tex": `url(${asset("/images/file/page.webp")})`,
  "--pp-tex-dark": `url(${asset("/images/file/page-dark.webp")})`,
} as CSSProperties

/*
  The privacy pages. The store listings link here, so these pages stand on
  their own: their own stylesheet, nothing imported from the main page's
  design. Light or dark paper follows the visitor's choice on the main site
  (the boot script in the root layout sets it).
*/
export default function PrivacyLayout({ children }: { children: ReactNode }) {
  return (
    <div className="pp" style={paper}>
      <header className="pp-top">
        <a className="pp-home" href={asset("/")}>
          Cycle&apos;s Studios
        </a>
        <a className="pp-all" href={asset("/privacy/")}>
          Privacy policies
        </a>
      </header>
      <main className="pp-main">{children}</main>
      <footer className="pp-foot">
        <p>
          Cycle&apos;s Studios · <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
        </p>
      </footer>
    </div>
  )
}
