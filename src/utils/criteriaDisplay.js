/**
 * Human-readable cells for compare table from scheme.criteria
 */

function normalizeOcc(criteriaOcc) {
  if (Array.isArray(criteriaOcc)) return criteriaOcc
  if (typeof criteriaOcc === 'string') return [criteriaOcc]
  return []
}

export function formatAgeRange(c) {
  if (c?.minAge == null && c?.maxAge == null) return '—'
  const lo = c.minAge != null ? c.minAge : '—'
  const hi = c.maxAge != null ? c.maxAge : '—'
  return `${lo} – ${hi}`
}

export function formatIncome(c) {
  const parts = []
  if (c?.maxIncome != null) parts.push(`≤ ₹${Number(c.maxIncome).toLocaleString('en-IN')}`)
  if (c?.minIncome != null) parts.push(`≥ ₹${Number(c.minIncome).toLocaleString('en-IN')}`)
  return parts.length ? parts.join('; ') : '—'
}

export function formatOccupation(c) {
  const o = normalizeOcc(c?.occupation)
  return o.length ? o.join(', ') : '—'
}

export function formatLand(c) {
  if (c?.landOwned === true) return 'Land: Yes'
  if (c?.landOwned === false) return 'Land: No'
  return 'Any'
}

export function formatCategories(c) {
  return c?.categories?.length ? c.categories.join(', ') : '—'
}

export function formatEducation(c) {
  return c?.education?.length ? c.education.join(', ') : '—'
}

export function formatGender(c) {
  return c?.gender?.length ? c.gender.join(', ') : '—'
}

export function formatStates(c) {
  if (!c?.states?.length) return '—'
  if (c.states.includes('Any') || c.states.includes('All')) return 'All states (demo)'
  return c.states.slice(0, 3).join(', ') + (c.states.length > 3 ? '…' : '')
}
