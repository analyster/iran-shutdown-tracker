'use client'

import { useLang } from '@/context/LanguageContext'
import { t } from '@/lib/translations'

export default function Header() {
  const { lang, setLang } = useLang()
  const tx = t[lang]

  return (
    <header className="border-b border-[#2e2e2e] py-4 px-6 flex items-center justify-between sticky top-0 z-50 bg-[#0f0f0f]/95 backdrop-blur-sm">
      <div className="flex items-center gap-3">
        <span className="live-dot" />
        <span className="text-[#888] text-xs tracking-widest uppercase num">
          {lang === 'fa' ? 'ردیاب قطعی اینترنت' : 'Blackout Tracker'}
        </span>
      </div>

      <button
        onClick={() => setLang(lang === 'fa' ? 'en' : 'fa')}
        className="num text-xs px-3 py-1.5 border border-[#2e2e2e] rounded text-[#888] hover:text-[#f5f5f5] hover:border-[#444] transition-colors"
      >
        {lang === 'fa' ? 'English' : 'فارسی'}
      </button>
    </header>
  )
}
