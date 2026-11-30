export type Category = "prod" | "web" | "iot"
export type Filter = "all" | Category
export type Kind = "własny" | "fork" | "zgłoszenie" | "udział"

export type Project = {
  id: number
  name: string
  kind: Kind
  cats: Category[]
  date: string
  /** Strona wewnętrzna (`/projects/<slug>/`) albo adres zewnętrzny. */
  href: string
  cta: string
  desc: string
  tags: string[]
}

/** Kolory znaczników technologii (jak w makiecie SkyProjects); brak wpisu = szary. */
export const TAG_COLORS: Record<string, string> = {
  Angular: "#dd0031",
  Go: "#00add8",
  "Cloud Run": "#4285f4",
  Firestore: "#ffca28",
  SQLite: "#56b6c2",
  "ESP32-C6": "#e7352c",
  GPU: "#76b900",
  React: "#61dafb",
  TypeScript: "#3178c6",
  ffmpeg: "#5cb85c",
  Postgres: "#6b9bd1",
  czujniki: "#56b6c2",
  elektronika: "#e5c07b",
  rehabilitacja: "#98c379",
  testy: "#e5c07b",
  frontend: "#c678dd",
  prototyp: "#8e8e93",
  C: "#a8b9cc",
}

export const KIND_COLORS: Record<Kind, string> = {
  własny: "#61afef",
  fork: "#c678dd",
  zgłoszenie: "#e06c75",
  udział: "#e5c07b",
}

export const tagColor = (label: string): string => TAG_COLORS[label] ?? "#8e8e93"

export const FILTERS: readonly { id: Filter; label: string }[] = [
  { id: "all", label: "Wszystkie" },
  { id: "prod", label: "Produkty" },
  { id: "web", label: "Web" },
  { id: "iot", label: "IoT" },
]

export const PROJECTS: readonly Project[] = [
  {
    id: 20,
    name: "BookingHost",
    kind: "własny",
    cats: ["prod", "web"],
    date: "2026",
    href: "/projects/bookinghost/",
    cta: "Szczegóły →",
    desc: "CRM firmy BookingHost w jednym monorepo: aplikacja Angular, backend Go na Cloud Run z Firestore i jeden kontrakt OpenAPI, z którego powstają typy po obu stronach.",
    tags: ["Angular", "Go", "Cloud Run", "Firestore", "OpenAPI"],
  },
  {
    id: 21,
    name: "YesGen",
    kind: "własny",
    cats: ["prod", "web"],
    date: "2026",
    href: "/projects/yesgen/",
    cta: "Szczegóły →",
    desc: "Z krótkiego filmu referencyjnego (Shorts, TikTok, Reels) robi gotowy skecz 9:16, w którym marka klienta jest puentą: scenariusz, głosy, ujęcia i montaż. Maszyny GPU startują i znikają same. Platforma dla YesOpen.",
    tags: ["Go", "Angular", "Cloud Run", "GPU", "ffmpeg"],
  },
  {
    id: 22,
    name: "FreshSpin",
    kind: "własny",
    cats: ["prod", "web"],
    date: "2026",
    href: "/projects/freshspin/",
    cta: "Szczegóły →",
    desc: "Pozyskiwanie klientów dla branży noclegowej i firm sprzątających w Warszawie: łączy rejestry publiczne (KRS, CEIDG, CWOH) w jedną bazę i podaje leady zespołowi sprzedaży w aplikacji z modułem CRM.",
    tags: ["Go", "SQLite", "Angular", "Cloud Run"],
  },
  {
    id: 24,
    name: "NoiseMon",
    kind: "własny",
    cats: ["prod", "iot"],
    date: "2026",
    href: "/projects/noisemon/",
    cta: "Szczegóły →",
    desc: "Czujnik hałasu dla apartamentów: mierzy dźwięk całą dobę, wykrywa imprezy analizą FFT i eskaluje alert, najpierw do gościa, potem do obsługi.",
    tags: ["ESP32-C6", "C", "Go", "TimescaleDB", "React"],
  },
  {
    id: 23,
    name: "YesOpen",
    kind: "udział",
    cats: ["prod", "web"],
    date: "2026",
    href: "https://yesopen.com",
    cta: "yesopen.com →",
    desc: "Usługa, która prowadzi wizytówkę Google lokalnej firmy: aktualizuje profil, odpowiada na opinie i publikuje posty. Dziś wspieram testowanie; w fazie prototypu byłem programistą frontendu.",
    tags: ["testy", "frontend", "prototyp"],
  },
  {
    id: 8,
    name: "ReVitalize",
    kind: "własny",
    cats: ["iot"],
    date: "2024",
    href: "https://www.jamesdysonaward.org/pl-PL/2024/project/revitalize",
    cta: "James Dyson Award →",
    desc: "System czujników wspierający rehabilitację medyczną: skraca powrót do zdrowia i motywuje do regularnych, poprawnie wykonywanych ćwiczeń. 2. miejsce w krajowym etapie konkursu Nagroda Jamesa Dysona 2024, projekt z Kacprem Zajdlem.",
    tags: ["czujniki", "elektronika", "rehabilitacja"],
  },
]

export const isInternal = (href: string): boolean => href.startsWith("/")

export function filterProjects(projects: readonly Project[], filter: Filter): readonly Project[] {
  return filter === "all" ? projects : projects.filter((p) => p.cats.includes(filter))
}

export function filterCount(projects: readonly Project[], filter: Filter): number {
  return filterProjects(projects, filter).length
}
