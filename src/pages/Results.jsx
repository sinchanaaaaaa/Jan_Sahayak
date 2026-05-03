import { useEffect, useMemo, useState } from 'react'
import { Link, Navigate, useLocation, useSearchParams } from 'react-router-dom'
import schemesData from '../data/schemes.json'
import { ResultCard } from '../components/ResultCard'
import { evaluateAllSchemes } from '../utils/eligibilityEngine'
import { useLanguage } from '../context/LanguageContext'
import { useSelection } from '../context/SelectionContext'
import { getFavoriteIds, getStoredUser, setStoredUser } from '../utils/storage'
import { decodeProfileParam, encodeProfileParam } from '../utils/profileCodec'

function sortWithFavoritesFirst(items) {
  const fav = new Set(getFavoriteIds())
  return [...items].sort((a, b) => {
    const fa = fav.has(a.scheme.id) ? 0 : 1
    const fb = fav.has(b.scheme.id) ? 0 : 1
    if (fa !== fb) return fa - fb
    return a.scheme.name.localeCompare(b.scheme.name)
  })
}

function appendSchemeBlocks(lines, t, items) {
  items.forEach((x) => {
    const { scheme } = x
    lines.push(`  • ${scheme.name}`)
    lines.push(`    ${t.eligibilityExplanation}: ${x.reason}`)
    const steps = Array.isArray(scheme.nextSteps) ? scheme.nextSteps : []
    steps.forEach((step, i) => lines.push(`    ${i + 1}. ${step}`))
    if (scheme.officialUrl) lines.push(`    ${t.officialPortal}: ${scheme.officialUrl}`)
    lines.push('')
  })
}

function buildSummaryText(t, user, eligible, partial, notEligible) {
  const lines = [
    `${t.brand} — ${t.resultsTitle} (demo)`,
    `---`,
    `${t.age}: ${user.age} | ${t.gender}: ${user.gender} | ${t.state}: ${user.state}`,
    `${t.education}: ${user.education} | ${t.occupation}: ${user.occupation}`,
    `${t.annualIncome}: ₹${Number(user.annualIncome).toLocaleString('en-IN')} | ${t.category}: ${user.category} | ${t.landOwnership}: ${user.landOwnership}`,
    '',
    `✓ ${t.eligible} (${eligible.length})`,
  ]
  appendSchemeBlocks(lines, t, eligible)
  lines.push(`⚠ ${t.partial} (${partial.length})`)
  appendSchemeBlocks(lines, t, partial)
  lines.push(`✕ ${t.notEligible} (${notEligible.length})`)
  appendSchemeBlocks(lines, t, notEligible)
  lines.push(t.disclaimer)
  return lines.join('\n')
}

