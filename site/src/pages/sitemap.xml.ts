// sitemap.xml at oriz.in/blog/travel/sitemap.xml. robots.txt is served by the oriz.in root site.
import { siteData } from '../lib/data.ts';
import { inCategory } from '../lib/listing.ts';
import { routePath } from '../lib/routes.ts';
import { absoluteUrl } from '../lib/site.ts';

export function GET(): Response {
  const { posts, routes, bySlug } = siteData();
  const rows = routes
    .filter((route) => route.kind !== 'category' || inCategory(posts, route.category).length > 0)
    .map((route) => {
      const loc = absoluteUrl(routePath(route));
      const mod = route.kind === 'post' ? bySlug.get(route.slug)?.frontmatter.updated : undefined;
      return `<url><loc>${loc}</loc>${mod ? `<lastmod>${mod}</lastmod>` : ''}</url>`;
    });
  rows.push(`<url><loc>${absoluteUrl('/glossary/')}</loc></url>`);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${rows.join('')}</urlset>\n`;
  return new Response(xml, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
}
