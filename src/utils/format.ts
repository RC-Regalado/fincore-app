export function formatCurrency(value?: number): string {
  return new Intl.NumberFormat('es-SV', {
    style: 'currency',
    currency: 'USD',
  }).format(value ?? 0);
}

export function formatDate(value?: string | null): string {
  if (!value) {
    return '-';
  }
  return new Intl.DateTimeFormat('es-SV', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value));
}

export function toDateTimeFilter(value?: string): string | undefined {
  if (!value) {
    return undefined;
  }
  return new Date(value).toISOString();
}
