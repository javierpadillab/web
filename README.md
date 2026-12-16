# padillabernaldez.com

Web personal de Javier Padilla Bernáldez, hecha con [Astro](https://astro.build) (sitio estático) y
publicada en Cloudflare Workers.

## Qué hay

| Sección | Dónde se edita |
| --- | --- |
| Inicio (últimos textos de Substack + proyectos) | `src/pages/index.astro` |
| Proyectos | un archivo `.md` o `.mdx` por proyecto en `src/content/proyectos/` |
| Sobre mí | `src/pages/sobre-mi.astro` |
| Contacto (correo y redes) | `src/pages/contacto.astro` |
| Nombre, correo, Substack, redes y menú | `src/consts.ts` |
| Colores y tipografía | `src/styles/global.css` |
| Versión en inglés (Home, Projects, About, Contact) | `src/pages/en/` |
| Textos comunes de la interfaz y equivalencias entre idiomas | `src/i18n.ts` |

Los textos se publican en [A gran escala](https://agranescala.substack.com) (Substack). La portada
lee su feed al compilar y muestra los cuatro últimos. Las direcciones antiguas `/blog/` redirigen a
Substack (`public/_redirects`).

Se generan solos: mapa del sitio (`/sitemap-index.xml`) y etiquetas SEO y para redes sociales en cada
página.

## Mi actividad como Secretario de Estado (/proyectos/actividadses/)

La web «Mi actividad como Secretario de Estado de Sanidad» está en `public/proyectos/actividadses/` (una página
estática con los datos ya calculados) y se publica en `padillabernaldez.com/proyectos/actividadses/`, que es la
dirección a la que enlazan Proyectos y la portada. El archivo `worker.js` permite además servirla en
`actividadses.padillabernaldez.com` si ese subdominio está añadido en Cloudflare. La dirección antigua `/actividadses/` redirige a la nueva (`public/_redirects`).

Para usar el subdominio (opcional) hay que añadirlo en Cloudflare: Worker `web` → **Settings →
Domains & Routes → Add → Custom domain** → `actividadses.padillabernaldez.com`.

Los datos son una foto fija de la hoja de agenda; para actualizarlos hay que volver a generar la página.

## Interrupción Voluntaria del Embarazo en España (/proyectos/ive/)

El cuadro de mandos de IVE 2014-2025 está en `public/proyectos/ive/`: una página estática con los datos agregados
por comunidad y año (los cuatro CSV del panel original van dentro de la página) y los gráficos del panel. El selector
de año funciona en el navegador. Para actualizar los datos hay que volver a generar la página.

## Añadir un proyecto

Lo más sencillo, sin instalar nada, es hacerlo desde la web de GitHub:

1. Entra en la carpeta `src/content/proyectos/` del repositorio y pulsa **Add file → Create new file**.
2. Ponle un nombre como `mi-proyecto.md` (será la dirección `padillabernaldez.com/proyectos/mi-proyecto/`).
3. Empieza el archivo con esta cabecera y escribe el texto debajo en Markdown:

   ```md
   ---
   title: 'Título del proyecto'
   description: 'Una o dos frases que lo resumen.'
   pubDate: 2026-12-13
   tags: ['Ministerio de Sanidad', 'hecho con Claude']
   link: 'https://…'   # opcional: enlace al proyecto publicado
   featured: true      # opcional: aparece destacado en la portada
   ---

   Aquí empieza el texto…
   ```

4. Pulsa **Commit changes**. Cloudflare publicará la web actualizada en uno o dos minutos.

Con `draft: true` un proyecto queda como borrador y no se publica.

## Añadir un documento (PDF o PowerPoint)

La sección Documentos (`/documentos/` y `/en/documents/`) se rellena sola a partir de fichas:

1. Sube el PDF a `public/documentos/` (en GitHub: *Add file → Upload files*). Usa un nombre sin espacios ni tildes, p. ej. `informe-primaria-2026.pdf`. Si es una presentación, sube también el `.pptx` si quieres que se pueda descargar el original.
2. Copia `src/content/documentos/_plantilla.md` con un nombre nuevo (sin guion bajo), rellena título, descripción, fecha, tipo (`informe`, `presentacion`, `articulo` u `otro`) y las rutas `/documentos/…`.
3. Guarda los cambios en `main`: la web se actualiza en un par de minutos.

Si una ficha apunta a un archivo que no existe, la compilación falla con un aviso claro y la web publicada no cambia. También puedes pasarle los archivos a Claude en el proyecto y que lo haga por ti.

## Publicaciones (ORCID)

La lista de publicaciones de «Sobre mí» se lee de ORCID (0000-0003-4714-1209) cada vez que se compila la web, así que basta con añadir los trabajos en ORCID. Si ORCID no responde, se usa la copia guardada en `src/data/orcid.json`.

## Actualización diaria de los textos de Substack

La web es estática: la lista de textos de Substack se actualiza cada vez que se compila. Para que se
compile sola una vez al día hay una tarea programada en `.github/workflows/actualizar-portada.yml`.
Para activarla (solo una vez):

1. En Cloudflare, entra en el Worker `web` → **Settings → Builds → Deploy Hooks**. Ponle un nombre
   (p. ej. `diario`), elige la rama `main` y pulsa **Create**. Copia la dirección que aparece.
2. En GitHub, entra en el repositorio → **Settings → Secrets and variables → Actions → New repository
   secret**. Nombre: `CLOUDFLARE_DEPLOY_HOOK`. Valor: la dirección copiada. Guarda.

Desde ese momento la web se recompila todos los días a las 7:00 (hora peninsular en invierno). También
puedes lanzarla a mano en GitHub → **Actions → Actualizar portada → Run workflow**.

## Primera puesta en marcha en Cloudflare

La web se publica como un *Worker* de Cloudflare con recursos estáticos (la configuración está en
`wrangler.jsonc`).

1. Entra en el [panel de Cloudflare](https://dash.cloudflare.com) y ve a **Workers & Pages** (en el
   menú de la izquierda, dentro de **Compute**).
2. Pulsa **Create application** y elige **Import a repository** (o **Continue with GitHub**). Conecta
   tu cuenta de GitHub y selecciona el repositorio `javierpadillab/web`.
3. En la pantalla **Set up your application** rellena:
   - **Project name**: `web` (tiene que coincidir con `name` en `wrangler.jsonc`).
   - **Build command**: `npm run build`
   - **Deploy command**: `npx wrangler deploy`
   - Si aparece **Advanced settings**: deja **Path** en `/` y, en las variables de compilación
     (*Build variables*), puedes añadir `NODE_VERSION` = `22` (no es imprescindible: el archivo
     `.node-version` ya lo indica).

   No hay que poner "directorio de salida": ya está indicado en `wrangler.jsonc` (`./dist`).
4. Pulsa **Create and deploy** / **Deploy**. En un par de minutos la web estará en una dirección del
   tipo `https://web.<tu-subdominio>.workers.dev`.
5. Dominio propio: entra en el Worker, ve a **Settings → Domains & Routes → Add → Custom domain**,
   escribe `padillabernaldez.com` y confirma. Como el dominio ya está en Cloudflare, el DNS y el
   certificado HTTPS se crean solos. Repite con `www.padillabernaldez.com` si quieres que también
   funcione con `www`.

A partir de ahí, cada cambio que se guarde en la rama `main` se publica solo.

## Trabajar en tu ordenador (opcional)

Necesitas [Node.js](https://nodejs.org) 22 o superior.

```sh
npm install      # instala las dependencias (solo la primera vez)
npm run dev      # web de pruebas en http://localhost:4321
npm run build    # genera la web final en dist/
```
