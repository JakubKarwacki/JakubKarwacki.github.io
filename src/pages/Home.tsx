import type { CSSProperties, ReactNode } from "react"
import { ContourBackground } from "../components/ContourBackground.tsx"
import { ContributionCard } from "../components/ContributionCard.tsx"
import { Layout } from "../components/Layout.tsx"
import { PATH, POINTS, STATS } from "../data/activity.ts"
import { formatDay, formatInt, formatStreak } from "../data/contributions.ts"
import { PRODUCTS, productPath } from "../data/products.ts"

type Card = { name: string; dot: string; href: string; url: string; note: string }

const CARDS: Card[] = [
  ...PRODUCTS.map((p) => ({
    name: p.name,
    dot: "var(--c-blue)",
    href: productPath(p.slug),
    url: `nxdeploy.com${productPath(p.slug).replace(/\/$/, "")}`,
    note: p.note,
  })),
  {
    name: "NoiseMon",
    dot: "var(--c-cyan)",
    href: "https://noisemon.io",
    url: "noisemon.io",
    note: "mój projekt",
  },
  {
    name: "YesOpen",
    dot: "var(--c-yellow)",
    href: "https://yesopen.com",
    url: "yesopen.com",
    note: "testy · wcześniej frontend",
  },
]

const STEPS = [
  {
    k: "01 · issue #1 → PR #2",
    h: "Najpierw zgłoszenie, potem kod",
    p: "Każda zmiana ma issue, a pull request je zamyka, z podsumowaniem i planem testów.",
  },
  {
    k: "02 · cron · dispatch",
    h: "Automaty robią resztę",
    p: "Deploy startuje sam każdej nocy, a w razie potrzeby ręcznie z zakładki Actions.",
  },
  {
    k: "03 · strict",
    h: "Typy i formatowanie w CI",
    p: "TypeScript w trybie strict, typecheck i Prettier przy każdej zmianie.",
  },
]

const AWARDS = [
  {
    c: "var(--c-yellow)",
    b: "2. miejsce",
    t: "krajowy etap James Dyson Award 2024, system rehabilitacji ReVitalize",
  },
  {
    c: "var(--c-blue)",
    b: "1. miejsce",
    t: "najlepsza praca studentów I i II roku na konferencji naukowej",
  },
  { c: "var(--c-purple)", b: "1. i 2. miejsce", t: "konkurs Rektora WAT" },
  {
    c: "var(--c-green)",
    b: "5 konferencji",
    t: "naukowych z kołem Biocybernetyki i Inżynierii Biomedycznej WAT",
  },
]

type Entry = { when: string; title: string; org: string; text: string }

const WORK: Entry[] = [
  {
    when: "07.2026 – obecnie",
    title: "Solution Architect",
    org: "BookingHost",
    text: "Projektuję rozwiązania, pracuję z modelami AI i zajmuję się reverse engineeringiem.",
  },
  {
    when: "08.2022 – 07.2025",
    title: "Trener programowania",
    org: "Giganci Programowania",
    text: "Prowadziłem zajęcia z programowania dla dzieci i młodzieży oraz dbałem o zaplecze techniczne zajęć.",
  },
  {
    when: "06.2022 – 08.2022",
    title: "Tester oprogramowania",
    org: "Lionbridge Poland",
    text: "Poza testami odpowiadałem za techniczną stronę testów na Nintendo Switch: dystrybucję buildów i instalację wersji na urządzeniach.",
  },
  {
    when: "08.2021",
    title: "Praktykant",
    org: "TP Teltech",
    text: "Wspierałem zespół techniczny w diagnozowaniu i naprawie sieci telekomunikacyjnych.",
  },
]

const STUDY: Entry[] = [
  {
    when: "obecnie",
    title: "Programowanie z elementami AI",
    org: "WSKZ",
    text: "Studia w toku.",
  },
  {
    when: "09.2018 – 04.2022",
    title: "Technik informatyk",
    org: "Technikum Elektroniczne nr 3 w Warszawie",
    text: "Sprzęt, systemy operacyjne, programowanie i sieci komputerowe. Certyfikat Europass.",
  },
]

function Eyebrow({ n, color, children }: { n: string; color: string; children: ReactNode }) {
  return (
    <span className="jk-eyebrow jk-eyebrow-row">
      <span style={{ color }}>{n}</span>
      {children}
    </span>
  )
}

