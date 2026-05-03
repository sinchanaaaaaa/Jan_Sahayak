import { Link } from 'react-router-dom'
import schemesData from '../data/schemes.json'
import { useLanguage } from '../context/LanguageContext'
import { useSelection } from '../context/SelectionContext'
import {
  formatAgeRange,
  formatIncome,
  formatOccupation,
  formatLand,
  formatCategories,
  formatEducation,
  formatGender,
  formatStates,
} from '../utils/criteriaDisplay'
import { CategoryIcon } from '../components/CategoryIcon'

export function Compare() {
  const { t } = useLanguage()
  const { compareIds } = useSelection()

  const schemes = compareIds
    .map((id) => schemesData.find((s) => s.id === id))
    .filter(Boolean)

  const ok = schemes.length >= 2

  return (
    <div className="mx-auto max-w-6xl animate-fade-in px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-ink-900">{t.compareTitle}</h1>
          <p className="mt-2 text-ink-600">{t.compareSubtitle}</p>
        </div>
        <div className="no-print flex flex-wrap gap-2 sm:shrink-0">
          {ok && (
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-accent to-accent-deep px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-teal-900/20 hover:brightness-110"
            >
              {t.printResults}
            </button>
          )}
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-2xl border border-white/60 bg-white/50 px-5 py-2.5 text-sm font-medium text-ink-800 ring-1 ring-slate-200/80 hover:bg-white/80"
          >
            ← {t.navHome}
          </Link>
        </div>
      </div>

      {!ok && (
        <div className="mt-10 rounded-2xl border border-dashed border-ink-200 bg-white/50 p-10 text-center text-ink-600">
          <p className="font-medium text-ink-800">{t.compareNeedMore}</p>
          <p className="mt-2 text-sm">{t.comparePickFromHome}</p>
        </div>
      )}

      {ok && (
        <p className="no-print mt-4 text-sm text-ink-500">
          {t.comparingCount}: {schemes.length} / 3
        </p>
      )}

      {ok && (
        <div
          id="jan-compare-print"
          className="mt-6 overflow-x-auto rounded-3xl border border-white/50 bg-white/60 shadow-xl shadow-slate-900/5 backdrop-blur-md print:mt-2 print:border print:border-ink-200 print:bg-white print:shadow-none"
        >
          <table className="w-full min-w-[720px] border-collapse text-left text-sm print:text-xs">
            <thead>
              <tr className="border-b border-ink-200/80 bg-teal-50/50">
                <th className="sticky left-0 z-10 bg-teal-50/95 px-4 py-3 font-display font-semibold text-ink-900 print:bg-white">
                  {t.compareAspect}
                </th>
                {schemes.map((s) => (
                  <th key={s.id} className="min-w-[180px] px-4 py-3 font-display font-semibold text-ink-900">
                    <span className="flex items-start gap-2">
                      <span className="no-print inline-flex shrink-0">
                        <CategoryIcon category={s.category} className="h-9 w-9" />
                      </span>
                      <span className="text-left leading-snug">{s.name}</span>
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              <CompareRow
                label={t.fieldDomain}
                schemes={schemes}
                fn={(s) => t.categories[s.category] || s.category}
              />
              <CompareRow
                label={t.fieldAge}
                schemes={schemes}
                fn={(s) => formatAgeRange(s.criteria)}
              />
              <CompareRow label={t.fieldIncome} schemes={schemes} fn={(s) => formatIncome(s.criteria)} />
              <CompareRow
                label={t.fieldOccupation}
                schemes={schemes}
                fn={(s) => formatOccupation(s.criteria)}
              />
              <CompareRow label={t.fieldLand} schemes={schemes} fn={(s) => formatLand(s.criteria)} />
              <CompareRow
                label={t.fieldSocialCategory}
                schemes={schemes}
                fn={(s) => formatCategories(s.criteria)}
              />
              <CompareRow
                label={t.fieldEducation}
                schemes={schemes}
                fn={(s) => formatEducation(s.criteria)}
              />
              <CompareRow label={t.fieldGender} schemes={schemes} fn={(s) => formatGender(s.criteria)} />
              <CompareRow label={t.fieldState} schemes={schemes} fn={(s) => formatStates(s.criteria)} />
              <CompareRow
                label={t.benefits}
                schemes={schemes}
                fn={(s) => s.benefits}
              />
            </tbody>
          </table>
        </div>
      )}

      {ok && (
        <p className="no-print mt-8 text-center text-xs text-ink-500">{t.disclaimer}</p>
      )}
    </div>
  )
}

function CompareRow({ label, schemes, fn }) {
  return (
    <tr className="hover:bg-white/40">
      <td className="sticky left-0 z-10 bg-white/80 px-4 py-3 font-medium text-ink-800 print:bg-white">{label}</td>
      {schemes.map((s) => (
        <td key={s.id} className="px-4 py-3 text-ink-700">
          {fn(s)}
        </td>
      ))}
    </tr>
  )
}
