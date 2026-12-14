// Pulls a checklist out of a post's own list sections. Only list items under a heading that says
// "checklist" or "packing list" are used. Nothing is invented: no such section means no checklist.
const HEADING = /^(#{1,6})\s+(.+?)\s*#*\s*$/;
const ITEM = /^ {0,3}(?:[-*+]|\d+[.)])\s+(.+)$/;
const SECTION = /check\s?list|packing list/i;

function clean(text: string): string {
  return text
    .replace(/^\[[ xX]\]\s+/, '')
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/(\*\*|__|\*|_|`)/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function extractChecklist(body: string, max = 15): string[] {
  const items: string[] = [];
  let depth = 0;
  let fenced = false;
  for (const line of body.split(/\r?\n/)) {
    if (/^\s*(```|~~~)/.test(line)) {
      fenced = !fenced;
      continue;
    }
    if (fenced) continue;
    const heading = HEADING.exec(line);
    if (heading) {
      const level = (heading[1] ?? '').length;
      if (depth > 0 && level <= depth) depth = 0;
      if (depth === 0 && SECTION.test(heading[2] ?? '')) depth = level;
      continue;
    }
    if (depth === 0) continue;
    const item = ITEM.exec(line);
    const text = item?.[1] ? clean(item[1]) : '';
    if (text && !items.includes(text)) items.push(text);
    if (items.length >= max) break;
  }
  return items;
}
