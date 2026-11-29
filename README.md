# nxdeploy.com

Osobista strona Jakuba Karwackiego na GitHub Pages (`https://nxdeploy.com/`, `public/CNAME`).
Odwzorowuje makiety `site-design` (Home, Projekty) po polsku i dodaje statyczne strony projektów.

Stack: Vite, React 19, TypeScript (strict), czcionki Mona Sans i JetBrains Mono (`@fontsource-variable`).

## Ścieżki

| Ścieżka                  | Plik w `dist`                     |
| ------------------------ | --------------------------------- |
| `/`                      | `index.html`                      |
| `/projects/`             | `projects/index.html`             |
| `/projects/bookinghost/` | `projects/bookinghost/index.html` |
| `/projects/yesgen/`      | `projects/yesgen/index.html`      |
| `/projects/freshspin/`   | `projects/freshspin/index.html`   |

Każda ścieżka to osobny plik (prerender, bez fallbacku 404). Ścieżek `/BookingHost` i `/YesGen` strona nie
generuje: należą do produkcyjnych aplikacji na tej samej domenie.

## Development

```sh
pnpm install
pnpm dev          # http://localhost:5173
pnpm check        # lint + format:check + typecheck + test + build (to samo robi CI)
pnpm build        # vite build (klient) + vite build --ssr + scripts/prerender.ts
pnpm preview      # podgląd dist
```

Dodanie strony: wpis w `src/data/products.ts` (produkt) albo `src/routes.ts`; prerender bierze listę z `ROUTES`.

## Dane

`public/contributions.json` (`[{date,count}]`) generuje `scripts/fetch-contributions.ts` z GitHub GraphQL
(`GITHUB_TOKEN`). Workflow `deploy.yml` odświeża je przy każdym pushu na `main`, codziennie (cron) i ręcznie,
po czym buduje i wdraża stronę. Przy błędzie skrypt zostawia istniejący plik i kończy się kodem 0.
Liczby aktywności (rok, rekord dnia, serie) i wykres „Rok w kontrybucjach” liczy `src/data/contributions.ts`
w momencie buildu. Lokalnie: `GITHUB_TOKEN=<token> pnpm fetch-contributions`.
