// Textos de la interfaz y equivalencias de páginas entre idiomas.
export type Lang = 'es' | 'en';

export const LOCALES: Record<Lang, { html: string; og: string; date: string; name: string }> = {
  es: { html: 'es', og: 'es_ES', date: 'es-ES', name: 'Español' },
  en: { html: 'en', og: 'en_GB', date: 'en-GB', name: 'English' },
};

// Cada par [español, inglés] es la misma página en los dos idiomas.
const PAGE_PAIRS: [string, string][] = [
  ['/', '/en/'],
  ['/articulos/', '/en/articles/'],
  ['/proyectos/', '/en/projects/'],
  ['/documentos/', '/en/documents/'],
  ['/sobre-mi/', '/en/about/'],
  ['/contacto/', '/en/contact/'],
];

const withSlash = (p: string) => (p.endsWith('/') ? p : `${p}/`);

export const langFromPath = (path: string): Lang => (path === '/en' || path.startsWith('/en/') ? 'en' : 'es');

/** Devuelve la dirección equivalente en el otro idioma, o null si no existe. */
export function counterpart(path: string): string | null {
  const p = withSlash(path);
  for (const [es, en] of PAGE_PAIRS) {
    if (p === es) return en;
    if (p === en) return es;
  }
  // Fichas de proyecto (solo en español): en inglés llevamos a la lista de proyectos.
  if (p.startsWith('/proyectos/')) return '/en/projects/';
  return null;
}

export const NAV: Record<Lang, { href: string; label: string }[]> = {
  es: [
    { href: '/articulos/', label: 'Artículos' },
    { href: '/proyectos/', label: 'Proyectos' },
    { href: '/documentos/', label: 'Documentos' },
    { href: '/sobre-mi/', label: 'Sobre mí' },
    { href: '/contacto/', label: 'Contacto' },
  ],
  en: [
    { href: '/en/articles/', label: 'Articles' },
    { href: '/en/projects/', label: 'Projects' },
    { href: '/en/documents/', label: 'Documents' },
    { href: '/en/about/', label: 'About' },
    { href: '/en/contact/', label: 'Contact' },
  ],
};

export const UI = {
  es: {
    skip: 'Saltar al contenido',
    nav: 'Principal',
    switchLabel: 'Read in English',
    switchShort: 'EN',
    description:
      'Web de Javier Padilla Bernáldez, médico de familia, experto en salud pública y políticas de salud: textos, proyectos e informes.',
  },
  en: {
    skip: 'Skip to content',
    nav: 'Main',
    switchLabel: 'Leer en español',
    switchShort: 'ES',
    description:
      'Website of Javier Padilla Bernáldez, family physician and public health and health policy expert: writing, projects and reports.',
  },
} as const;
