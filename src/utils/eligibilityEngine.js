/**
 * Evaluates user profile against scheme criteria.
 * Returns status: eligible | partial | not_eligible with human-readable reasons and per-rule checks.
 */

function normalizeOccupation(criteriaOcc) {
  if (Array.isArray(criteriaOcc)) return criteriaOcc
  if (typeof criteriaOcc === 'string') return [criteriaOcc]
  return []
}

export function evaluateScheme(user, scheme) {
  const c = scheme.criteria || {}
  const results = []
  const passMsgs = []
  const failMsgs = []
  const checks = []

  const age = Number(user.age)
  const income = Number(user.annualIncome)

  const track = (id, label, ok, passText, failText) => {
    results.push(ok)
    if (ok && passText) passMsgs.push(passText)
    if (!ok && failText) failMsgs.push(failText)
    checks.push({
      id,
      label,
      passed: ok,
      detail: ok ? passText || 'Met.' : failText || 'Not met.',
    })
  }

  if (c.minAge != null || c.maxAge != null) {
    if (c.minAge != null && age < c.minAge) {
      track('age', 'Age', false, '', `Below minimum (${c.minAge} years).`)
    } else if (c.maxAge != null && age > c.maxAge) {
      track('age', 'Age', false, '', `Above maximum (${c.maxAge} years).`)
    } else {
      track('age', 'Age', true, `Within range for this scheme.`, '')
    }
  }

  if (c.gender?.length) {
    const ok = c.gender.includes(user.gender) || c.gender.includes('Any')
    track('gender', 'Gender', ok, 'Matches target group.', `Needs: ${c.gender.join(', ')}.`)
  }

  if (c.states?.length) {
    const ok = c.states.includes('Any') || c.states.includes('All') || c.states.includes(user.state)
    track('state', 'State / UT', ok, 'State allowed in demo list.', `Not in scheme list for this demo.`)
  }

  if (c.education?.length) {
    const ok = c.education.includes(user.education)
    track('education', 'Education', ok, 'Your education level qualifies.', `Needs: ${c.education.join(', ')}.`)
  }

  const occs = normalizeOccupation(c.occupation)
  if (occs.length) {
    const ok = occs.includes(user.occupation)
    track('occupation', 'Occupation', ok, 'Occupation group matches.', `Target groups: ${occs.join(', ')}.`)
  }

  if (c.minIncome != null || c.maxIncome != null) {
    if (c.minIncome != null && income < c.minIncome) {
      track('income', 'Annual income', false, '', `Below ₹${c.minIncome.toLocaleString('en-IN')}.`)
    } else if (c.maxIncome != null && income > c.maxIncome) {
      track('income', 'Annual income', false, '', `Above ₹${c.maxIncome.toLocaleString('en-IN')}.`)
    } else {
      track('income', 'Annual income', true, 'Within income limits.', '')
    }
  }

  if (c.categories?.length) {
    const ok = c.categories.includes(user.category)
    track('category', 'Category', ok, 'Category is permitted.', `Allowed: ${c.categories.join(', ')}.`)
  }

  if (c.landOwned === true) {
    const ok = user.landOwnership === 'Yes'
    track('land', 'Land ownership', ok, 'Land requirement satisfied.', 'Must own cultivable land.')
  } else if (c.landOwned === false) {
    const ok = user.landOwnership === 'No'
    track('land', 'Land ownership', ok, 'Matches no-land profile.', 'Targets applicants without land.')
  }

  const total = results.length
  const passed = results.filter(Boolean).length

  const base = { scheme, checks }

  if (total === 0) {
    return {
      ...base,
      status: 'eligible',
      reason: 'No automated checks in demo data — confirm on the official portal.',
    }
  }

  if (passed === total) {
    return {
      ...base,
      status: 'eligible',
      reason: passMsgs.join(' '),
    }
  }

  if (passed === 0) {
    return {
      ...base,
      status: 'not_eligible',
      reason: failMsgs.join(' '),
    }
  }

  return {
    ...base,
    status: 'partial',
    reason: `${passed}/${total} checks passed. Gaps: ${failMsgs.join(' ')}`,
  }
}

export function evaluateAllSchemes(user, schemes) {
  return schemes.map((s) => evaluateScheme(user, s))
}
