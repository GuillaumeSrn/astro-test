import { defineCollection, z } from 'astro:content';

const artistsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    image: z.string().optional(),
    color: z.string().default('red'),
  }),
});

export const collections = {
  'artists': artistsCollection,
}; 