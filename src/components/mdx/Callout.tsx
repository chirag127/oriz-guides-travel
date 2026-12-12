import { Alert, AlertDescription, AlertTitle } from '@chirag127/oriz-shell/ui/alert';
import { Info, Lightbulb, TriangleAlert } from 'lucide-react';
import type { ReactNode } from 'react';

const STYLES = {
  info: { Icon: Info, className: 'border-sky-500/40 bg-sky-500/5', label: 'Note' },
  tip: { Icon: Lightbulb, className: 'border-emerald-500/40 bg-emerald-500/5', label: 'Tip' },
  warning: { Icon: TriangleAlert, className: 'border-amber-500/50 bg-amber-500/10', label: 'Warning' },
} as const;

export interface CalloutProps {
  readonly type?: keyof typeof STYLES;
  readonly title?: string;
  readonly children?: ReactNode;
}

export function Callout({ type = 'info', title, children }: CalloutProps) {
  const style = STYLES[type] ?? STYLES.info;
  const { Icon } = style;
  return (
    <Alert role="note" className={`callout ${style.className}`}>
      <Icon aria-hidden="true" />
      <AlertTitle>{title ?? style.label}</AlertTitle>
      <AlertDescription className="callout-body text-foreground">{children}</AlertDescription>
    </Alert>
  );
}
