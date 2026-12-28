// The fields at the top of every file in src/content/projects
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: ['*.mdx', '!_*'] }),
  schema: ({ image }) =>
    z.object({
      // Left out for projects that are on the home page: these five come from src/data/site.ts
      title: z.string().optional(),
      line: z.string().optional(),
      when: z.string().optional(),
      code: z.url().optional(),
      live: z.url().optional(),
      cover: image().optional(), // logo or small picture beside the title
      coverAlt: z.string().optional(),
      // The big picture. Without it, anything written before the first <Part> sits there
      shot: image().optional(),
      shotAlt: z.string().optional(),
      facts: z.array(z.string()).optional(), // short facts under the line, like a number of endpoints
      tools: z.record(z.string(), z.array(z.string())),
      next: z.string(), // slug of the next project
    }),
});
export const collections = { projects };
