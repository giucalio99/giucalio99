/**
 * ============================================================
 *  CONFIGURAZIONE GENERALE DEL SITO
 *  Quasi tutti i testi "fissi" stanno qui: modifica questo file
 *  per nome, ruolo, contatti, link e tema di default.
 *  Tutto ciò che è marcato TODO è un segnaposto da sostituire.
 * ============================================================
 */

export type ThemeId = "midnight" | "paper" | "terminal" | "polimi";

export const site = {
  // --- Identità -------------------------------------------------
  name: "Giuseppe Calio", // TODO: verifica nome/cognome (accenti!)
  initials: "GC",
  role: "TODO: Ruolo (es. MSc Student / PhD Candidate)",
  shortAffiliation: "TODO: Istituzione", // mostrato sotto il nome nell'header
  affiliation: "TODO: Dipartimento, Università",
  address: "TODO: Indirizzo, Città",
  description: "TODO: una frase che descrive te e il tuo lavoro (usata per i motori di ricerca).",

  // --- Contatti -------------------------------------------------
  email: "todo@example.com", // TODO
  cvFile: "cv.pdf", // file dentro /public

  // Link esterni (footer + pagina Contact). Togli quelli che non usi.
  links: [
    { label: "GitHub", href: "https://github.com/giucalio99" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/TODO" },
    { label: "Google Scholar", href: "https://scholar.google.com/TODO" },
  ],

  // --- Home: hero -----------------------------------------------
  photo: "images/profile-placeholder.svg", // dentro /public
  heroInterests: [
    "TODO: interesse di ricerca 1",
    "TODO: interesse di ricerca 2",
    "TODO: interesse di ricerca 3",
  ],
  // Striscia di "meta-info" in fondo all'hero
  heroMeta: [
    { k: "Currently", v: "TODO" },
    { k: "Field", v: "TODO" },
    { k: "Focus", v: "TODO" },
    { k: "Based in", v: "TODO" },
  ],

  // --- Home: call to action finale ------------------------------
  cta: {
    title: "Working on something",
    highlight: "interesting?",
    text: "TODO: una o due frasi su che tipo di collaborazioni / contatti ti interessano.",
  },

  // --- Tema -----------------------------------------------------
  // Tema usato di default. Opzioni: "midnight" | "paper" | "terminal" | "polimi"
  defaultTheme: "midnight" as ThemeId,
  // Mostra il selettore di tema nel footer (mettilo a false quando hai scelto).
  showThemePicker: true,
};

/** Voci del menu di navigazione (ordine = ordine nel menu). */
export const nav = [
  { href: "/", label: "Home" },
  { href: "/research/", label: "Research" },
  { href: "/publications/", label: "Publications" },
  { href: "/teaching/", label: "Teaching" },
  { href: "/news/", label: "News" },
  { href: "/contact/", label: "Contact" },
];

/** Temi disponibili (etichetta mostrata nel selettore). */
export const themes: { id: ThemeId; label: string }[] = [
  { id: "midnight", label: "Midnight" },
  { id: "paper", label: "Paper" },
  { id: "terminal", label: "Terminal" },
  { id: "polimi", label: "Polimi" },
];
