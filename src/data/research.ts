/**
 * AREE DI RICERCA
 * Usate sia nelle card della Home ("What I work on") sia nella pagina Research.
 * - image: percorso dentro /public (lascia "" per usare un riquadro decorativo)
 * - summary: testo breve per la card in Home
 * - body: paragrafi per la pagina Research
 */
export interface ResearchArea {
  id: string;
  tag: string;
  title: string;
  summary: string;
  body: string[];
  image?: string;
}

export const researchAreas: ResearchArea[] = [
  {
    id: "area-1",
    tag: "TODO tag",
    title: "TODO: Area di ricerca 1",
    summary: "TODO: descrizione breve (1-2 frasi) per la card in home.",
    body: [
      "TODO: primo paragrafo che spiega l'area di ricerca.",
      "TODO: secondo paragrafo (metodi, applicazioni, risultati).",
    ],
    image: "",
  },
  {
    id: "area-2",
    tag: "TODO tag",
    title: "TODO: Area di ricerca 2",
    summary: "TODO: descrizione breve (1-2 frasi) per la card in home.",
    body: ["TODO: paragrafo che spiega l'area di ricerca."],
    image: "",
  },
  {
    id: "area-3",
    tag: "TODO tag",
    title: "TODO: Area di ricerca 3",
    summary: "TODO: descrizione breve (1-2 frasi) per la card in home.",
    body: ["TODO: paragrafo che spiega l'area di ricerca."],
    image: "",
  },
];

/** Progetti / collaborazioni mostrati in fondo alla pagina Research (opzionale). */
export const projects: { name: string; description: string; href?: string }[] = [
  { name: "TODO: Progetto", description: "TODO: descrizione breve.", href: "https://github.com/giucalio99" },
];
