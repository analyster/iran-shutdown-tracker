'use client'

import { useLang } from '@/context/LanguageContext'
import { t } from '@/lib/translations'

interface AccessItem {
  icon: string
  title: string
  price: string
  detail: string
  note?: string
  noOfficialData?: boolean
}

export default function VpnStats() {
  const { lang } = useLang()
  const tx = t[lang]

  const items: AccessItem[] = [
    {
      icon: '📡',
      title: tx.internetProTitle,
      price: tx.internetProPrice,
      detail: tx.internetProDetail,
      note: tx.internetProExtra,
    },
    {
      icon: '📱',
      title: tx.whiteSIMTitle,
      price: tx.whiteSIMPrice,
      detail: tx.whiteSIMDetail,
      noOfficialData: true,
    },
    {
      icon: '🔒',
      title: tx.vpnTitle,
      price: tx.vpnPrice,
      detail: tx.vpnTotalCost,
      note: tx.vpnNote,
      noOfficialData: true,
    },
  ]

  return (
    <section className="px-6 py-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-[#6b7280] text-xs tracking-widest uppercase num mb-4">
          {tx.internetAccessTitle}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {items.map((item) => (
            <div key={item.title} className="card-neutral rounded-lg p-5 flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <span className="text-lg">{item.icon}</span>
                <span className="text-[#f0f0f0] text-xs font-semibold">{item.title}</span>
              </div>

              <div className="num text-[#f4a261] font-bold text-base">{item.price}</div>
              <div className="text-[#6b7280] text-xs">{item.detail}</div>

              {item.note && (
                <div className="text-[#6b7280] text-xs border-t border-[#1f1f1f] pt-2 mt-1">
                  {item.note}
                </div>
              )}

              {item.noOfficialData && (
                <div className="flex items-center gap-1.5 mt-auto">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6b7280]" />
                  <span className="text-[#6b7280] text-xs">{tx.noOfficialData}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
