// Datos generales del sitio. Cambia aquí el nombre, la descripción y los enlaces.

export const SITE_TITLE = 'Javier Padilla Bernáldez';
export const SITE_DESCRIPTION =
  'Web de Javier Padilla Bernáldez, médico de familia, experto en salud pública y políticas de salud: textos, proyectos e informes.';
export const SITE_LANG = 'es';
export const SITE_LOCALE = 'es_ES';

// Correo de contacto (se muestra en la página de contacto).
export const CONTACT_EMAIL = 'javierpadillabernaldez@gmail.com';

// Substack: la portada muestra los últimos textos de este boletín.
export const SUBSTACK = {
  name: 'A gran escala',
  url: 'https://agranescala.substack.com',
  feed: 'https://agranescala.substack.com/feed',
  subscribe: 'https://agranescala.substack.com/subscribe',
  description:
    'Un texto a la semana sobre salud pública, política y el lugar donde se cruzan.',
};

// Redes sociales: añade o quita entradas. Las que tengan url vacía no se muestran.
export const SOCIAL_LINKS: { label: string; handle: string; url: string }[] = [
  { label: 'X', handle: '@javierpadillab', url: 'https://x.com/javierpadillab' },
  // Pon aquí tu usuario de Bluesky, p. ej. { handle: '@usuario.bsky.social', url: 'https://bsky.app/profile/usuario.bsky.social' }
  { label: 'Bluesky', handle: '', url: '' },
  { label: 'LinkedIn', handle: 'padillajavier', url: 'https://www.linkedin.com/in/padillajavier/' },
];

export const NAV_LINKS = [
  { href: '/', label: 'Inicio' },
  { href: '/proyectos/', label: 'Proyectos' },
  { href: '/sobre-mi/', label: 'Sobre mí' },
  { href: '/contacto/', label: 'Contacto' },
];
