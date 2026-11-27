"use client"

import { BusinessCard, useCopyEmail } from "@/components/studio-file/business-card"
import { Ext, Sheet } from "@/components/studio-file/sheet"
import { contact, studioEmail } from "@/lib/studio-file"

/** § 11: how to reach the studio. The address copies with one click. */
export function ContactSheet() {
  const { copied, copy } = useCopyEmail()
  return (
    <Sheet id="contact">
      <div className="sf-contact">
        <div>
          <p className="sf-lead">{contact.message}</p>
          <p className="sf-mail">
            <a href={`mailto:${studioEmail}`}>{studioEmail}</a>
          </p>
          <p className="sf-actions">
            <button type="button" className="sf-btn" onClick={copy}>
              {copied ? "Copied" : "Copy the address"}
            </button>
            <a className="sf-btn sf-btn-quiet" href={`mailto:${studioEmail}`}>
              Open in your mail app
            </a>
            <span role="status" className="sf-sr">
              {copied ? "Email address copied" : ""}
            </span>
          </p>
        </div>
        <BusinessCard className="sf-contact-card" />
      </div>

      <h3 className="sf-h3">Elsewhere</h3>
      <ul className="sf-elsewhere">
        {contact.elsewhere.map((l) => (
          <li key={l.label}>
            <span className="sf-elsewhere-site">{l.label}</span>
            <Ext href={l.href}>{l.handle}</Ext>
            <span className="sf-elsewhere-what">{l.what}</span>
          </li>
        ))}
      </ul>
    </Sheet>
  )
}
