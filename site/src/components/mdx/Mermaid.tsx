import { Card, CardContent } from '@chirag127/oriz-shell/ui/card';

/**
 * Mermaid diagram. This renders at build time: the diagram source is in the static HTML (for screen readers and
 * when the script fails), and src/scripts/islands.ts loads mermaid.js when the figure is near the viewport.
 */
export function Mermaid({ chart }: { readonly chart: string }) {
  return (
    <figure className="mermaid-figure" data-mermaid={chart}>
      <Card size="sm">
        <CardContent className="gap-0">
          <div data-mermaid-canvas className="flex min-h-24 justify-center overflow-x-auto">
            <p className="self-center text-sm text-muted-foreground">Loading diagram...</p>
          </div>
          <details className="mt-3 text-sm" data-mermaid-text>
            <summary className="cursor-pointer text-muted-foreground">Diagram as text</summary>
            <pre className="mt-2 whitespace-pre-wrap">{chart}</pre>
          </details>
        </CardContent>
      </Card>
    </figure>
  );
}
