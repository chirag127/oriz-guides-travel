// Build time only: compiles a post with MDX and renders it to static HTML. The browser gets HTML, not an MDX runtime.
import { type EvaluateOptions, evaluate } from '@mdx-js/mdx';
import * as jsxRuntime from 'react/jsx-runtime';
import { renderToStaticMarkup } from 'react-dom/server';
import { mdxComponents } from '../components/mdx/components.tsx';
import { type Collected, mdxOptions } from './mdx-config.ts';
import type { Post } from './posts.ts';
import type { FaqEntry, TocItem } from './remark.ts';

export interface RenderedPost {
  readonly html: string;
  readonly toc: readonly TocItem[];
  readonly faq: readonly FaqEntry[];
}

const runtime = ((jsxRuntime as { default?: unknown }).default ?? jsxRuntime) as Pick<
  EvaluateOptions,
  'Fragment' | 'jsx' | 'jsxs'
>;

const cache = new Map<string, Promise<RenderedPost>>();

export function renderPost(post: Post, slugs: ReadonlySet<string>): Promise<RenderedPost> {
  const key = post.frontmatter.slug;
  let pending = cache.get(key);
  if (!pending) {
    const collected: Collected = { toc: [], faq: [] };
    const options = { ...runtime, ...mdxOptions(collected) } as EvaluateOptions;
    pending = evaluate(post.body, options).then((mod) => {
      const Content = mod.default;
      const html = renderToStaticMarkup(<Content components={mdxComponents(slugs)} />);
      return { html, toc: collected.toc, faq: collected.faq };
    });
    cache.set(key, pending);
  }
  return pending;
}
