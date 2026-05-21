export function formatCurrency(amount: number, currency = 'EUR'): string {
  return new Intl.NumberFormat('de-DE', { style: 'currency', currency }).format(amount)
}

export function formatPercent(value: number): string {
  return new Intl.NumberFormat('de-DE', {
    style: 'percent',
    minimumFractionDigits: 2,
  }).format(value / 100)
}

export function formatDate(dateString: string): string {
  return new Intl.DateTimeFormat('de-DE').format(new Date(dateString))
}
