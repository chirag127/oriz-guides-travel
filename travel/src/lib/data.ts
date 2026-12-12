// Build-time data shared by every page: validated posts and the route list.
import { loadPosts, type Post } from './posts.ts';
import { buildRoutes, type Route } from './routes.ts';

export interface SiteData {
  readonly posts: Post[];
  readonly routes: Route[];
  readonly slugs: ReadonlySet<string>;
  readonly bySlug: ReadonlyMap<string, Post>;
}

let data: SiteData | undefined;

export function siteData(): SiteData {
  if (data) return data;
  const posts = loadPosts();
  data = {
    posts,
    routes: buildRoutes(posts),
    slugs: new Set(posts.map((p) => p.frontmatter.slug)),
    bySlug: new Map(posts.map((p) => [p.frontmatter.slug, p])),
  };
  return data;
}
