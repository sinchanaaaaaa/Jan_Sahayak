import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { STRINGS } from '../i18n/strings'
import { getStoredLang, setStoredLang } from '../utils/storage'

const LanguageContext = createContext(null)

const HTML_LANG = { en: 'en', hi: 'hi', kn: 'kn', te: 'te' }

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => getStoredLang() ?? 'en')

  const setLang = (next) => {
    setLangState(next)
    setStoredLang(next)
  }

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang] ?? 'en'
  }, [lang])

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t: STRINGS[lang] || STRINGS.en,
    }),
    [lang]
  )
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
