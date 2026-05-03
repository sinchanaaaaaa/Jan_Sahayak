import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import schemesData from '../data/schemes.json'
import { INDIAN_STATES } from '../data/states'
import { useLanguage } from '../context/LanguageContext'
import { getStoredForm, setStoredForm, setStoredUser } from '../utils/storage'

const initialForm = {
  age: '',
  gender: 'Male',
  state: 'Karnataka',
  education: 'Graduate',
  occupation: 'Working',
  annualIncome: '',
  category: 'General',
  landOwnership: 'No',
}

export function Eligibility() {
  const { t } = useLanguage()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState(() => {
    const saved = getStoredForm()
    return saved ? { ...initialForm, ...saved } : initialForm
  })

  const schemeHint = location.state?.schemeId
    ? schemesData.find((s) => s.id === location.state.schemeId)
    : null

  useEffect(() => {
    if (location.state?.prefill && typeof location.state.prefill === 'object') {
      setForm((f) => ({ ...f, ...location.state.prefill }))
    }
  }, [location.state])

  const update = (key, value) => setForm((f) => ({ ...f, [key]: value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    const user = {
      age: form.age,
      gender: form.gender,
      state: form.state,
      education: form.education,
      occupation: form.occupation,
      annualIncome: form.annualIncome === '' ? 0 : Number(form.annualIncome),
      category: form.category,
      landOwnership: form.landOwnership,
    }
    setStoredUser(user)
    setStoredForm(form)
    navigate('/results', { state: { user } })
  }

  return (
    <div className="mx-auto max-w-3xl animate-fade-in px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-ink-900">{t.formTitle}</h1>
      <p className="mt-2 text-ink-600">{t.formSubtitle}</p>

      {schemeHint && (
        <div className="mt-6 rounded-2xl border border-teal-200/60 bg-teal-50/50 p-4 text-sm text-ink-800 ring-1 ring-teal-500/20 backdrop-blur-sm">
          <span className="font-semibold">Selected scheme: </span>
          {schemeHint.name}. Results will include all programmes.
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="mt-8 space-y-6 rounded-3xl border border-white/50 bg-white/50 p-6 shadow-xl shadow-slate-900/5 backdrop-blur-md sm:p-8"
      >
        <div className="grid gap-6 sm:grid-cols-2">
          <label className="block text-sm font-medium text-ink-800">
            {t.age}
            <input
              required
              type="number"
              min={1}
              max={120}
              value={form.age}
              onChange={(e) => update('age', e.target.value)}
              className="mt-2 w-full rounded-xl border border-white/60 bg-white/70 px-4 py-3 text-ink-900 outline-none ring-1 ring-slate-200/80 focus:border-teal-300 focus:ring-2 focus:ring-teal-400/30"
            />
          </label>
          <label className="block text-sm font-medium text-ink-800">
            {t.gender}
            <select
              value={form.gender}
              onChange={(e) => update('gender', e.target.value)}
              className="mt-2 w-full rounded-xl border border-white/60 bg-white/70 px-4 py-3 text-ink-900 outline-none ring-1 ring-slate-200/80 focus:border-teal-300 focus:ring-2 focus:ring-teal-400/30"
            >
              <option value="Male">{t.male}</option>
              <option value="Female">{t.female}</option>
              <option value="Other">{t.other}</option>
            </select>
          </label>
          <label className="block text-sm font-medium text-ink-800 sm:col-span-2">
            {t.state}
            <select
              value={form.state}
              onChange={(e) => update('state', e.target.value)}
              className="mt-2 w-full rounded-xl border border-white/60 bg-white/70 px-4 py-3 text-ink-900 outline-none ring-1 ring-slate-200/80 focus:border-teal-300 focus:ring-2 focus:ring-teal-400/30"
            >
              {INDIAN_STATES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm font-medium text-ink-800 sm:col-span-2">
            {t.education}
            <select
              value={form.education}
              onChange={(e) => update('education', e.target.value)}
              className="mt-2 w-full rounded-xl border border-white/60 bg-white/70 px-4 py-3 text-ink-900 outline-none ring-1 ring-slate-200/80 focus:border-teal-300 focus:ring-2 focus:ring-teal-400/30"
            >
              <option value="Below 10th">Below 10th</option>
              <option value="10th Pass">10th Pass</option>
              <option value="12th Pass">12th Pass</option>
              <option value="Graduate">Graduate</option>
              <option value="Post Graduate">Post Graduate</option>
            </select>
          </label>
          <label className="block text-sm font-medium text-ink-800">
            {t.occupation}
            <select
              value={form.occupation}
              onChange={(e) => update('occupation', e.target.value)}
              className="mt-2 w-full rounded-xl border border-white/60 bg-white/70 px-4 py-3 text-ink-900 outline-none ring-1 ring-slate-200/80 focus:border-teal-300 focus:ring-2 focus:ring-teal-400/30"
            >
              <option value="Student">{t.student}</option>
              <option value="Farmer">{t.farmer}</option>
              <option value="Unemployed">{t.unemployed}</option>
              <option value="Working">{t.working}</option>
            </select>
          </label>
          <label className="block text-sm font-medium text-ink-800">
            {t.annualIncome}
            <input
              required
              type="number"
              min={0}
              step={1000}
              value={form.annualIncome}
              onChange={(e) => update('annualIncome', e.target.value)}
              className="mt-2 w-full rounded-xl border border-white/60 bg-white/70 px-4 py-3 text-ink-900 outline-none ring-1 ring-slate-200/80 focus:border-teal-300 focus:ring-2 focus:ring-teal-400/30"
            />
          </label>
          <label className="block text-sm font-medium text-ink-800">
            {t.category}
            <select
              value={form.category}
              onChange={(e) => update('category', e.target.value)}
              className="mt-2 w-full rounded-xl border border-white/60 bg-white/70 px-4 py-3 text-ink-900 outline-none ring-1 ring-slate-200/80 focus:border-teal-300 focus:ring-2 focus:ring-teal-400/30"
            >
              <option value="General">General</option>
              <option value="OBC">OBC</option>
              <option value="SC">SC</option>
              <option value="ST">ST</option>
            </select>
          </label>
          <label className="block text-sm font-medium text-ink-800">
            {t.landOwnership}
            <select
              value={form.landOwnership}
              onChange={(e) => update('landOwnership', e.target.value)}
              className="mt-2 w-full rounded-xl border border-white/60 bg-white/70 px-4 py-3 text-ink-900 outline-none ring-1 ring-slate-200/80 focus:border-teal-300 focus:ring-2 focus:ring-teal-400/30"
            >
              <option value="Yes">{t.yes}</option>
              <option value="No">{t.no}</option>
            </select>
          </label>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="submit"
            className="rounded-2xl bg-gradient-to-r from-accent to-accent-deep px-8 py-3.5 font-semibold text-white shadow-lg shadow-teal-900/25 transition hover:brightness-110 active:scale-[0.98]"
          >
            {t.runCheck}
          </button>
          <button
            type="button"
            onClick={() => {
              setForm(initialForm)
              setStoredForm(null)
              setStoredUser(null)
            }}
            className="rounded-2xl border border-white/60 bg-white/50 px-6 py-3.5 font-medium text-ink-700 ring-1 ring-slate-200/80 hover:bg-white/80"
          >
            {t.reset}
          </button>
        </div>
      </form>

      <p className="mt-8 text-center text-xs text-ink-500">{t.disclaimer}</p>
    </div>
  )
}
