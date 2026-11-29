import { useState, type CSSProperties } from "react"
import { Layout } from "../components/Layout.tsx"
import {
  FILTERS,
  KIND_COLORS,
  PROJECTS,
  filterCount,
  filterProjects,
  tagColor,
  type Filter,
} from "../data/projects.ts"

export function Projects() {
  const [filter, setFilter] = useState<Filter>("all")
  const shown = filterProjects(PROJECTS, filter)
  return (
    <Layout current="projects" large>
      <main className="jk-wrap jk-projects">
        <div className="jk-page-head">
          <p className="jk-mono path">~/projekty</p>
          <h1>Projekty</h1>
          <p className="lede">Własne repozytoria i projekty, przy których pracuję.</p>
        </div>
        <div role="group" aria-label="Filtruj projekty" className="jk-filters">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              className="jk-filter"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
            >
              {f.label}{" "}
              <span className="jk-mono" style={{ opacity: 0.75, fontSize: 12 }}>
                {filterCount(PROJECTS, f.id)}
              </span>
            </button>
          ))}
        </div>
        <div className="jk-list">
          {shown.map((p) => (
            <a className="jk-item" href={p.href} key={p.id}>
              <div className="jk-mono date">{p.date}</div>
              <div className="body">
                <div className="title">
                  <h2>{p.name}</h2>
                  <span className="jk-kind" style={{ "--c": KIND_COLORS[p.kind] } as CSSProperties}>
                    {p.kind}
                  </span>
                </div>
                <p>{p.desc}</p>
                <div className="jk-mono jk-tags">
                  {p.tags.map((t) => (
                    <span
                      className="jk-tag"
                      style={{ "--c": tagColor(t) } as CSSProperties}
                      key={t}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="cta">{p.cta}</div>
            </a>
          ))}
        </div>
      </main>
    </Layout>
  )
}
