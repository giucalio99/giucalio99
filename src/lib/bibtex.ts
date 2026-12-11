/**
 * Parser BibTeX minimale: sufficiente per le voci esportate da Google Scholar,
 * Zotero, ecc. Supporta valori tra {graffe} annidate, "virgolette" o numeri.
 */
export interface Publication {
  key: string;
  entryType: string;
  title: string;
  authors: string[];
  year: string;
  venue: string;
  doi?: string;
  url?: string;
  label: string; // Journal / Conference / Preprint / ...
}

const TYPE_LABELS: Record<string, string> = {
  article: "Journal",
  inproceedings: "Conference",
  incollection: "Book chapter",
  book: "Book",
  phdthesis: "Thesis",
  mastersthesis: "Thesis",
  misc: "Preprint",
  techreport: "Report",
};

function clean(value: string): string {
  return value
    .replace(/\\&/g, "&")
    .replace(/\\['`^"~]\{?([a-zA-Z])\}?/g, "$1") // accenti LaTeX semplici: \'e -> e
    .replace(/[{}]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function parseFields(body: string): Record<string, string> {
  const fields: Record<string, string> = {};
  let i = 0;
  while (i < body.length) {
    const m = /\s*,?\s*([a-zA-Z_-]+)\s*=\s*/y;
    m.lastIndex = i;
    const head = m.exec(body);
    if (!head) break;
    const name = head[1].toLowerCase();
    i = m.lastIndex;
    let value = "";
    if (body[i] === "{") {
      let depth = 0;
      const start = i;
      for (; i < body.length; i++) {
        if (body[i] === "{") depth++;
        else if (body[i] === "}") {
          depth--;
          if (depth === 0) { i++; break; }
        }
      }
      value = body.slice(start + 1, i - 1);
    } else if (body[i] === '"') {
      const end = body.indexOf('"', i + 1);
      value = body.slice(i + 1, end);
      i = end + 1;
    } else {
      const end = body.slice(i).search(/[,\n}]/);
      value = body.slice(i, end === -1 ? undefined : i + end);
      i += value.length;
    }
    fields[name] = clean(value);
  }
  return fields;
}

export function parseBibtex(source: string): Publication[] {
  const text = source.split("\n").filter((l) => !l.trim().startsWith("%")).join("\n");
  const pubs: Publication[] = [];
  const re = /@(\w+)\s*\{\s*([^,\s]+)\s*,/g;
  let match: RegExpExecArray | null;
  while ((match = re.exec(text))) {
    const entryType = match[1].toLowerCase();
    if (["comment", "string", "preamble"].includes(entryType)) continue;
    // trova la graffa di chiusura della voce
    let depth = 1;
    let i = re.lastIndex;
    for (; i < text.length && depth > 0; i++) {
      if (text[i] === "{") depth++;
      else if (text[i] === "}") depth--;
    }
    const f = parseFields(text.slice(re.lastIndex, i - 1));
    re.lastIndex = i;
    pubs.push({
      key: match[2],
      entryType,
      title: f.title ?? "Untitled",
      authors: (f.author ?? "")
        .split(/\s+and\s+/)
        .filter(Boolean)
        .map((a) => (a.includes(",") ? a.split(",").reverse().join(" ").trim() : a)),
      year: f.year ?? "n.d.",
      venue: f.journal ?? f.booktitle ?? f.publisher ?? f.school ?? f.note ?? "",
      doi: f.doi,
      url: f.url ?? (f.doi ? `https://doi.org/${f.doi}` : undefined),
      label: f.type ?? TYPE_LABELS[entryType] ?? "Other",
    });
  }
  return pubs.sort((a, b) => b.year.localeCompare(a.year));
}
