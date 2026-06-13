// Small formatting helpers shared across the app.

export function formatNumber(value) {
  return new Intl.NumberFormat('uz-UZ').format(value)
}

export function formatPrice(value, currency = "so'm") {
  return `${formatNumber(value)} ${currency}`
}

export function formatDate(dateString) {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat('uz-UZ', {
    day: '2-digit',
    month: 'short',
  }).format(date)
}
