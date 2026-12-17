/** Salla selections may arrive as ids, option objects, or arrays. Never infer products by title. */
export function selectedProductIds(raw: unknown): number[] {
  const values = Array.isArray(raw) ? raw : raw == null ? [] : [raw];
  return [...new Set(values.map(item => {
    const value = typeof item === 'object' && item !== null ? (item as {value?: unknown; id?: unknown}).value ?? (item as {id?: unknown}).id : item;
    return typeof value === 'string' || typeof value === 'number' ? Number(value) : NaN;
  }).filter(id => Number.isSafeInteger(id) && id > 0))];
}
export function safeLink(raw: unknown, fallback = ''): string {
  if (typeof raw !== 'string') return fallback;
  const value = raw.trim();
  if (/^\/(?!\/)/.test(value) || /^https:\/\//i.test(value)) return value;
  return fallback;
}
