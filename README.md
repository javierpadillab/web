# padillabernaldez.com

Web personal de Javier Padilla Bernáldez, hecha con [Astro](https://astro.build) (sitio estático) y
publicada en Cloudflare Pages.

## Qué hay

| Sección | Dónde se edita |
| --- | --- |
| Inicio | `src/pages/index.astro` |
| Blog | un archivo `.md` o `.mdx` por texto en `src/content/blog/` |
| Proyectos | un archivo `.md` o `.mdx` por proyecto en `src/content/proyectos/` |
| Sobre mí | `src/pages/sobre-mi.astro` |
| Contacto | `src/pages/contacto.astro` (formulario de Formspree) |
| Nombre, descripción, redes, menú | `src/consts.ts` |
| Colores y tipografía | `src/styles/global.css` |

Se generan solos: RSS (`/rss.xml`), mapa del sitio (`/sitemap-index.xml`), etiquetas SEO y para redes
sociales en cada página.

## Publicar un texto nuevo

Lo más sencillo, sin instalar nada, es hacerlo desde la web de GitHub:

1. Entra en la carpeta `src/content/blog/` del repositorio y pulsa **Add file → Create new file**.
2. Ponle un nombre como `mi-texto.md` (será la dirección `padillabernaldez.com/blog/mi-texto/`).
3. Empieza el archivo con esta cabecera y escribe el texto debajo en Markdown:

   ```md
   ---
   title: 'Título del texto'
   description: 'Una o dos frases que resumen el texto.'
   pubDate: 2026-12-13
   tags: ['salud']
   ---

   Aquí empieza el texto…
   ```

4. Pulsa **Commit changes**. Cloudflare publicará la web actualizada en uno o dos minutos.

Los proyectos funcionan igual, en `src/content/proyectos/`. Además admiten `link: 'https://…'` (enlace
al proyecto publicado) y `featured: true` (aparece destacado en la portada). Con `draft: true` un texto
o proyecto queda como borrador y no se publica.

## Primera puesta en marcha en Cloudflare Pages

1. Entra en el [panel de Cloudflare](https://dash.cloudflare.com) y ve a **Workers & Pages**.
2. Pulsa **Create** (Crear), elige la pestaña **Pages** y luego **Connect to Git** (Importar un
   repositorio existente).
3. Conecta tu cuenta de GitHub, autoriza el acceso al repositorio `javierpadillab/web` y selecciónalo.
4. En la configuración de compilación pon:
   - **Production branch**: `main`
   - **Framework preset**: `Astro`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - En **Environment variables** añade `NODE_VERSION` = `22` (Astro necesita Node 22 o superior).
5. Pulsa **Save and Deploy**. En un par de minutos la web estará en una dirección del tipo
   `https://<nombre-del-proyecto>.pages.dev`.
6. Dominio propio: dentro del proyecto de Pages ve a **Custom domains → Set up a custom domain**,
   escribe `padillabernaldez.com` y confirma. Como el dominio ya está en Cloudflare, los registros DNS
   se crean solos. Repite el paso con `www.padillabernaldez.com` si quieres que también funcione con
   `www`.
7. El certificado HTTPS se activa automáticamente (puede tardar unos minutos).

A partir de ahí, cada cambio que se guarde en la rama `main` se publica solo.

## Activar el formulario de contacto

1. Crea una cuenta gratuita en [formspree.io](https://formspree.io) y un formulario nuevo, indicando el
   correo donde quieres recibir los mensajes (no se publica en la web).
2. Formspree te dará una dirección como `https://formspree.io/f/xyzabcd`. Copia el final (`xyzabcd`).
3. Pégalo en `FORMSPREE_ID` dentro de `src/consts.ts` y guarda. Hasta entonces la página de contacto
   muestra un aviso en lugar del formulario.

Si prefieres mostrar un correo directamente, ponlo en `CONTACT_EMAIL` en el mismo archivo.

## Trabajar en tu ordenador (opcional)

Necesitas [Node.js](https://nodejs.org) 22 o superior.

```sh
npm install      # instala las dependencias (solo la primera vez)
npm run dev      # web de pruebas en http://localhost:4321
npm run build    # genera la web final en dist/
```
