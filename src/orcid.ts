// Publicaciones leídas de ORCID al compilar (se actualizan solas con la recompilación diaria).
// Si ORCID no responde, se usa la copia guardada en src/data/orcid.json.
import snapshot from './data/orcid.json';

export const ORCID_ID = '0000-0003-4714-1209';
export const ORCID_URL = `https://orcid.org/${ORCID_ID}`;
const API = `https://pub.orcid.org/v3.0/${ORCID_ID}`;

export interface Publication {
  title: string;
  journal: string;
  year: number | null;
  type: string; // journal-article, book, book-chapter…
  authors: string[];
  url: string | null;
}

const get = async (path: string) => {
  const res = await fetch(`${API}${path}`, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
};

const fixTitle = (t: string) => (t.startsWith('¿') && !t.includes('?') ? `${t}?` : t);

function toPublication(w: any): Publication {
  const ids: any[] = w['external-ids']?.['external-id'] ?? [];
  const doi = ids.find((e) => e['external-id-type'] === 'doi')?.['external-id-value'];
  return {
    title: fixTitle(String(w.title?.title?.value ?? '').trim()),
    journal: String(w['journal-title']?.value ?? '').trim(),
    year: Number(w['publication-date']?.year?.value) || null,
    type: String(w.type ?? ''),
    authors: (w.contributors?.contributor ?? [])
      .map((c: any) => c['credit-name']?.value)
      .filter(Boolean),
    url: doi ? `https://doi.org/${doi}` : (w.url?.value ?? null),
  };
}

export async function fetchPublications(): Promise<Publication[]> {
  const summary = await get('/works');
  const codes: string[] = summary.group.map((g: any) => String(g['work-summary'][0]['put-code']));
  const works: any[] = [];
  for (let i = 0; i < codes.length; i += 100) {
    const bulk = await get(`/works/${codes.slice(i, i + 100).join(',')}`);
    works.push(...bulk.bulk.map((b: any) => b.work).filter(Boolean));
  }
  return works
    .map(toPublication)
    .filter((p) => p.title)
    .sort((a, b) => (b.year ?? 0) - (a.year ?? 0) || a.title.localeCompare(b.title, 'es'));
}

let cache: Promise<Publication[]> | undefined;

export function getPublications(): Promise<Publication[]> {
  cache ??= fetchPublications().catch((err) => {
    console.warn(`[orcid] No se pudo leer ORCID (${err}); uso la copia guardada.`);
    return snapshot as Publication[];
  });
  return cache;
}

/** «A, B, C, et al.» a partir de 6 autores. */
export const formatAuthors = (authors: string[]) =>
  authors.length > 6 ? `${authors.slice(0, 3).join(', ')}, et al.` : authors.join(', ');
