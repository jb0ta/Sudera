import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

// Hand-written sitemap: lists every static page plus each published course.
// Add new top-level pages to `paginas` when they are created.
const paginas = ['', 'cursos/', 'empresas/', 'sobre/', 'contacto/', 'privacidade/'];

export const GET: APIRoute = async ({ site }) => {
  const base = site!.href.replace(/\/$/, '');
  const cursos = await getCollection('cursos', ({ data }) => !data.rascunho);
  const urls = [...paginas, ...cursos.map((c) => `cursos/${c.id}/`)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${base}/${u}</loc></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
