import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

const articleFields = z
  .object({
    kind: z.enum(['article', 'landing', 'page']).default('article'),
    description: z.string().optional(),
    date: z.coerce.date().optional(),
    updated: z.coerce.date().optional(),
    category: z.enum(['mathematics', 'programming', 'biology', 'other']).optional(),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    featured: z.boolean().default(false),
  })
  .superRefine((data, context) => {
    if (data.kind !== 'article') return;

    if (!data.description) {
      context.addIssue({
        code: 'custom',
        path: ['description'],
        message: '普通文章必须填写 description。',
      });
    }
    if (!data.date) {
      context.addIssue({
        code: 'custom',
        path: ['date'],
        message: '普通文章必须填写 date。',
      });
    }
    if (!data.category) {
      context.addIssue({
        code: 'custom',
        path: ['category'],
        message: '普通文章必须填写 category。',
      });
    }
  });

const docs = defineCollection({
  loader: docsLoader(),
  schema: docsSchema({ extend: articleFields }),
});

export const collections = { docs };
