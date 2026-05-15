'use client'

import { useLang } from '@/context/LanguageContext'
import { t } from '@/lib/translations'

export default function Header() {
  const { lang, setLang, dir } = useLang()
  const tx = t[lang]

  return (
    <header className="border-b border-[#1f1f1f] py-4 px-6 flex items-center justify-between sticky top-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-sm">
      <div className={`flex items-center gap-3 ${dir === 'rtl' ? 'flex-row-reverse' : ''}`}>
        <span className="live-dot" />
        <h1 className="text-sm font-semibold tracking-widest uppercase text-[#f0f0f0] num">
          {lang === 'en' ? 'Iran Internet Blackout Tracker' : 'ردیاب قطعی اینترنت ایران'}
        </h1>
      </div>

      <button
        onClick={() => setLang(lang === 'fa' ? 'en' : 'fa')}
        className="num text-xs px-3 py-1.5 border border-[#1f1f1f] rounded text-[#6b7280] hover:text-[#f0f0f0] hover:border-[#333] transition-colors"
      >
        {lang === 'fa' ? 'English' : 'فارسی'}
      </button>
    </header>
  )
}
