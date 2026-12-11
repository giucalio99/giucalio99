# Struttura del sito

Sito statico fatto con **Astro** e **Tailwind CSS 4**, pubblicato su GitHub Pages da una GitHub Action.
URL: https://giucalio99.github.io/giucalio99/

## Albero dei file

```
astro.config.mjs            Config di Astro: URL del sito e "base" (/giucalio99)
package.json                Dipendenze e comandi (dev, build, preview)
.github/workflows/deploy.yml  Build e pubblicazione automatica a ogni push su main
README.md                   README del profilo GitHub (NON fa parte del sito)

public/                     File copiati così come sono
  cv.pdf                    Il tuo CV (segnaposto: sostituiscilo)
  favicon.svg               Icona della scheda
  images/                   Foto e immagini (profile-placeholder.svg = foto segnaposto)

src/
  config/site.ts            ★ Testi generali: nome, ruolo, email, link, hero, CTA, menu, tema
  data/
    research.ts             ★ Aree di ricerca (card in Home + pagina Research) e progetti
    news.ts                 ★ News (Home mostra le prime 4, /news tutte)
    teaching.ts             ★ Corsi e tesi
    publications.bib        ★ Pubblicazioni in BibTeX
  pages/                    Una pagina = un file = un URL
    index.astro             Home: hero, aree, news recenti, call to action
    research.astro          /research/
    publications.astro      /publications/ (letta dal .bib, raggruppata per anno)
    teaching.astro          /teaching/
    news.astro              /news/
    contact.astro           /contact/
    404.astro               Pagina "non trovata"
  layouts/SiteLayout.astro  Struttura comune: <head>, header con menu, footer
  components/
    PageHeader.astro        Titolo grande delle pagine interne
    SectionTitle.astro      Titolo di sezione "— Etichetta"
    InterestCards.astro     Card delle aree di ricerca
    NewsFeed.astro          Lista di news espandibili
    ThemePicker.astro       Selettore di tema nel footer
  lib/
    url.ts                  url("/pagina/") → aggiunge il prefisso /giucalio99
    bibtex.ts               Legge publications.bib
  styles/
    global.css              Stili globali e collegamento colori ↔ Tailwind
    themes.css              ★ I 4 temi (colori, font, arrotondamenti, sfondo)
```
I file con ★ sono quelli che modificherai di solito. Cerca `TODO` per trovare tutti i segnaposto.

## Dove cambio cosa

| Voglio cambiare… | File |
|---|---|
| Nome, ruolo, affiliazione, email, link social | `src/config/site.ts` |
| Testi dell'hero (interessi, meta-info) e del riquadro finale | `src/config/site.ts` (`heroInterests`, `heroMeta`, `cta`) |
| Foto profilo | metti il file in `public/images/` e aggiorna `photo` in `site.ts` |
| CV | sostituisci `public/cv.pdf` (stesso nome) |
| Aree di ricerca / progetti | `src/data/research.ts` (immagini in `public/images/`, campo `image`) |
| News | `src/data/news.ts` (la più recente in cima) |
| Insegnamento | `src/data/teaching.ts` |
| Pubblicazioni | incolla il BibTeX in `src/data/publications.bib` (il tuo cognome viene evidenziato) |
| Voci del menu | `nav` in `src/config/site.ts` |
| Titoli/sottotitoli delle pagine | il `PageHeader` dentro ogni file in `src/pages/` |
| Header / footer | `src/layouts/SiteLayout.astro` |

## Temi
- Disponibili: **midnight** (scuro viola), **paper** (chiaro editoriale), **terminal** (scuro verde, mono), **polimi** (chiaro blu).
- **Tema di default:** `defaultTheme` in `src/config/site.ts`.
- **Togliere il selettore** dal footer quando hai scelto: `showThemePicker: false`.
- **Modificare un tema:** cambia le variabili nel suo blocco `[data-theme="..."]` in `src/styles/themes.css`
  (`--primary` colore principale, `--accent` secondario, `--font-display` font dei titoli, `--radius-big` arrotondamento, ecc.).
- **Nuovo tema:** copia un blocco in `themes.css`, rinominalo, poi aggiungilo a `themes` e al tipo `ThemeId` in `site.ts`.
- Nuovi font: `npm install @fontsource-variable/<nome>` e importalo in cima a `SiteLayout.astro`.

## Aggiungere una pagina
1. Crea `src/pages/nome.astro` copiando ad esempio `news.astro` (diventa `/nome/`).
2. Aggiungi `{ href: "/nome/", label: "Nome" }` a `nav` in `site.ts`.
3. Per i link interni usa sempre `url("/percorso/")` (gestisce il prefisso `/giucalio99`).

## Comandi
```bash
npm install        # una volta sola
npm run dev        # anteprima live su http://localhost:4321/giucalio99/
npm run build      # genera il sito in dist/
npm run preview    # serve dist/ in locale
```

## Pubblicazione
- Su GitHub, una volta: **Settings → Pages → Source: GitHub Actions**.
- Poi ogni `git push` su `main` ricostruisce e pubblica il sito (tab *Actions* per vedere l'esito).
- Se sposti il sito in un repo `giucalio99.github.io`, imposta `base: "/"` in `astro.config.mjs`.