function Timeline({ title, items }: { title: string; items: Entry[] }) {
  return (
    <div>
      <h3 className="jk-mono jk-tl-title">{title}</h3>
      <ol className="jk-tl">
        {items.map((e) => (
          <li key={e.when + e.title}>
            <span className="jk-mono when">{e.when}</span>
            <div className="jk-fact">
              <h4>
                {e.title} <span className="jk-dim">· {e.org}</span>
              </h4>
              <p>{e.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

const bullet = (color: string): CSSProperties => ({ background: color })

export function Home() {
  const stat = (value: string, label: string, color: string) => (
    <div className="jk-stat" key={label}>
      <b>{value}</b>
      <span className="jk-mono">
        <i aria-hidden="true" style={bullet(color)} />
        {label}
      </span>
    </div>
  )
  return (
    <Layout>
      <main>
        <section className="jk-wrap jk-hero">
          <ContourBackground />
          <span className="jk-mono jk-hero-chip">
            Solution Architect · AI · reverse engineering · IoT
          </span>
          <h1>
            Buduję rzeczy, które <span className="jk-dim">same się</span> aktualizują
          </h1>
          <p>
            Jestem Solution Architectem w BookingHost. Na co dzień pracuję z modelami AI, zajmuję
            się reverse engineeringiem i buduję rozwiązania IoT. Studiuję programowanie z elementami
            AI na WSKZ.
          </p>
          <a
            className="jk-award"
            href="https://www.jamesdysonaward.org/pl-PL/2024/project/revitalize"
          >
            <svg
              aria-hidden="true"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#EDEDED"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="9" r="6" />
              <path d="M8.5 14l-1.5 7 5-3 5 3-1.5-7" />
            </svg>
            <span>
              <span style={{ color: "var(--text)" }}>ReVitalize</span> · 2. miejsce w Polsce, James
              Dyson Award 2024
            </span>
          </a>
          <div className="jk-btn-row">
            <a className="jk-btn jk-btn--primary" href="/projects/">
              Zobacz projekty
            </a>
            <a className="jk-btn jk-btn--ghost" href="#co-buduje">
              Co buduję
            </a>
          </div>
          <div className="jk-stats">
            {stat(formatInt(STATS.total), "KONTRYBUCJE / ROK", "var(--c-blue)")}
            {stat(
              formatInt(STATS.peak),
              `NAJLEPSZY DZIEŃ · ${formatDay(STATS.peakDate).toUpperCase()}`,
              "var(--c-purple)",
            )}
            {stat(formatStreak(STATS.longest.days), "NAJDŁUŻSZA SERIA", "var(--c-green)")}
            {stat(
              formatStreak(STATS.current.days),
              `OBECNA SERIA · ${formatDay(STATS.current.end).toUpperCase()}`,
              "var(--c-yellow)",
            )}
          </div>
        </section>

        <section id="co-buduje" className="jk-band jk-band--both">
          <div className="jk-wrap jk-block jk-block--lg">
            <div className="jk-section-head">
              <Eyebrow n="01" color="var(--c-blue)">
                PROJEKTY
              </Eyebrow>
              <h2>
                Kod, który <span className="jk-dim">sam się</span>
                <br />
                utrzymuje
              </h2>
            </div>
            <div className="jk-grid jk-grid--220">
              {CARDS.map((c) => (
                <a className="jk-surface jk-link-card" href={c.href} key={c.name}>
                  <span className="top">
                    <span className="name">
                      <span className="dot" aria-hidden="true" style={bullet(c.dot)} />
                      {c.name}
                    </span>
                    <span aria-hidden="true" style={{ color: "var(--text-3)" }}>
                      ↗
                    </span>
                  </span>
                  <span className="jk-mono url">{c.url}</span>
                  <span className="note">{c.note}</span>
                </a>
              ))}
            </div>
            <div className="jk-grid jk-grid--340">
              <ContributionCard stats={STATS} points={POINTS} path={PATH} />
            </div>
          </div>
        </section>

        <section id="jak-pracuje">
          <div className="jk-wrap jk-block">
            <div className="jk-section-head">
              <Eyebrow n="02" color="var(--c-purple)">
                PROCES
              </Eyebrow>
              <h2>
                Widać to <span className="jk-dim">w historii</span> commitów
              </h2>
            </div>
            <div className="jk-grid jk-grid--260">
              {STEPS.map((s) => (
                <div className="jk-step" key={s.k}>
                  <span className="jk-mono k">{s.k}</span>
                  <h3>{s.h}</h3>
                  <p>{s.p}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="doswiadczenie" className="jk-band">
          <div className="jk-wrap jk-block">
            <div className="jk-section-head">
              <Eyebrow n="03" color="var(--c-green)">
                DOŚWIADCZENIE
              </Eyebrow>
              <h2>
                Od sieci i testów <span className="jk-dim">do architektury</span>
              </h2>
            </div>
            <div className="jk-grid jk-grid--200">
              {AWARDS.map((a) => (
                <div className="jk-surface jk-award-card" key={a.b}>
                  <b style={{ color: a.c }}>{a.b}</b>
                  <span>{a.t}</span>
                </div>
              ))}
            </div>
            <div className="jk-grid--340-wide jk-grid">
              <Timeline title="PRACA" items={WORK} />
              <div>
                <Timeline title="NAUKA" items={STUDY} />
                <p style={{ margin: "20px 0 0", fontSize: 14, color: "var(--text-2)" }}>
                  Języki: polski (ojczysty), angielski (zaawansowany), hiszpański (podstawowy). Po
                  godzinach: druk 3D i przeróbki własnej drukarki.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="kontakt" style={{ borderTop: "1px solid var(--line-faint)" }}>
          <div className="jk-wrap jk-cta-block" style={{ paddingBlock: 96 }}>
            <h2>
              Masz projekt <span className="jk-dim">albo błąd</span> do zbadania?
            </h2>
            <p>Chętnie porozmawiam o modelach AI, reverse engineeringu i IoT.</p>
            <div className="jk-btn-row">
              <a className="jk-btn jk-btn--primary" href="mailto:awdykowicz.jakub@gmail.com">
                awdykowicz.jakub@gmail.com
              </a>
              <a className="jk-btn jk-btn--ghost" href="https://github.com/JakubKarwacki">
                GitHub
              </a>
              <a
                className="jk-btn jk-btn--ghost"
                href="https://www.linkedin.com/in/jakub-karwacki/"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  )
}
