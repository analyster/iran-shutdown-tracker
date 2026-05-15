'use client'

import { useLang } from '@/context/LanguageContext'
import { t } from '@/lib/translations'
import { ECONOMIC_STATS, INTERNET_ACCESS_STATS } from '@/lib/data'

interface StatCardProps {
  label: string
  value: string
  sub?: string
  color?: 'danger' | 'amber' | 'neutral'
}

function StatCard({ label, value, sub, color = 'neutral' }: StatCardProps) {
  const borderClass =
    color === 'danger' ? 'card-danger' : color === 'amber' ? 'card-amber' : 'card-neutral'

  return (
    <div className={`${borderClass} rounded-lg p-5`}>
      <div className="text-[#6b7280] text-xs tracking-wide mb-2">{label}</div>
      <div
        className={`num font-bold text-lg ${
          color === 'danger' ? 'text-[#e63946]' : color === 'amber' ? 'text-[#f4a261]' : 'text-[#f0f0f0]'
        }`}
      >
        {value}
      </div>
      {sub && <div className="text-[#6b7280] text-xs mt-1">{sub}</div>}
    </div>
  )
}

export default function StatsCards() {
  const { lang } = useLang()
  const tx = t[lang]

  return (
    <section className="px-6 py-4">
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <StatCard
            label={tx.businessesHalted}
            value={lang === 'fa' ? '~۱.۶ میلیون' : '~1.6 Million'}
            sub={tx.businessNote}
            color="danger"
          />
          <StatCard
            label={tx.onlineSalesDrop}
            value={lang === 'fa' ? '۸۰٪' : '80%'}
            sub="Wikipedia 2026"
            color="danger"
          />
          <StatCard
            label={tx.gdpImpact}
            value={lang === 'fa' ? '۰.۶۷٪ GDP' : '0.67% GDP'}
            sub={lang === 'fa' ? 'بر اساس GDP $371B' : 'Based on $371B GDP'}
            color="amber"
          />
          <StatCard
            label={tx.stockDrop}
            value={lang === 'fa' ? '۴۵۰,۰۰۰' : '450,000 pts'}
            sub={lang === 'fa' ? '۴ روز اول' : 'First 4 days'}
            color="amber"
          />
          <StatCard
            label={tx.affectedUsers}
            value={lang === 'fa' ? '۷۳ میلیون' : '73 Million'}
            sub="Factnameh"
            color="neutral"
          />
          <StatCard
            label={lang === 'fa' ? 'شاغلان در معرض خطر' : 'Workers at Risk'}
            value={lang === 'fa' ? '۳۰۰k–۵۰۰k' : '300k–500k'}
            sub="RFERL / Kolahi"
            color="neutral"
          />
        </div>
      </div>
    </section>
  )
}
