import { Link } from 'react-router-dom'
import { CategoryIcon } from './CategoryIcon'
import { useLanguage } from '../context/LanguageContext'
import { useSelection } from '../context/SelectionContext'

export function SchemeCard({ scheme }) {
  const { t } = useLanguage()
  const { compareIds, favoriteIds, toggleCompare, toggleFavorite } = useSelection()
  const label = t.categories[scheme.category] || scheme.category

  const inCompare = compareIds.includes(scheme.id)
  const isFav = favoriteIds.includes(scheme.id)
  const compareDisabled = !inCompare && compareIds.length >= 3

  const handleFav = (e) => {
    e.preventDefault()
    e.stopPropagation()
    toggleFavorite(scheme.id)
  }

  const handleCompare = (e) => {
    e.preventDefault()
    e.stopPropagation()
    const r = toggleCompare(scheme.id)
    if (!r.ok && r.message) {
      window.alert(r.message)
    }
  }

  return (
    <article className="card-premium group relative flex h-full flex-col p-6 pt-7 transition duration-300 hover:-translate-y-1 hover:shadow-glow">
      <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-teal-100/0 via-transparent to-indigo-100/25 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative flex flex-1 flex-col">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <CategoryIcon category={scheme.category} className="h-12 w-12 shadow-md shadow-teal-900/15" />
            <button
              type="button"
              onClick={handleFav}
              className="no-print rounded-xl border border-white/60 bg-white/70 p-2 text-amber-500 shadow-sm ring-1 ring-white/70 transition hover:bg-white"
              title={t.favorites}
              aria-pressed={isFav}
              aria-label={t.favorites}
            >
              {isFav ? '★' : '☆'}
            </button>
          </div>
          <div className="flex flex-col items-end gap-2">
            <span className="rounded-full bg-gradient-to-r from-teal-50 to-white px-3 py-1 text-xs font-bold text-accent-deep ring-1 ring-teal-300/50">
              {label}
            </span>
            <button
              type="button"
              onClick={handleCompare}
              disabled={compareDisabled}
              className={`no-print rounded-full px-3 py-1 text-xs font-bold ring-1 transition ${
                inCompare
                  ? 'bg-gradient-to-r from-accent to-accent-deep text-white ring-transparent shadow-md'
                  : compareDisabled
                    ? 'cursor-not-allowed bg-white/35 text-ink-400 ring-white/40'
                    : 'bg-white/75 text-brand-navy ring-white/70 hover:bg-white'
              }`}
              title={compareDisabled ? t.compareFull : t.addToCompare}
            >
              {inCompare ? t.inCompare : t.addToCompare}
            </button>
          </div>
        </div>
        <h3 className="font-display text-lg font-bold leading-snug text-brand-navy">{scheme.name}</h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-600">{scheme.description}</p>
        <div className="mt-4 space-y-2 text-sm">
          <p>
            <span className="font-semibold text-ink-800">{t.benefits}: </span>
            <span className="text-ink-600">{scheme.benefits}</span>
          </p>
          <p>
            <span className="font-semibold text-ink-800">{t.eligibilitySummary}: </span>
            <span className="text-ink-600">{scheme.eligibilitySummary}</span>
          </p>
        </div>
        {scheme.officialUrl && (
          <a
            href={scheme.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="no-print mt-4 inline-flex items-center gap-1 text-xs font-bold text-accent-deep underline-offset-4 hover:underline"
          >
            {t.openOfficialSite} ↗
          </a>
        )}
        <div className="mt-auto pt-6">
          <Link
            to="/eligibility"
            state={{ schemeId: scheme.id }}
            className="inline-flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-accent via-teal-600 to-indigo-800 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-teal-900/25 transition hover:brightness-110 active:scale-[0.98]"
          >
            {t.checkEligibility}
          </Link>
        </div>
      </div>
    </article>
  )
}
