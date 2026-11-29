import type { ReactNode } from "react"

type NavItem = { label: string; href: string }

const NAV: NavItem[] = [
  { label: "Projekty", href: "/projects/" },
  { label: "Co buduję", href: "/#co-buduje" },
  { label: "Jak pracuję", href: "/#jak-pracuje" },
  { label: "Doświadczenie", href: "/#doswiadczenie" },
  { label: "Kontakt", href: "/#kontakt" },
]

export function Header({ current }: { current?: "projects" }) {
  return (
    <header className="jk-header">
      <div className="jk-wrap jk-bar">
        <a className="jk-logo" href="/">
          <span className="jk-mark" aria-hidden="true">
            <span style={{ height: 10, background: "var(--text-3)" }} />
            <span style={{ height: 22, background: "var(--text)" }} />
            <span style={{ height: 15, background: "var(--line-3)" }} />
          </span>
          Jakub Karwacki
        </a>
        <nav className="jk-nav" aria-label="Główna nawigacja">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              aria-current={current === "projects" && n.href === "/projects/" ? "page" : undefined}
            >
              {n.label}
            </a>
          ))}
          <a className="jk-cta" href="https://github.com/JakubKarwacki">
            GitHub
          </a>
        </nav>
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="jk-footer">
      <div className="jk-wrap">
        <span>nxdeploy.com</span>
        <span>dane: GitHub · odświeżane co dzień</span>
        <a href="/">← strona główna</a>
      </div>
    </footer>
  )
}

export function Layout({
  children,
  current,
  large = false,
}: {
  children: ReactNode
  current?: "projects"
  large?: boolean
}) {
  return (
    <div className={large ? "jk-page jk-page--lg" : "jk-page"}>
      <Header current={current} />
      {children}
      <Footer />
    </div>
  )
}
