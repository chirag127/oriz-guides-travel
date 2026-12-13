// Breadcrumb helpers. Paths here are site paths without the base path.
import { ORIGIN, withBase } from './site.ts';

/** One breadcrumb step. `href` is a site path, or an absolute URL when `external` is set. */
export interface Crumb {
  readonly title: string;
  readonly href: string;
  readonly external?: boolean;
}

/** Oriz > Blog > Travel, the start of every trail. */
export function rootCrumbs(): Crumb[] {
  return [
    { title: 'Oriz', href: `${ORIGIN}/`, external: true },
    { title: 'Blog', href: `${ORIGIN}/blog/`, external: true },
    { title: 'Travel', href: '/' },
  ];
}

/** Shape the oriz-shell Breadcrumbs component expects, with the base path added. */
export function crumbsToNav(crumbs: readonly Crumb[]): { label: string; href: string }[] {
  return crumbs.map((crumb) => ({
    label: crumb.title,
    href: crumb.external ? crumb.href : withBase(crumb.href),
  }));
}
