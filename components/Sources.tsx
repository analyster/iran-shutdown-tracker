'use client'

import { useLang } from '@/context/LanguageContext'
import { t } from '@/lib/translations'
import { SOURCES } from '@/lib/data'

export default function Sources() {
  const { lang } = useLang()
  const tx = t[lang]

  return (
    <footer className="px-6 py-10 border-t border-[#1f1f1f] mt-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-[#6b7280] text-xs tracking-widest uppercase num mb-5">
          {tx.sourcesTitle}
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-8">
          {SOURCES.map((src) => (
            <a
              key={src.name}
              href={src.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2 p-3 rounded border border-[#1f1f1f] hover:border-[#333] hover:bg-[#111] transition-colors group"
            >
              <div>
                <div className="text-[#f0f0f0] text-xs font-semibold group-hover:text-[#f4a261] transition-colors num">
                  {src.name}
                </div>
                <div className="text-[#6b7280] text-xs mt-0.5">
                  {lang === 'fa' ? src.topic.fa : src.topic.en}
                </div>
              </div>
              <span className="text-[#333] group-hover:text-[#6b7280] ms-auto text-xs transition-colors">↗</span>
            </a>
          ))}
        </div>

        {/* Disclaimer */}
        <div className="border border-[#1f1f1f] rounded-lg p-4 bg-[#0d0d0d] mb-4">
          <p className="text-[#6b7280] text-xs leading-relaxed">{tx.disclaimer}</p>
        </div>

        <div className="text-[#333] text-xs text-center num">
          {tx.lastUpdated}
        </div>
      </div>
    </footer>
  )
}