export function Results() {
  const { t } = useLanguage()
  const { favoriteIds } = useSelection()
  const location = useLocation()
  const [searchParams] = useSearchParams()
  const [toast, setToast] = useState(null)

  const fromQuery = useMemo(() => decodeProfileParam(searchParams.get('p')), [searchParams])

  const user = location.state?.user ?? getStoredUser() ?? fromQuery ?? null

  useEffect(() => {
    if (fromQuery) {
      setStoredUser(fromQuery)
    }
  }, [fromQuery])

  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => setToast(null), 2200)
    return () => clearTimeout(id)
  }, [toast])

  const { eligible, partial, notEligible } = useMemo(() => {
    if (!user) {
      return { eligible: [], partial: [], notEligible: [] }
    }
    const all = evaluateAllSchemes(user, schemesData)
    const eligibleRaw = all.filter((x) => x.status === 'eligible')
    const partialRaw = all.filter((x) => x.status === 'partial')
    const notRaw = all.filter((x) => x.status === 'not_eligible')
    return {
      eligible: sortWithFavoritesFirst(eligibleRaw),
      partial: sortWithFavoritesFirst(partialRaw),
      notEligible: sortWithFavoritesFirst(notRaw),
    }
  }, [user, favoriteIds])

  const shareUrl = useMemo(() => {
    if (!user || typeof window === 'undefined') return ''
    const p = encodeProfileParam(user)
    if (!p) return ''
    return `${window.location.origin}/results?p=${encodeURIComponent(p)}`
  }, [user])

  const handleCopySummary = async () => {
    const text = buildSummaryText(t, user, eligible, partial, notEligible)
    try {
      await navigator.clipboard.writeText(text)
      setToast(t.summaryCopied)
    } catch {
      window.prompt('Copy:', text)
    }
  }

  const handleCopyLink = async () => {
    if (!shareUrl) return
    try {
      await navigator.clipboard.writeText(shareUrl)
      setToast(t.linkCopied)
    } catch {
      window.prompt('Copy link:', shareUrl)
    }
  }

  const handlePrint = () => {
    window.print()
  }

  if (!user) {
    return <Navigate to="/eligibility" replace />
  }

  const favCount = favoriteIds.length

  return (
    <div className="mx-auto max-w-4xl animate-fade-in px-4 py-10 sm:px-6">
      <div className="no-print flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-ink-900">{t.resultsTitle}</h1>
          <p className="mt-1 text-sm text-ink-600">
            {t.resultsIntro} {favCount > 0 ? `${t.shortlistFirst}. ` : ''}
            {t.disclaimer}
          </p>
        </div>
        <Link
          to="/eligibility"
          className="inline-flex items-center justify-center rounded-2xl border border-white/60 bg-white/50 px-5 py-2.5 text-sm font-medium text-ink-800 ring-1 ring-slate-200/80 backdrop-blur-sm hover:bg-white/80"
        >
          ← {t.formTitle}
        </Link>
      </div>

      <div className="no-print mt-6 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleCopySummary}
          className="rounded-2xl border border-white/60 bg-white/60 px-4 py-2.5 text-sm font-medium text-ink-800 ring-1 ring-slate-200/80 hover:bg-white"
        >
          {t.copySummary}
        </button>
        <button
          type="button"
          onClick={handleCopyLink}
          className="rounded-2xl border border-white/60 bg-white/60 px-4 py-2.5 text-sm font-medium text-ink-800 ring-1 ring-slate-200/80 hover:bg-white"
        >
          {t.copyLink}
        </button>
        <button
          type="button"
          onClick={handlePrint}
          className="rounded-2xl bg-gradient-to-r from-accent to-accent-deep px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-teal-900/20 hover:brightness-110"
        >
          {t.printResults}
        </button>
        {toast && (
          <span className="text-sm font-medium text-emerald-700" role="status">
            {toast}
          </span>
        )}
      </div>
      <p className="no-print mt-2 text-xs text-ink-500">{t.shareNote}</p>

      <div id="jan-results-print" className="mt-10 space-y-12 print:mt-4">
        <section>
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-emerald-800 print:text-black">
            <span className="text-xl print:hidden" aria-hidden>
              ✓
            </span>
            {t.eligible}
            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800 print:bg-gray-200 print:text-black">
              {eligible.length}
            </span>
          </h2>
          {eligible.length === 0 ? (
            <p className="rounded-2xl border border-emerald-200/50 bg-emerald-50/30 py-8 text-center text-sm text-ink-600">
              No fully matching schemes under demo rules.
            </p>
          ) : (
            <div className="space-y-4">
              {eligible.map((item) => (
                <ResultCard key={item.scheme.id} item={item} variant="eligible" />
              ))}
            </div>
          )}
        </section>

        <section>
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-amber-900 print:text-black">
            <span className="text-xl print:hidden" aria-hidden>
              ⚠
            </span>
            {t.partial}
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-900 print:bg-gray-200 print:text-black">
              {partial.length}
            </span>
          </h2>
          {partial.length === 0 ? (
            <p className="rounded-2xl border border-amber-200/50 bg-amber-50/30 py-8 text-center text-sm text-ink-600">
              No partial matches.
            </p>
          ) : (
            <div className="space-y-4">
              {partial.map((item) => (
                <ResultCard key={item.scheme.id} item={item} variant="partial" />
              ))}
            </div>
          )}
        </section>

        <section>
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-rose-900 print:text-black">
            <span className="text-xl print:hidden" aria-hidden>
              ✕
            </span>
            {t.notEligible}
            <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-bold text-rose-900 print:bg-gray-200 print:text-black">
              {notEligible.length}
            </span>
          </h2>
          {notEligible.length === 0 ? (
            <p className="rounded-2xl border border-rose-200/50 bg-rose-50/30 py-8 text-center text-sm text-ink-600">
              —
            </p>
          ) : (
            <div className="space-y-4">
              {notEligible.map((item) => (
                <ResultCard key={item.scheme.id} item={item} variant="not_eligible" />
              ))}
            </div>
          )}
        </section>
      </div>

      <p className="no-print mt-12 text-center text-xs text-ink-500">{t.disclaimer}</p>
    </div>
  )
}
