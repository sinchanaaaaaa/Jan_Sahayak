import { useState } from 'react'
import { CategoryIcon } from './CategoryIcon'
import { useLanguage } from '../context/LanguageContext'

const styles = {
  eligible: {
    ring: 'ring-emerald-400/40',
    bg: 'from-emerald-50/90 to-white/80',
    badge: 'bg-emerald-500/15 text-emerald-800',
    dot: 'bg-emerald-500',
  },
  partial: {
    ring: 'ring-amber-400/40',
    bg: 'from-amber-50/90 to-white/80',
    badge: 'bg-amber-500/15 text-amber-900',
    dot: 'bg-amber-500',
  },
  not_eligible: {
    ring: 'ring-rose-400/40',
    bg: 'from-rose-50/90 to-white/80',
    badge: 'bg-rose-500/15 text-rose-900',
    dot: 'bg-rose-500',
  },
}

export function ResultCard({ item, variant }) {
  const { scheme, reason, checks = [] } = item
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const s = styles[variant] || styles.not_eligible
  const catLabel = t.categories[scheme.category] || scheme.category
  const hasChecks = checks.length > 0
  const steps = Array.isArray(scheme.nextSteps) ? scheme.nextSteps : []
  const officialUrl = scheme.officialUrl

  return (
    <article
      className={`print-break relative overflow-hidden rounded-2xl border border-white/50 bg-gradient-to-br ${s.bg} p-5 shadow-md backdrop-blur-sm ring-1 ${s.ring} animate-slide-up`}
    >
      <div className="flex items-start gap-3">
        <CategoryIcon category={scheme.category} className="h-11 w-11" />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-display font-semibold text-ink-900">{scheme.name}</h3>
            <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${s.badge}`}>{catLabel}</span>
          </div>
          <p className="mt-1 text-sm text-ink-600">{scheme.benefits}</p>

          <p className="mt-3 text-sm">
            <span className="font-semibold text-ink-800">{t.eligibilityExplanation}: </span>
            <span className="text-ink-700">{reason}</span>
          </p>

          {hasChecks && (
            <div className="no-print mt-4">
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className="inline-flex items-center gap-2 rounded-xl border border-white/60 bg-white/50 px-3 py-2 text-xs font-semibold text-accent-deep ring-1 ring-teal-500/20 hover:bg-white/80"
                aria-expanded={open}
              >
                <span>{t.whyDetail}</span>
                <span className="text-ink-400" aria-hidden>
                  {open ? '▴' : '▾'}
                </span>
              </button>
              {open && (
                <ul className="mt-3 space-y-2 rounded-xl border border-white/50 bg-white/40 p-3 text-sm ring-1 ring-slate-200/60">
                  {checks.map((c) => (
                    <li key={c.id} className="flex gap-2">
                      <span
                        className={`shrink-0 rounded px-1.5 py-0.5 text-xs font-bold ${
                          c.passed ? 'bg-emerald-100 text-emerald-900' : 'bg-rose-100 text-rose-900'
                        }`}
                      >
                        {c.passed ? t.rulePass : t.ruleFail}
                      </span>
                      <span>
                        <span className="font-medium text-ink-800">{c.label}: </span>
                        <span className="text-ink-700">{c.detail}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {hasChecks && (
            <div className="mt-3 hidden print:block">
              <p className="text-xs font-semibold text-ink-800">{t.whyDetail}</p>
              <ul className="mt-2 space-y-1 text-xs text-ink-700">
                {checks.map((c) => (
                  <li key={c.id}>
                    [{c.passed ? t.rulePass : t.ruleFail}] {c.label}: {c.detail}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {steps.length > 0 && (
            <div className="mt-4 rounded-xl border border-teal-200/50 bg-white/50 p-4 ring-1 ring-teal-500/10">
              <p className="font-display text-sm font-semibold text-ink-900">{t.nextStepsTitle}</p>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm text-ink-700">
                {steps.map((step, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {step}
                  </li>
                ))}
              </ol>
              {officialUrl && (
                <div className="no-print mt-3 flex flex-wrap items-center gap-3">
                  <a
                    href={officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-deep px-4 py-2 text-xs font-semibold text-white shadow-sm hover:brightness-110"
                  >
                    {t.openOfficialSite}
                    <span aria-hidden>↗</span>
                  </a>
                  <span className="text-xs text-ink-500">{officialUrl}</span>
                </div>
              )}
              <p className="mt-3 text-xs leading-relaxed text-ink-500">{t.nextStepsNote}</p>
              {officialUrl && (
                <p className="mt-1 hidden text-xs text-ink-600 print:block">
                  {t.officialPortal}: {officialUrl}
                </p>
              )}
            </div>
          )}
        </div>
        <span className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${s.dot}`} aria-hidden />
      </div>
    </article>
  )
}
