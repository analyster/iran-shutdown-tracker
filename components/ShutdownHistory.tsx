'use client'

import { useState, useEffect } from 'react'
import { useLang } from '@/context/LanguageContext'
import { t } from '@/lib/translations'
import { SHUTDOWN_HISTORY, SHUTDOWN_START } from '@/lib/data'

function getOngoingHours() {
  return Math.floor((Date.now() - SHUTDOWN_START.getTime()) / (1000 * 60 * 60))
}

export default function ShutdownHistory() {
  const { lang } = useLang()
  const tx = t[lang]
  const [ongoingHours, setOngoingHours] = useState(getOngoingHours())

  useEffect(() => {
    const id = setInterval(() => setOngoingHours(getOngoingHours()), 60_000)
    return () => clearInterval(id)
  }, [])

  // محاسبه ساعات واقعی برای هر رویداد
  const events = SHUTDOWN_HISTORY.map((e) => ({
    ...e,
    resolvedHours: e.ongoing ? ongoingHours : (e.hours ?? 0),
  }))

  // max برای نسبت bar ها
  const maxHours = Math.max(...events.map((e) => e.resolvedHours))

  return (
    <section className="px-6 py-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-[#1a1a1a] border border-[#2e2e2e] rounded-xl p-6">
          <div className="text-[#888] text-xs tracking-wide mb-6">{tx.historyTitle}</div>

          <div className="space-y-5">
            {events.map((event, i) => {
              const widthPct = Math.max(2, (event.resolvedHours / maxHours) * 100)
              const isOngoing = !!event.ongoing
              const barColor = isOngoing ? '#ff4545' : i === 0 ? '#444' : '#666'

              return (
                <div key={i}>
                  {/* Label row */}
                  <div className="flex items-baseline justify-between mb-2 gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      {isOngoing && <span className="live-dot shrink-0" />}
                      <span className="text-[#c0c0c0] text-xs truncate">
                        {lang === 'fa' ? event.label.fa : event.label.en}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className="num font-bold text-sm"
                        style={{ color: isOngoing ? '#ff4545' : '#c0c0c0' }}
                        dir="ltr"
                      >
                        {event.resolvedHours.toLocaleString()}
                      </span>
                      <span className="text-[#555] text-xs">{tx.historyHours}</span>
                      {isOngoing && (
                        <span className="text-[#ff4545] text-xs">{tx.ongoingLabel}</span>
                      )}
                    </div>
                  </div>

                  {/* Bar */}
                  <div className="h-2 bg-[#222] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-1000"
                      style={{ width: `${widthPct}%`, background: barColor }}
                    />
                  </div>

                  {/* Source */}
                  <div className="flex justify-between mt-1">
                    <span className="num text-[#444] text-xs">
                      {lang === 'fa' ? event.yearFa : event.yearEn}
                    </span>
                    <span className="text-[#444] text-xs">{event.source}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
