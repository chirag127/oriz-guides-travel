import { describe, expect, it } from 'vitest';
import { extractChecklist } from '@/lib/checklist';

describe('extractChecklist', () => {
  it('takes list items under a checklist heading, including subheadings', () => {
    const body =
      '## 3. Physical inspection checklist\n\nIntro.\n\n### Body\n\n- Uneven **gaps**.\n- Rust, see [guide](/x/).\n\n## Other\n\n- not me\n';
    expect(extractChecklist(body)).toEqual(['Uneven gaps.', 'Rust, see guide.']);
  });
  it('handles numbered lists and ignores code fences', () => {
    const body = '## Packing list\n\n1. Passport\n2. Charger\n\n```\n- code\n```\n';
    expect(extractChecklist(body)).toEqual(['Passport', 'Charger']);
  });
  it('returns nothing when there is no checklist section', () => {
    expect(extractChecklist('## Tips\n\n- one\n- two\n')).toEqual([]);
  });
  it('caps the item count', () => {
    const body = `## Checklist\n\n${Array.from({ length: 30 }, (_, i) => `- item ${i}`).join('\n')}\n`;
    expect(extractChecklist(body, 10)).toHaveLength(10);
  });
});
