import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { siteArabic } from '../data/siteArabic'
import { siteEnglish } from '../data/siteEnglish'

export type Language = 'ar' | 'en'
type SiteCopy = typeof siteArabic
type LanguageContextValue = { language: Language; setLanguage: (language: Language) => void; copy: SiteCopy }
const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => document.documentElement.lang === 'en' ? 'en' : 'ar')
  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next)
    try { window.localStorage.setItem('everest-language', next) } catch { /* The document setting remains available for this session. */ }
    try { document.cookie = `everest-language=${next}; path=/; max-age=31536000; samesite=lax` } catch { /* Storage may be unavailable in private browsing. */ }
  }, [])
  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
  }, [language])
  const value = useMemo(() => ({ language, setLanguage, copy: language === 'ar' ? siteArabic : siteEnglish }), [language, setLanguage])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const value = useContext(LanguageContext)
  if (!value) throw new Error('useLanguage must be used within LanguageProvider')
  return value
}
