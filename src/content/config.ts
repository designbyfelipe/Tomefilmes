import { defineCollection, z } from 'astro:content';

const trabalhos = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    year: z.string(),
    type: z.string(),
    tag: z.string().optional(),
    description: z.string(),
    director: z.string().optional(),
    screenwriter: z.string().optional(),
    producer: z.string().optional(),
    artist: z.string().optional(),
    status: z.enum(['realizado', 'em_desenvolvimento']).default('realizado'),
    link: z.string().url().optional(),
  }),
});

export const collections = { trabalhos };
