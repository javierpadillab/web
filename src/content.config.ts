import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const proyectos = defineCollection({
  loader: glob({ base: './src/content/proyectos', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    // Enlace externo opcional (p. ej. una web publicada con Claude)
    link: z.url().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

// Documentos descargables (informes en PDF, presentaciones…).
// Cada documento es una ficha .md en src/content/documentos/ y sus archivos van en public/documentos/.
const documentos = defineCollection({
  loader: glob({ base: './src/content/documentos', pattern: '**/[^_]*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    type: z.enum(['informe', 'presentacion', 'articulo', 'otro']).default('informe'),
    // Ruta del PDF dentro de public/, p. ej. /documentos/informe-2026.pdf
    pdf: z.string().startsWith('/documentos/'),
    // Opcional: el PowerPoint original para descargar
    pptx: z.string().startsWith('/documentos/').optional(),
    lang: z.enum(['es', 'en']).default('es'),
    draft: z.boolean().default(false),
  }),
});

export const collections = { proyectos, documentos };
