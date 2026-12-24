import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const md = (folder: string) => glob({ pattern: '*.md', base: `./src/content/${folder}` });

export const collections = {
  pages: defineCollection({
    loader: md('pages'),
    schema: z.object({
      hook: z.array(z.string()).optional(),
      reasons: z.array(z.object({ page: z.string(), label: z.string(), text: z.array(z.string()) })).optional(),
    }),
  }),
  activities: defineCollection({
    loader: md('activities'),
    schema: z.object({
      order: z.number(),
      title: z.string(),
      levels: z.array(z.enum(['easy', 'moderate', 'hard'])).default([]),
      day: z.enum(['half', 'full']).optional(),
      difficulty: z.string(),
      time: z.string(),
      distance: z.string(),
      distanceLabel: z.string().optional(),
      height: z.string().optional(),
      cost: z.string(),
      guide: z.string(),
      best: z.string(),
      tip: z.array(z.string()),
    }),
  }),
  dishes: defineCollection({
    loader: md('dishes'),
    schema: z.object({ order: z.number(), title: z.string(), term: z.string().optional() }),
  }),
  visitor: defineCollection({
    loader: md('visitor'),
    schema: z.object({
      order: z.number(),
      title: z.string(),
      table: z.enum(['emergency', 'climate', 'centres']).optional(),
    }),
  }),
};
