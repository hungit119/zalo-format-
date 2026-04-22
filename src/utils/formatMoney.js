/**
 * Format a number into Vietnamese money format with dots as thousand separators.
 * e.g. 2052000 -> "2.052.000"
 */
export function formatMoney(value) {
  if (!value && value !== 0) return ''
  const num = Math.round(Number(value))
  if (isNaN(num)) return ''
  return num.toLocaleString('vi-VN').replace(/,/g, '.')
}
