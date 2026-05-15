'use client'

import { useLang } from '@/context/LanguageContext'
import { t } from '@/lib/translations'
import { SOURCES } from '@/lib/data'

export default function Sources() {
  const { lang } = useLang()
  const tx = t[lang]

  return (
    <footer className="px-6 py-10 border-t border-[#2e2e2e] mt-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-[#888] text-xs tracking-wide mb-4">{tx.sourcesTitle}</div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-8">
          {SOURCES.map((src) => (
            <div
              key={src.en}
              className="p-3 rounded-lg border border-[#2e2e2e] bg-[#1a1a1a]"
            >
              <div className="text-[#c0c0c0] text-xs font-semibold mb-0.5">
                {lang === 'fa' ? src.name : src.en}
              </div>
              <div className="text-[#555] text-xs">
                {lang === 'fa' ? src.topic.fa : src.topic.en}
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <div className="border border-[#2e2e2e] rounded-lg p-4 bg-[#141414] mb-4">
          <p className="text-[#555] text-xs leading-relaxed">{tx.disclaimer}</p>
        </div>

        <div className="text-[#333] text-xs text-center num">{tx.lastUpdated}</div>
      </div>
    </footer>
  )
}
