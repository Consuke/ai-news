import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { companyIds, categoryIds } from './lib/companies';

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string().min(5),
    // 発表日（公式発表の日付, JST 基準）
    date: z.coerce.date(),
    company: z.enum(companyIds),
    category: z.enum(categoryIds),
    importance: z.enum(['high', 'medium']).default('medium'),
    summary: z.string().min(20).max(300),
    sources: z
      .array(z.object({ name: z.string(), url: z.url() }))
      .min(1),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { news };
