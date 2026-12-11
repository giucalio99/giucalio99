/**
 * NEWS / ATTIVITÀ RECENTI
 * Ordina dalla più recente alla più vecchia: la Home mostra le prime 4,
 * la pagina News le mostra tutte.
 */
export interface NewsItem {
  date: string; // testo libero, es. "March 2026"
  year: string;
  category: "Paper" | "Talk" | "Visit" | "Award" | "Teaching" | "Other";
  title: string;
  summary: string;
  venue?: string;
  image?: string; // percorso dentro /public
  link?: { label: string; href: string };
}

export const newsItems: NewsItem[] = [
  {
    date: "TODO Month 2026",
    year: "2026",
    category: "Paper",
    title: "TODO: titolo della news",
    venue: "TODO: rivista / conferenza",
    summary: "TODO: due o tre frasi che descrivono la news.",
    link: { label: "Read more", href: "https://example.com" },
  },
  {
    date: "TODO Month 2026",
    year: "2026",
    category: "Talk",
    title: "TODO: titolo della news",
    venue: "TODO: luogo",
    summary: "TODO: descrizione.",
  },
  {
    date: "TODO Month 2025",
    year: "2025",
    category: "Teaching",
    title: "TODO: titolo della news",
    summary: "TODO: descrizione.",
  },
  {
    date: "TODO Month 2025",
    year: "2025",
    category: "Other",
    title: "TODO: titolo della news",
    summary: "TODO: descrizione.",
  },
  {
    date: "TODO Month 2024",
    year: "2024",
    category: "Award",
    title: "TODO: news più vecchia (visibile solo in /news)",
    summary: "TODO: descrizione.",
  },
];
