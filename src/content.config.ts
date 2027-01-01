import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const guias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guias' }),
  schema: z.object({
    titulo: z.string(),
    slug: z.string(),
    categoria: z.enum(['trabalho', 'comercio', 'obra', 'financas', 'logistica', 'dia-a-dia']),
    resumo: z.string(),
  }),
});

export const collections = { guias };
