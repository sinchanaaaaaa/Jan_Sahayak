const LANG = 'jansahayak-lang'
const USER = 'jansahayak-user'
const FORM = 'jansahayak-form'
const FAV = 'jansahayak-favorites'
const CMP = 'jansahayak-compare'
const MAX_COMPARE = 3

function safeGet(key) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

function safeSet(key, value) {
  try {
    if (value == null) localStorage.removeItem(key)
    else localStorage.setItem(key, value)
  } catch {
    /* private mode or quota */
  }
}

const VALID_LANGS = new Set(['en', 'hi', 'kn', 'te'])

export function getStoredLang() {
  const v = safeGet(LANG)
  return VALID_LANGS.has(v) ? v : null
}

export function setStoredLang(lang) {
  safeSet(LANG, lang)
}

export function getStoredUser() {
  const raw = safeGet(USER)
  if (!raw) return null
  try {
    const u = JSON.parse(raw)
    if (u && typeof u === 'object' && 'age' in u) return u
  } catch {
    /* ignore */
  }
  return null
}

export function setStoredUser(user) {
  safeSet(USER, user ? JSON.stringify(user) : null)
}

export function getStoredForm() {
  const raw = safeGet(FORM)
  if (!raw) return null
  try {
    const f = JSON.parse(raw)
    if (f && typeof f === 'object') return f
  } catch {
    /* ignore */
  }
  return null
}

export function setStoredForm(form) {
  safeSet(FORM, form ? JSON.stringify(form) : null)
}

function parseIdArray(raw) {
  if (!raw) return []
  try {
    const a = JSON.parse(raw)
    return Array.isArray(a) ? a.filter((x) => typeof x === 'string') : []
  } catch {
    return []
  }
}

export function getFavoriteIds() {
  return parseIdArray(safeGet(FAV))
}

export function setFavoriteIds(ids) {
  safeSet(FAV, JSON.stringify(ids))
}

export function toggleFavoriteId(id) {
  const cur = getFavoriteIds()
  const has = cur.includes(id)
  const next = has ? cur.filter((x) => x !== id) : [...cur, id]
  setFavoriteIds(next)
  return next
}

export function isFavoriteId(id) {
  return getFavoriteIds().includes(id)
}

export function getCompareIds() {
  return parseIdArray(safeGet(CMP)).slice(0, MAX_COMPARE)
}

export function setCompareIds(ids) {
  const next = ids.filter((x) => typeof x === 'string').slice(0, MAX_COMPARE)
  safeSet(CMP, JSON.stringify(next))
}

/** Returns { ok: boolean, ids: string[], message?: string } */
export function toggleCompareId(id) {
  const cur = getCompareIds()
  if (cur.includes(id)) {
    const next = cur.filter((x) => x !== id)
    setCompareIds(next)
    return { ok: true, ids: next }
  }
  if (cur.length >= MAX_COMPARE) {
    return { ok: false, ids: cur, message: `You can compare at most ${MAX_COMPARE} schemes.` }
  }
  const next = [...cur, id]
  setCompareIds(next)
  return { ok: true, ids: next }
}

export function clearCompareIds() {
  safeSet(CMP, null)
}

