import { NavLink } from 'react-router-dom'
import { LANGS } from '../i18n/strings'
import { useLanguage } from '../context/LanguageContext'
import { useSelection } from '../context/SelectionContext'

export function Navbar() {
  const { t, lang, setLang } = useLanguage()
  const { compareCount } = useSelection()

  const linkClass = ({ isActive }) =>
    `rounded-full px-3.5 py-2 text-sm font-semibold transition-all duration-200 sm:px-4 ${
      isActive
        ? 'bg-white text-brand-navy shadow-glow ring-1 ring-white/80'
        : 'text-ink-600 hover:bg-white/55 hover:text-brand-navy'
    }`

  return (
    <header className="no-print sticky top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/55 bg-white/45 px-3 py-2.5 shadow-soft backdrop-blur-2xl sm:gap-4 sm:px-5 sm:py-3">
        <NavLink to="/" className="group flex min-w-0 items-center gap-3">
          <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-accent via-teal-600 to-indigo-700 text-sm font-bold text-white shadow-lg shadow-teal-900/25 ring-2 ring-white/50">
            <span className="absolute inset-0 bg-gradient-to-tr from-white/25 to-transparent opacity-60" />
            <span className="relative font-display tracking-tight">JS</span>
          </span>
          <div className="min-w-0">
            <p className="font-display truncate text-base font-bold tracking-tight text-brand-navy sm:text-lg">{t.brand}</p>
            <p className="truncate text-[11px] font-medium text-ink-500 sm:text-xs">{t.tagline}</p>
          </div>
        </NavLink>

        <nav className="flex flex-wrap items-center justify-end gap-1.5 sm:gap-2">
          <NavLink to="/" className={linkClass}>
            {t.navHome}
          </NavLink>
          <NavLink to="/eligibility" className={linkClass}>
            {t.navChecker}
          </NavLink>
          <NavLink to="/compare" className={linkClass}>
            <span className="inline-flex items-center gap-1.5">
              {t.navCompare}
              {compareCount > 0 && (
                <span className="rounded-full bg-gradient-to-r from-accent to-accent-deep px-2 py-0.5 text-[10px] font-bold text-white shadow-sm">
                  {compareCount}
                </span>
              )}
            </span>
          </NavLink>

          <label className="ml-0.5 flex min-w-0 items-center gap-1.5 rounded-full border border-white/60 bg-white/60 px-2.5 py-1.5 text-[11px] font-medium text-ink-600 shadow-inner shadow-white/40 ring-1 ring-white/70 sm:ml-1 sm:gap-2 sm:px-3 sm:text-xs">
            <span className="hidden text-ink-500 sm:inline">{t.langLabel}</span>
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value)}
              className="max-w-[9.5rem] cursor-pointer truncate bg-transparent font-semibold text-brand-navy outline-none sm:max-w-none"
              aria-label={t.langLabel}
            >
              {LANGS.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.label}
                </option>
              ))}
            </select>
          </label>
        </nav>
      </div>
    </header>
  )
}
