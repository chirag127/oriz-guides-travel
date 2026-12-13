import { Card, CardContent } from '@chirag127/oriz-shell/ui/card';
import type { ChartSpec } from './chart-types.ts';

/**
 * Chart from a spec written in the post. This renders at build time: the data table is in the static HTML, and
 * src/scripts/islands.ts draws the recharts chart when the figure is near the viewport.
 */
export function Chart(props: ChartSpec) {
  const { title, xKey, series, data, note, type } = props;
  const spec = JSON.stringify({ type, xKey, series, data });
  return (
    <figure className="chart-figure" data-chart={spec}>
      <Card size="sm">
        <CardContent className="gap-0">
          {title && <figcaption className="mb-3 font-semibold">{title}</figcaption>}
          <div data-chart-canvas className="h-72 w-full" aria-hidden="true" />
          {note && <p className="mt-2 text-sm text-muted-foreground">{note}</p>}
          <details className="mt-3 text-sm">
            <summary className="cursor-pointer text-muted-foreground">Chart data as a table</summary>
            <div className="table-wrap mt-2">
              <table>
                <thead>
                  <tr>
                    <th scope="col">{xKey}</th>
                    {series.map((s) => (
                      <th key={s.key} scope="col">
                        {s.label ?? s.key}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.map((row, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: static rows from the post
                    <tr key={i}>
                      <td>{String(row[xKey] ?? '')}</td>
                      {series.map((s) => (
                        <td key={s.key}>{String(row[s.key] ?? '')}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </CardContent>
      </Card>
    </figure>
  );
}
