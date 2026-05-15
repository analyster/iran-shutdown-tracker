'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import { Lang } from '@/lib/translations'

interface LanguageContextType {
  lang: Lang
  setLang: (lang: Lang) => void
  dir: 'rtl' | 'ltr'
}

const LanguageContext = createContext<LanguageContextType>({
  lang: 'fa',
  setLang: () => {},
  dir: 'rtl',
})

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('fa')

  const setLang = (newLang: Lang) => {
    setLangState(newLang)
    document.documentElement.lang = newLang
    document.documentElement.dir = newLang === 'fa' ? 'rtl' : 'ltr'
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, dir: lang === 'fa' ? 'rtl' : 'ltr' }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLang() {
  return useContext(LanguageContext)
}
