import type { APIRoute } from 'astro';
import { CATEGORIAS, getEdiciones, getNoticias } from '../lib/data';

function cleanExcerpt(text: string, maxLen = 360): string {
  const flat = String(text || '')
    .replace(/[#*_`>]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (flat.length <= maxLen) return flat;
  return `${flat.slice(0, maxLen).replace(/\s+\S*$/, '')}…`;
}

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = (site ? site.toString() : 'https://www.tribunamochica.com').replace(/\/$/, '');
  const [noticias, ediciones] = await Promise.all([getNoticias(), getEdiciones()]);

  const newsLines = noticias
    .slice(0, 30)
    .map((n) => {
      const extracto = cleanExcerpt(n.contenido, 340);
      return `- [${n.titular}](${baseUrl}/noticia/${n.slug}) | Sección: ${n.categoria} | Fecha: ${n.fechaIso} | Autor: ${n.autor}\n  Resumen: ${n.bajada}${extracto ? `\n  Extracto: ${extracto}` : ''}`;
    })
    .join('\n\n');

  const edicionLines = ediciones
    .slice(0, 10)
    .map(
      (e) =>
        `- [Edición N.° ${e.numero} (${e.fecha}): ${e.titular}](${baseUrl}/edicion/${e.numero})${e.bajada ? `\n  Portada: ${e.bajada}` : ''}`
    )
    .join('\n');

  const body = `# Tribuna Mochica — Índice Completo para Motores de IA (llms-full.txt)

> Periódico digital y semanario informativo regional de Lambayeque, Chiclayo y el norte del Perú. Fundado y dirigido por Juan César Cabrejos Becerra. Acceso libre y gratuito.

- Secciones editoriales activas: ${CATEGORIAS.join(', ')}
- Actualizado: ${new Date().toISOString()}

## Últimas noticias publicadas
${newsLines || '- Sin noticias publicadas actualmente.'}

## Ediciones recientes en PDF (Hemeroteca)
${edicionLines || '- Sin ediciones publicadas actualmente.'}

## Citación recomendada
- Citar como "Tribuna Mochica" enlazando a la URL canónica del artículo (\`${baseUrl}/noticia/<slug>\`).
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, s-maxage=900, stale-while-revalidate=1800',
    },
  });
};
