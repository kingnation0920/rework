export function makeChannelSlug(name: string, suffix = ''): string {
  const base = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  const safeBase = base || 'channel';
  const safeSuffix = suffix.trim().replace(/[^a-z0-9]+/gi, '').toLowerCase();

  return safeSuffix ? `${safeBase}-${safeSuffix}` : safeBase;
}
