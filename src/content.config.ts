import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const localized = z.enum(['ar','fr','en']);
const common = { title:z.string(), description:z.string().optional(), lang:localized.default('ar'), date:z.coerce.date().optional(), tags:z.array(z.string()).default([]) };
export const collections = {
  projects: defineCollection({ loader:glob({pattern:'**/*.md',base:'./src/content/projects'}), schema:z.object({...common,category:z.string().default('Experimental'),technologies:z.array(z.string()).default([]),status:z.enum(['completed','in-progress','experimental','archived']).optional(),award:z.string().optional(),role:z.string().optional(),github:z.string().url().optional(),demo:z.string().url().optional(),images:z.array(z.string()).default([])}) }),
  education: defineCollection({ loader:glob({pattern:'**/*.md',base:'./src/content/education'}), schema:z.object({...common,institution:z.string().optional(),startYear:z.number().optional(),endYear:z.number().optional(),kind:z.enum(['degree','tp','report','thesis','certificate']).default('degree'),files:z.array(z.string()).default([])}) }),
  work: defineCollection({ loader:glob({pattern:'**/*.md',base:'./src/content/work'}), schema:z.object({...common,kind:z.enum(['employment','temporary','practical','family-business','volunteering']),startDate:z.coerce.date().optional(),endDate:z.coerce.date().optional(),location:z.string().optional(),tasks:z.array(z.string()).default([]),tools:z.array(z.string()).default([])}) }),
  teaching: defineCollection({ loader:glob({pattern:'**/*.md',base:'./src/content/teaching'}), schema:z.object({...common,subject:z.string().optional(),level:z.string().optional(),institution:z.string().optional(),resources:z.array(z.string()).default([])}) }),
  travel: defineCollection({ loader:glob({pattern:'**/*.md',base:'./src/content/travel'}), schema:z.object({...common,region:z.string().optional(),date:z.coerce.date().optional(),coordinates:z.tuple([z.number(),z.number()]).optional(),sources:z.array(z.string().url()).default([]),images:z.array(z.string()).default([])}) }),
  nationalService: defineCollection({ loader:glob({pattern:'**/*.md',base:'./src/content/national-service'}), schema:z.object({...common,period:z.string().optional(),publishable:z.boolean().default(false)}) }),
  journal: defineCollection({ loader:glob({pattern:'**/*.md',base:'./src/content/journal'}), schema:z.object({...common,summary:z.string(),pubDate:z.coerce.date(),category:z.string(),related:z.array(z.string()).default([]),draft:z.boolean().default(true)}) }),
};
