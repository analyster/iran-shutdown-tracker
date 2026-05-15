'use client'

import { useState, useEffect } from 'react'
import { useLang } from '@/context/LanguageContext'
import { t } from '@/lib/translations'
import { SHUTDOWN_START } from '@/lib/data'

interface TimeElapsed {
  days: number
  hours: number
  minutes: number
  seconds: number
  totalHours: number
}

function getElapsed(): TimeElapsed {
  const diff = Date.now() - SHUTDOWN_START.getTime()
  const totalSeconds = Math.floor(diff / 1000)
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  const totalHours = Math.floor(totalSeconds / 3600)
  return { days, hours, minutes, seconds, totalHours }
}

function pad(n: number) {
  return String(n).padStart(2, '0')
}

export default function LiveCounter() {
  const { lang } = useLang()
  const tx = t[lang]
  const [elapsed, setElapsed] = useState<TimeElapsed>(getElapsed())
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const id = setInterval(() => setElapsed(getElapsed()), 1000)
    return () => clearInterval(id)
  }, [])

  const units = [
    { label: tx.days, value: elapsed.days, big: true },
    { label: tx.hours, value: elapsed.hours, big: false },
    { label: tx.minutes, value: elapsed.minutes, big: false },
    { label: tx.seconds, value: elapsed.seconds, big: false },
  ]

  return (
    <section className="py-12 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Section label */}
        <div className="flex items-center gap-2 mb-2">
          <span className="live-dot" />
          <span className="num text-xs tracking-widest uppercase text-[#e63946] font-semibold">
            {tx.live}
          </span>
        </div>

        <h2 className="text-[#6b7280] text-sm mb-8">
          {tx.currentShutdown} — {tx.shutdownSince}
        </h2>

        {/* Main counter */}
        <div className="grid grid-cols-4 gap-3 sm:gap-6">
          {units.map(({ label, value, big }) => (
            <div key={label} className="card-danger rounded-lg p-4 sm:p-6 text-center">
              <div
                className={`num font-bold text-[#e63946] live-glow tabular-nums ${
                  big ? 'text-5xl sm:text-7xl' : 'text-3xl sm:text-5xl'
                } ${!mounted ? 'opacity-0' : 'opacity-100 transition-opacity'}`}
              >
                {big ? elapsed.days : pad(value)}
              </div>
              <div className="text-[#6b7280] text-xs mt-2 tracking-wide">{label}</div>
            </div>
          ))}
        </div>

        {/* Total hours */}
        {mounted && (
          <p className="mt-4 text-center text-[#6b7280] text-xs num">
            = {elapsed.totalHours.toLocaleString()} {tx.hours}
          </p>
        )}
      </div>
    </section>
  )
}
