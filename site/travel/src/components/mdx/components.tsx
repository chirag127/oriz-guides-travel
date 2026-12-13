// The component map every post compiles against. All render at build time.
import type { MDXComponents } from 'mdx/types';
import type { ComponentProps } from 'react';
import { internalHref } from '../../lib/listing.ts';
import { withBase } from '../../lib/site.ts';
import { Callout } from './Callout.tsx';
import { Chart } from './Chart.tsx';
import { Mermaid } from './Mermaid.tsx';
import { Term } from './Term.tsx';
import { ToolLink } from './ToolLink.tsx';

export function mdxComponents(slugs: ReadonlySet<string>): MDXComponents {
  return {
    Callout,
    Chart,
    Mermaid,
    Term,
    ToolLink,
    a: ({ href = '', children, ...rest }: ComponentProps<'a'>) => {
      const internal = internalHref(href, slugs);
      if (internal) return <a href={withBase(internal)}>{children}</a>;
      const external = /^https?:\/\//.test(href);
      return (
        <a href={href} {...rest} {...(external ? { rel: 'noopener noreferrer' } : {})}>
          {children}
        </a>
      );
    },
    table: (props: ComponentProps<'table'>) => (
      <div className="table-wrap">
        <table {...props} />
      </div>
    ),
  };
}
