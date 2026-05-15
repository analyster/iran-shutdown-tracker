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

  const total2026 = 480 + ongoingHours

  return (
    <section className="px-6 py-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-[#6b7280] text-xs tracking-widest uppercase num mb-4">
          {tx.historyTitle}
        </h2>

        <div className="card-neutral rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#1f1f1f]">
                {[tx.year, tx.event, tx.duration, tx.coverage, tx.source].map((h) => (
                  <th key={h} className="text-[#6b7280] text-xs font-normal py-3 px-4 text-start">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SHUTDOWN_HISTORY.map((year) =>
                year.events.map((event, idx) => {
                  const hours = event.ongoing ? ongoingHours : event.hours
                  const isOngoing = !!event.ongoing

                  return (
                    <tr
                      key={`${year.yearFa}-${idx}`}
                      className={`border-b border-[#1f1f1f] last:border-0 ${
                        isOngoing ? 'bg-[rgba(230,57,70,0.04)]' : 'hover:bg-[#161616]'
                      } transition-colors`}
                    >
                      <td className="py-3 px-4">
                        <div className="num text-[#f0f0f0] font-semibold">
                          {lang === 'fa' ? year.yearFa : year.yearEn}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="text-[#f0f0f0] text-xs">
                          {lang === 'fa' ? event.name.fa : event.name.en}
                        </div>
                        {isOngoing && (
                          <div className="flex items-center gap-1.5 mt-1">
                            <span className="live-dot scale-75" />
                            <span className="text-[#e63946] text-xs num">{tx.ongoing}</span>
                          </div>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        <div className={`num font-bold ${isOngoing ? 'text-[#e63946]' : 'text-[#f0f0f0]'}`}>
                          {hours != null ? (
                            <>
                              {hours.toLocaleString()}
                              <span className="text-[#6b7280] text-xs font-normal ms-1">{tx.hours}</span>
                            </>
                          ) : '—'}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`num text-xs font-semibold ${
                          event.coverage >= 97 ? 'text-[#e63946]' : 'text-[#f4a261]'
                        }`}>
                          {event.coverage}%
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-[#6b7280] text-xs">{event.source}</span>
                      </td>
                    </tr>
                  )
                })
              )}

              {/* Total row */}
              <tr className="border-t-2 border-[#1f1f1f] bg-[#0d0d0d]">
                <td className="py-3 px-4" colSpan={2}>
                  <span className="text-[#6b7280] text-xs">
                    {tx.totalYear} 1405 / 2026
                  </span>
                </td>
                <td className="py-3 px-4" colSpan={3}>
                  <span className="num text-[#e63946] font-bold">
                    {total2026.toLocaleString()}+
                  </span>
                  <span className="text-[#6b7280] text-xs ms-1">{tx.hours}</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
