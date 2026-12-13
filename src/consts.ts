// Datos generales del sitio. Cambia aquí el nombre, la descripción y los enlaces.

export const SITE_TITLE = 'Javier Padilla Bernáldez';
export const SITE_DESCRIPTION =
  'Textos, proyectos y trabajos de Javier Padilla Bernáldez sobre salud, políticas públicas y lo que se cruce por el camino.';
export const SITE_LANG = 'es';
export const SITE_LOCALE = 'es_ES';

// Formulario de contacto (Formspree, gratuito). Crea un formulario en https://formspree.io,
// copia el identificador (lo que va después de /f/ en la URL, p. ej. "xyzabcd") y pégalo aquí.
// Mientras esté vacío, la página de contacto no muestra el formulario.
export const FORMSPREE_ID = '';

// Correo opcional para un enlace "mailto". Déjalo vacío si no quieres publicarlo.
export const CONTACT_EMAIL = '';

// Redes sociales: añade o quita entradas. Las que tengan url vacía no se muestran.
export const SOCIAL_LINKS: { label: string; url: string }[] = [
  { label: 'GitHub', url: 'https://github.com/javierpadillab' },
  { label: 'LinkedIn', url: '' },
  { label: 'Bluesky', url: '' },
  { label: 'X / Twitter', url: '' },
];

export const NAV_LINKS = [
  { href: '/', label: 'Inicio' },
  { href: '/blog/', label: 'Blog' },
  { href: '/proyectos/', label: 'Proyectos' },
  { href: '/sobre-mi/', label: 'Sobre mí' },
  { href: '/contacto/', label: 'Contacto' },
];
