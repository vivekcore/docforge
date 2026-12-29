export function parsePages(input: string, count: number) {
  const pages = new Set<number>();
  if (!input.trim()) return [];
  for (const token of input.split(",")) {
    const range = /^(\d+)(?:\s*-\s*(\d+))?$/.exec(token.trim());
    if (!range) return [];
    const first = Number(range[1]);
    const last = Number(range[2] ?? range[1]);
    if (first < 1 || first > last || last > count) return [];
    for (let n = first; n <= last; n++) pages.add(n);
  }
  return [...pages].sort((a, b) => a - b);
}
