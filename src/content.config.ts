import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const cursos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cursos' }),
  schema: z.object({
    codigo: z.string().optional(),
    titulo: z.string(),
    resumo: z.string(),
    area: z.string(),
    horas: z.number().optional(),
    modalidade: z.enum(['Presencial', 'Online', 'Misto']).optional(),
    destinatarios: z.string(),
    objetivos: z.array(z.string()),
    proximaData: z.string().optional(),
    preco: z.string().optional(),
    ordem: z.number().default(100),
    rascunho: z.boolean().default(false),
  }),
});

export const collections = { cursos };
