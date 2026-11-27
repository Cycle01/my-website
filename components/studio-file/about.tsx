import { Facts, Sheet } from "@/components/studio-file/sheet"
import { about, goals, skills } from "@/lib/studio-file"

/** § 8: a plain profile page: who, what with, and where the studio is going. */
export function AboutSheet() {
  return (
    <Sheet id="about" aliases={["studio"]}>
      <div className="sf-about">
        <div className="sf-about-text">
          <p className="sf-greeting">{about.greeting}</p>
          <p className="sf-lead">{about.text[0]}</p>
          {about.text.slice(1).map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>

        <aside className="sf-record-card" aria-label="Studio at a glance">
          <Facts items={about.facts} />
          <ul className="sf-stats">
            {about.stats.map((s) => (
              <li key={s.label}>
                <b>{s.value}</b>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      <h3 className="sf-h3">Skills and tools</h3>
      <p className="sf-intro">
        {skills.intro}
      </p>
      <div className="sf-skills">
        {skills.groups.map((g) => (
          <section key={g.title} aria-label={g.title}>
            <h4>{g.title}</h4>
            <ul>
              {g.skills.map((s) => (
                <li key={s.name}>
                  {s.name}
                  {s.note && <em>{s.note}</em>}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <h3 className="sf-h3">{goals.title}</h3>
      <p className="sf-intro">{goals.intro}</p>
      <ol className="sf-goals">
        {goals.list.map((g, i) => (
          <li key={g.title}>
            <span className="sf-goal-no">{String(i + 1).padStart(2, "0")}</span>
            <span className="sf-goal-zh sf-brush" lang="zh-Hans">
              {g.zh}
            </span>
            <div>
              <h4>{g.title}</h4>
              <p>{g.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Sheet>
  )
}
