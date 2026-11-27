import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string().max(70),
    description: z.string().max(160),
    // One or two sentences that state the gotcha. Rendered first and used as the answer text.
    answer: z.string(),
    area: z.enum(['CRM', 'Properties', 'Workflows', 'Permissions', 'Reporting', 'Data', 'API', 'Service', 'Content']),
    published: z.coerce.date(),
    lastVerified: z.coerce.date(),
    sources: z.array(z.object({ title: z.string(), url: z.string().url() })).min(1),
    draft: z.boolean().default(false),
  }),
});

export const collections = { notes };
