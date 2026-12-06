import { defineCollection, z } from 'astro:content';

const cinema = defineCollection({
  type: 'content',
  schema: z.object({
    number: z.string().regex(/^\d{2}$/),
    title: z.string(),
    subtitle: z.string().optional(),
    kind: z.string(),
    genre: z.string().optional(),
    status: z.enum(['em-desenvolvimento', 'realizado']),
    year: z.string().optional(),
    description: z.string(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    link: z.string().url().optional(),
  }),
});

export const collections = { cinema };
