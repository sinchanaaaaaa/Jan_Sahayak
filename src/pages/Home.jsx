import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import schemesData from '../data/schemes.json'
import { SchemeCard } from '../components/SchemeCard'
import { CategoryIcon } from '../components/CategoryIcon'
import { useLanguage } from '../context/LanguageContext'
import { useSelection } from '../context/SelectionContext'

const CATEGORY_ORDER = ['Education', 'Agriculture', 'Healthcare', 'Women & Child', 'Employment']

export function Home() {
  const { t } = useLanguage()
  const { compareIds, favoriteIds } = useSelection()
  const [query, setQuery] = useState('')
  const [filterCat, setFilterCat] = useState(null)
  const [favoritesOnly, setFavoritesOnly] = useState(false)

  const schemes = schemesData

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return schemes.filter((s) => {
      const catOk = !filterCat || s.category === filterCat
      const favOk = !favoritesOnly || favoriteIds.includes(s.id)
      if (!favOk || !catOk) return false
      if (!q) return true
      const blob = `${s.name} ${s.description} ${s.benefits} ${s.eligibilitySummary}`.toLowerCase()
      return blob.includes(q)
    })
  }, [schemes, query, filterCat, favoritesOnly, favoriteIds])

  const grouped = useMemo(() => {
    const map = {}
    CATEGORY_ORDER.forEach((c) => {
      map[c] = []
    })
    filtered.forEach((s) => {
      if (!map[s.category]) map[s.category] = []
      map[s.category].push(s)
    })
    return map
  }, [filtered])

  const showCompareBar = compareIds.length > 0

  return (
    <div className={`animate-fade-in ${showCompareBar ? 'pb-24' : ''}`}>
      <section className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 sm:pt-10">
        <div className="card-premium max-w-3xl p-6 sm:p-8">
          <p className="inline-flex items-center gap-2 rounded-full border border-teal-200/60 bg-gradient-to-r from-white/80 to-teal-50/50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent-deep ring-1 ring-white/60 sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-amber-500 to-teal-500" aria-hidden />
            {t.heroBadge}
          </p>
          <h1 className="font-display mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[2.35rem] md:leading-[1.15]">
            <span className="text-gradient-brand">{t.heroTitle}</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-600 sm:text-lg">{t.heroSub}</p>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-teal-600/70">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full rounded-2xl border border-white/60 bg-white/75 py-3.5 pl-12 pr-4 text-ink-900 shadow-inner shadow-slate-900/5 outline-none ring-1 ring-white/70 backdrop-blur-md placeholder:text-ink-400 focus:border-teal-400 focus:ring-2 focus:ring-teal-400/35"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setFavoritesOnly((v) => !v)}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
              favoritesOnly
                ? 'bg-amber-500 text-white shadow-md shadow-amber-900/20'
                : 'bg-white/50 text-ink-700 ring-1 ring-white/60 hover:bg-white/80'
            }`}
          >
            ★ {t.favorites}
            {favoriteIds.length > 0 && (
              <span className="rounded-full bg-white/30 px-2 py-0.5 text-xs">{favoriteIds.length}</span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setFilterCat(null)}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
              filterCat === null
                ? 'bg-brand-navy text-white shadow-lg shadow-slate-900/25'
                : 'bg-white/50 text-ink-700 ring-1 ring-white/60 hover:bg-white/80'
            }`}
          >
            {t.allCategories}
          </button>
          {CATEGORY_ORDER.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilterCat(filterCat === cat ? null : cat)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
                filterCat === cat
                  ? 'bg-gradient-to-r from-accent to-accent-deep text-white shadow-md shadow-teal-900/20'
                  : 'bg-white/50 text-ink-700 ring-1 ring-white/60 hover:bg-white/80'
              }`}
            >
              <CategoryIcon category={cat} className="h-8 w-8 !bg-white/80" />
              {t.categories[cat] || cat}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-14 px-4 pb-20 sm:px-6">
        {CATEGORY_ORDER.map((cat) => {
          const list = grouped[cat] || []
          if (!list.length) return null
          return (
            <div key={cat}>
              <div className="mb-6 flex items-center gap-3 border-b border-white/40 pb-3">
                <CategoryIcon category={cat} className="h-12 w-12 shadow-md shadow-teal-900/10" />
                <h2 className="font-display text-2xl font-bold tracking-tight text-brand-navy">{t.categories[cat] || cat}</h2>
                <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-bold text-accent-deep ring-1 ring-teal-300/40">
                  {list.length}
                </span>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((scheme) => (
                  <SchemeCard key={scheme.id} scheme={scheme} />
                ))}
              </div>
            </div>
          )
        })}

        {filtered.length === 0 && (
          <p className="rounded-2xl border border-dashed border-ink-200 bg-white/40 py-16 text-center text-ink-500">
            {t.noSchemesMatch}
          </p>
        )}
      </section>

      <p className="mx-auto max-w-6xl px-4 pb-10 text-center text-xs text-ink-500 sm:px-6">{t.disclaimer}</p>

      {showCompareBar && (
        <div className="no-print fixed bottom-0 left-0 right-0 z-40 border-t border-white/60 bg-white/90 px-4 py-3 shadow-[0_-12px_40px_rgba(15,23,42,0.12)] backdrop-blur-2xl sm:px-6">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-ink-700">
              <span className="font-bold text-brand-navy">{compareIds.length}</span> {t.compareBar}
            </p>
            <div className="flex flex-wrap gap-2">
              {compareIds.length >= 2 ? (
                <Link
                  to="/compare"
                  className="rounded-2xl bg-gradient-to-r from-accent via-teal-600 to-indigo-700 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-teal-900/30 hover:brightness-110"
                >
                  {t.goCompare}
                </Link>
              ) : (
                <span className="self-center text-xs text-ink-500">{t.compareNeedMore}</span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
