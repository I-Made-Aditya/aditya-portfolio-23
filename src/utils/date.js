// '2026-12-13' -> '13-12-2026'
export const formatDate = (iso) => (iso ? iso.split('-').reverse().join('-') : '')

export const newestFirst = (a, b) => b.date.localeCompare(a.date)
