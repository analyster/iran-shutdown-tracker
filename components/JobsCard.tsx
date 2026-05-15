'use client'

import { useLang } from '@/context/LanguageContext'
import { t } from '@/lib/translations'

interface DataRow {
  value: string
  label: string
  source: string
  highlight?: boolean
}

export default function JobsCard() {
  const { lang } = useLang()
  const tx = t[lang]

  const rows: DataRow[] = [
    {
      value: lang === 'fa' ? '+۱ میلیون' : '+1 Million',
      label: tx.jobsDirect,
      source: tx.jobsDirectSource,
      highlight: true,
    },
    {
      value: lang === 'fa' ? '+۲ میلیون' : '+2 Million',
      label: tx.jobsTotal,
      source: tx.jobsTotalSource,
    },
    {
      value: lang === 'fa' ? '۱۴۷٬۰۰۰' : '147,000',
      label: tx.jobsClaims,
      source: tx.jobsClaimsSub,
    },
    {
      value: lang === 'fa' ? '۳۱۸٬۰۰۰' : '318,000',
      label: tx.jobsResume,
      source: tx.jobsResumeSub,
    },
  ]

  return (
    <section className="px-6 py-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-[#1a1a1a] border border-[#2e2e2e] rounded-xl p-6">
          <div className="text-[#888] text-xs tracking-wide mb-1">{tx.jobsTitle}</div>
          <div className="text-[#5ba3ff] text-xs mb-5">{tx.jobsWorkforce}</div>

          <div className="space-y-4">
            {rows.map((row, i) => (
              <div
                key={i}
                className={`flex items-start gap-4 pb-4 ${
                  i < rows.length - 1 ? 'border-b border-[#2e2e2e]' : ''
                }`}
              >
                <div
                  className={`num font-bold tabular-nums text-2xl shrink-0 w-28 text-start ${
                    row.highlight ? 'text-[#5ba3ff]' : 'text-[#c0c0c0]'
                  }`}
                  dir="ltr"
                >
                  {row.value}
                </div>
                <div className="flex flex-col gap-0.5">
                  <div className={`text-sm ${row.highlight ? 'text-[#f5f5f5] font-semibold' : 'text-[#c0c0c0]'}`}>
                    {row.label}
                  </div>
                  <div className="text-[#555] text-xs">{row.source}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
