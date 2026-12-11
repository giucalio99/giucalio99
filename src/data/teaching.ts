/**
 * INSEGNAMENTO / TUTORATO
 * Ogni voce è un corso. "role" es. Teaching Assistant, Tutor, Lecturer.
 */
export interface Course {
  title: string;
  role: string;
  institution: string;
  period: string; // es. "A.Y. 2025/26"
  description?: string;
  href?: string;
}

export const courses: Course[] = [
  {
    title: "TODO: Nome del corso",
    role: "TODO: Teaching Assistant",
    institution: "TODO: Università",
    period: "A.Y. 2025/26",
    description: "TODO: breve descrizione (argomenti, laboratori, ecc.).",
  },
  {
    title: "TODO: Nome del corso",
    role: "TODO: Tutor",
    institution: "TODO: Università",
    period: "A.Y. 2024/25",
  },
];

/** Tesi supervisionate / offerte (opzionale: lascia [] per nascondere la sezione). */
export const theses: { title: string; student?: string; year?: string }[] = [];
