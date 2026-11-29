import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { questionSchema } from './lib/schema';
export const collections = {
  questions: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/questions' }),
    schema: questionSchema,
  }),
};
