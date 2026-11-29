import type { CSSProperties } from "react"
import { Layout } from "../components/Layout.tsx"
import type { Product as ProductData } from "../data/products.ts"
import { KIND_COLORS, tagColor } from "../data/projects.ts"

export function Product({ product: p }: { product: ProductData }) {
  return (
    <Layout current="projects" large>
      <main className="jk-wrap jk-product">
        <div className="jk-page-head">
          <p className="jk-mono path">~/projekty/{p.slug}</p>
          <div className="title-row">
            <h1>{p.name}</h1>
            <span className="jk-kind" style={{ "--c": KIND_COLORS[p.kind] } as CSSProperties}>
              {p.kind}
            </span>
          </div>
          <p className="lede">{p.summary}</p>
        </div>
        <div className="jk-mono jk-tags" aria-label="Stack">
          {p.stack.map((t) => (
            <span className="jk-tag" style={{ "--c": tagColor(t) } as CSSProperties} key={t}>
              {t}
            </span>
          ))}
        </div>
        <div className="jk-panels">
          <section className="jk-surface jk-panel-card" aria-labelledby="how">
            <h2 id="how">JAK TO DZIAŁA</h2>
            <ul>
              {p.how.map((h) => (
                <li key={h.title}>
                  <b>{h.title}.</b> {h.text}
                </li>
              ))}
            </ul>
          </section>
          <section className="jk-surface jk-panel-card" aria-labelledby="role">
            <h2 id="role">ROLA</h2>
            <p>{p.role}</p>
          </section>
        </div>
        <div className="jk-btn-row">
          <a className="jk-btn jk-btn--primary" href="/projects/">
            ← Wszystkie projekty
          </a>
          {p.links?.map((l) => (
            <a className="jk-btn jk-btn--ghost" href={l.href} key={l.href}>
              {l.label} ↗
            </a>
          ))}
        </div>
      </main>
    </Layout>
  )
}
