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
  name: "Giuseppe Caliò", // TODO: verifica nome/cognome (accenti!)
  initials: "GC",
  role: "POSTDOCTORAL RESERACHER", // mostrato sotto il nome nell'header
  shortAffiliation: "PostDoc, MOX - Polimi", // mostrato sotto il nome nell'header
  affiliation: "MOX, Department of Mathematics, Politecnico di Milano",
  address: "Via Edoardo Bonardi 9, 20133 Milano, Italy",
  description: "TODO: una frase che descrive te e il tuo lavoro (usata per i motori di ricerca).",

  // --- Contatti -------------------------------------------------
  email: "giuseppe.calio@polimi.it", // TODO
  cvFile: "CV.pdf", // file dentro /public

  // Link esterni (footer + pagina Contact). Togli quelli che non usi.
  links: [
    { label: "GitHub", href: "https://github.com/giucalio99" },
    { label: "LinkedIn", href: "https://it.linkedin.com/in/giuseppecalio" },
    { label: "Google Scholar", href: "https://scholar.google.com/citations?user=QqALy_sAAAAJ&hl=it" },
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
    { k: "Currently", v: "PostDoc, MOX - Polimi" },
    { k: "Field", v: "Applied Mathematics" },
    { k: "Focus", v: "Low Temperature Plasma" },
    { k: "Based in", v: "Milano, Italy" },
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
