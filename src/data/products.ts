import type { Kind } from "./projects.ts"

export type Product = {
  slug: string
  name: string
  kind: Kind
  /** Kolor kropki na kartach w sekcji „Co buduję”. */
  dot: "blue"
  summary: string
  /** Technologie: znaczniki z makiety SkyProjects + elementy z dokumentacji repozytorium. */
  stack: string[]
  how: { title: string; text: string }[]
  role: string
  /** Pozycja w „Co buduję” na stronie głównej. */
  note: string
  links?: { label: string; href: string }[]
}

export const PRODUCTS: readonly Product[] = [
  {
    slug: "bookinghost",
    name: "BookingHost",
    kind: "własny",
    dot: "blue",
    summary:
      "CRM firmy BookingHost w jednym monorepo: aplikacja Angular, backend Go na Cloud Run z Firestore i jeden kontrakt OpenAPI, z którego powstają typy po obu stronach.",
    stack: ["Angular", "Go", "Cloud Run", "Firestore", "OpenAPI", "Firebase Hosting", "Typst"],
    how: [
      {
        title: "Aplikacja",
        text: "Angular (zoneless, signals), serwowany jako statyczny build z Firebase Hosting. Wywołania API trafiają do tego samego originu i są przekierowywane do Cloud Run.",
      },
      {
        title: "Backend",
        text: "Jedna binarka w Go w kontenerze na Cloud Run.",
      },
      {
        title: "Dane",
        text: "Firestore jako jedyny magazyn danych. Dokumenty (pisma urzędowe, wygenerowane wnioski) trafiają na Google Drive, zdjęcia apartamentów do Cloud Storage.",
      },
      {
        title: "Kontrakt",
        text: "Jeden plik OpenAPI opisuje API, a z niego powstają typy po stronie backendu i frontendu.",
      },
      {
        title: "Integracje",
        text: "Zamki TTLock, Tedee i Nuki (z webhookami) oraz usługi Google: OAuth, Gmail, katalog Workspace i geokodowanie. PDF wniosków renderuje Typst.",
      },
    ],
    role: "Własny projekt. Pracuję w BookingHost jako Solution Architect.",
    note: "mój projekt",
    links: [{ label: "Otwórz aplikację", href: "https://nxdeploy.com/BookingHost/" }],
  },
  {
    slug: "yesgen",
    name: "YesGen",
    kind: "własny",
    dot: "blue",
    summary:
      "Z krótkiego filmu referencyjnego (Shorts, TikTok, Reels) robi gotowy skecz 9:16, w którym marka klienta jest puentą: scenariusz, głosy, ujęcia i montaż. Maszyny GPU startują i znikają same. Platforma dla YesOpen.",
    stack: ["Go", "Angular", "Cloud Run", "GPU", "ffmpeg", "Firestore", "Gemini", "Nebius"],
    how: [
      {
        title: "Panel",
        text: "Panel operatora w Angularze, serwowany z Firebase Hosting. Żądania API trafiają do orkiestratora w Go na Cloud Run.",
      },
      {
        title: "Modele",
        text: "Generator scenariuszy, Skryba i klatki obrazu korzystają z modeli Gemini.",
      },
      {
        title: "Maszyny GPU",
        text: "Obliczenia idą na maszynach GPU w Nebius, które orkiestrator uruchamia i zatrzymuje według zadań w kolejce. Na maszynie działa router, Whisper i usługa inferencji.",
      },
      {
        title: "Dane",
        text: "Sesje i profile firm w Firestore. Kolejka zadań i pliki w Cloud Storage, udostępniane przez podpisane adresy URL.",
      },
    ],
    role: "Własny projekt: platforma dla YesOpen.",
    note: "mój projekt",
  },
  {
    slug: "freshspin",
    name: "FreshSpin",
    kind: "własny",
    dot: "blue",
    summary:
      "Pozyskiwanie klientów dla branży noclegowej i firm sprzątających w Warszawie: łączy rejestry publiczne (KRS, CEIDG, CWOH) w jedną bazę i podaje leady zespołowi sprzedaży w aplikacji z modułem CRM.",
    stack: ["Go", "SQLite", "Angular", "Cloud Run", "Firestore"],
    how: [
      {
        title: "Źródła",
        text: "CWOH (dane.gov.pl), CEIDG v2, KRS (API Ministerstwa Sprawiedliwości) i Biała Lista MF.",
      },
      {
        title: "Baza",
        text: "SQLite z FTS5 (sterownik modernc, bez CGO). Porównanie kolejnych snapshotów wskazuje nowe i wygasłe firmy oraz reaktywacje.",
      },
      {
        title: "Wzbogacanie",
        text: "Heurystyki kontaktów, weryfikacja MX/SMTP, scoring i opcjonalnie Gemini. Osobny crawler sprawdza strony WWW leadów i wyciąga z nich kontakty.",
      },
      {
        title: "Aplikacja",
        text: "Angular (standalone, zoneless, OnPush) z modułem CRM: status leada, właściciel, aktywności. Stan sprzedażowy trzyma Firestore. Logowanie przez token Google i listę dozwolonych adresów e-mail.",
      },
      {
        title: "Wdrożenie",
        text: "Cloud Run ze skalowaniem do zera.",
      },
    ],
    role: "Własny projekt.",
    note: "mój projekt",
  },
]

export const findProduct = (slug: string): Product | undefined =>
  PRODUCTS.find((p) => p.slug === slug)

export const productPath = (slug: string): string => `/projects/${slug}/`
