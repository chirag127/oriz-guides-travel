// Browser only: draws charts (recharts) and diagrams (mermaid) when their figure is near the viewport.
// Both libraries load on demand, so pages without charts or diagrams ship neither.
const isDark = () => document.documentElement.classList.contains('dark');

function whenVisible(el: Element, margin: string, run: () => void): void {
  const view = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        view.disconnect();
        run();
      }
    },
    { rootMargin: margin },
  );
  view.observe(el);
}

for (const fig of document.querySelectorAll<HTMLElement>('[data-chart]')) {
  whenVisible(fig, '300px 0px', async () => {
    const canvas = fig.querySelector('[data-chart-canvas]');
    if (!canvas || !fig.dataset.chart) return;
    const [{ createElement }, { createRoot }, { default: ChartView }] = await Promise.all([
      import('react'),
      import('react-dom/client'),
      import('../components/mdx/ChartView.tsx'),
    ]);
    createRoot(canvas).render(createElement(ChartView, JSON.parse(fig.dataset.chart)));
  });
}

let counter = 0;
for (const fig of document.querySelectorAll<HTMLElement>('[data-mermaid]')) {
  const canvas = fig.querySelector<HTMLElement>('[data-mermaid-canvas]');
  const text = fig.querySelector<HTMLDetailsElement>('[data-mermaid-text]');
  const chart = fig.dataset.mermaid;
  if (!canvas || !chart) continue;
  const id = `mermaid-${++counter}`;
  const draw = async () => {
    try {
      const { default: mermaid } = await import('mermaid');
      const dark = isDark();
      mermaid.initialize({
        startOnLoad: false,
        securityLevel: 'strict',
        theme: dark ? 'dark' : 'default',
        fontFamily: 'ui-sans-serif, system-ui, sans-serif',
      });
      const out = await mermaid.render(`${id}-${dark ? 'd' : 'l'}`, chart);
      canvas.innerHTML = out.svg;
      canvas.setAttribute('role', 'img');
      canvas.setAttribute('aria-label', 'Diagram');
    } catch {
      canvas.textContent = 'The diagram could not be drawn. Its text is below.';
      if (text) text.open = true;
    }
  };
  whenVisible(fig, '400px 0px', () => {
    void draw();
    new MutationObserver(() => void draw()).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
  });
}
