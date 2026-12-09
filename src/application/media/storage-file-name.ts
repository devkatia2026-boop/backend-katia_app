import path from 'path';

export function sanitizeStorageFileName(originalName: string): string {
  const base = path.basename(originalName.trim() || 'arquivo');
  const ext = path
    .extname(base)
    .toLowerCase()
    .slice(0, 32)
    .replace(/[^a-z0-9.]/g, '');
  const stemRaw = path.basename(base, path.extname(base));
  const stem = stemRaw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9._-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 160);
  const safeStem = stem.length > 0 ? stem : 'arquivo';

  return `${safeStem}${ext}`;
}