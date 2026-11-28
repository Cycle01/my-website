import type { ReactNode } from "react"
import type { Block } from "@/lib/privacy"

const LINK = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g

/** Text with [label](https://...) links turned into real ones. */
export function Rich({ text }: { text: string }) {
  const out: ReactNode[] = []
  let last = 0
  for (const m of text.matchAll(LINK)) {
    if (m.index > last) out.push(text.slice(last, m.index))
    out.push(
      <a key={m.index} href={m[2]} target="_blank" rel="noopener noreferrer">
        {m[1]}
      </a>,
    )
    last = m.index + m[0].length
  }
  if (last < text.length) out.push(text.slice(last))
  return <>{out}</>
}

/** One block of a policy: a paragraph, a list, or a two-column table. */
export function PolicyBlock({ block }: { block: Block }) {
  if ("p" in block)
    return (
      <p>
        <Rich text={block.p} />
      </p>
    )
  if ("list" in block)
    return (
      <ul>
        {block.list.map((item) => (
          <li key={item.slice(0, 40)}>
            <Rich text={item} />
          </li>
        ))}
      </ul>
    )
  // Roles are spelled out so the table stays a table to screen readers when phones stack its rows.
  const { head, rows } = block.table
  return (
    <table className="pp-table" role="table">
      <thead role="rowgroup">
        <tr role="row">
          <th role="columnheader" scope="col">
            {head[0]}
          </th>
          <th role="columnheader" scope="col">
            {head[1]}
          </th>
        </tr>
      </thead>
      <tbody role="rowgroup">
        {rows.map(([a, b]) => (
          <tr key={a} role="row">
            <td role="cell">{a}</td>
            <td role="cell">
              <Rich text={b} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
