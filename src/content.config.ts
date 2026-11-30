import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Cada proyecto es un archivo Markdown en src/content/projects/es/ y su
// traducción, con el mismo nombre de archivo, en src/content/projects/en/.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string().max(160),
      stack: z.array(z.string()).min(1),
      roles: z
        .object({
          frontend: z.string().optional(),
          backend: z.string().optional(),
          database: z.string().optional(),
          deploy: z.string().optional(),
        })
        .default({}),
      repo: z.url().optional(),
      demo: z.url().optional(),
      // Captura 16:9 junto al archivo, p. ej. cover: "./delivery.png"
      cover: image().optional(),
      status: z.enum(['terminado', 'en-desarrollo']),
      order: z.number().default(99),
      featured: z.boolean().default(true),
    }),
});

export const collections = { projects };
