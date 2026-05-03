/** Encode/decode user profile for ?p= share links (browser-safe base64url). */

export function encodeProfileParam(user) {
  if (!user || typeof user !== 'object') return ''
  try {
    const json = JSON.stringify(user)
    const b64 = btoa(unescape(encodeURIComponent(json)))
    return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
  } catch {
    return ''
  }
}

export function decodeProfileParam(param) {
  if (!param || typeof param !== 'string') return null
  try {
    let b64 = param.replace(/-/g, '+').replace(/_/g, '/')
    while (b64.length % 4) b64 += '='
    const json = decodeURIComponent(escape(atob(b64)))
    const u = JSON.parse(json)
    if (u && typeof u === 'object' && 'age' in u && 'annualIncome' in u) return u
  } catch {
    /* ignore */
  }
  return null
}
