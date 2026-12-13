// Datos generales del sitio. Cambia aquí el nombre, la descripción y los enlaces.

export const SITE_TITLE = 'Javier Padilla Bernáldez';
export const SITE_DESCRIPTION =
  'Web de Javier Padilla Bernáldez, médico de familia y especialista en salud pública: textos sobre salud y políticas públicas, y proyectos.';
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
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/padillajavier/' },
  { label: 'X', url: 'https://x.com/javierpadillab' },
  { label: 'Instagram', url: 'https://www.instagram.com/javierpadillab/' },
  { label: 'Bluesky', url: '' },
];

export const NAV_LINKS = [
  { href: '/', label: 'Inicio' },
  { href: '/blog/', label: 'Blog' },
  { href: '/proyectos/', label: 'Proyectos' },
  { href: '/sobre-mi/', label: 'Sobre mí' },
  { href: '/contacto/', label: 'Contacto' },
];
