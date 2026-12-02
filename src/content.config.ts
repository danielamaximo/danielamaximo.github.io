import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'zod';

const trabalhos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/trabalhos' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      categoria: z.enum(['editorial', 'livro infantil', 'autoral', 'encomenda']),
      ano: z.number(),
      capa: image(),
      galeria: z.array(image()).optional().default([]),
      descricao: z.string(),
      destaque: z.boolean().default(false),
    }),
});

export const collections = { trabalhos };
