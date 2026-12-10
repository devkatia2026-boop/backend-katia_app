const VALIDATION = 'ValidationException';

export function parseOptionalIsoCalendarDateField(
  value: unknown,
  field: string,
): string | null | undefined {
  if (value === undefined) {
    return undefined;
  }

  if (value === null) {
    return null;
  }

  if (typeof value !== 'string') {
    const err = new Error(`Campo "${field}" deve ser string ou null.`);
    err.name = VALIDATION;
    throw err;
  }

  const trimmed = value.trim();

  if (trimmed.length === 0) {
    return null;
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    const err = new Error(`Campo "${field}" deve estar no formato YYYY-MM-DD.`);
    err.name = VALIDATION;
    throw err;
  }

  const [year, month, day] = trimmed.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));

  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    const err = new Error(`Campo "${field}" deve ser uma data válida.`);
    err.name = VALIDATION;
    throw err;
  }

  return trimmed;
}