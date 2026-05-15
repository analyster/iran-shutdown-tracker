'use client'

import { useState, useEffect } from 'react'
import { useLang } from '@/context/LanguageContext'
import { t } from '@/lib/translations'
import { SHUTDOWN_START } from '@/lib/data'

interface Elapsed {
  days: number
  hours: number
  minutes: number
  seconds: number
  totalHours: number
}

function getElapsed(): Elapsed {
  const diff = Date.now() - SHUTDOWN_START.getTime()
  const s = Math.floor(diff / 1000)
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
    totalHours: Math.floor(s / 3600),
  }
}

function pad(n: number) {
  return String(n).padStart(2, '0')
}

export default function LiveCounter() {
  const { lang } = useLang()
  const tx = t[lang]
  const [elapsed, setElapsed] = useState<Elapsed>(getElapsed())
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const id = setInterval(() => setElapsed(getElapsed()), 1000)
    return () => clearInterval(id)
  }, [])

  const units = [
    { label: tx.days, value: elapsed.days, raw: elapsed.days },
    { label: tx.hours, value: elapsed.hours, raw: pad(elapsed.hours) },
    { label: tx.minutes, value: elapsed.minutes, raw: pad(elapsed.minutes) },
    { label: tx.seconds, value: elapsed.seconds, raw: pad(elapsed.seconds) },
  ]

  return (
    <section className="pt-12 pb-8 px-6 text-center">
      <div className="max-w-3xl mx-auto">
        {/* Title */}
        <div className="mb-1">
          <span className="inline-flex items-center gap-2 text-[#888] text-xs tracking-widest uppercase num mb-3">
            <span className="live-dot" />
            {tx.live}
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#f5f5f5] mb-1">
          {tx.headerTitle}
        </h1>
        <p className="text-[#888] text-sm mb-10">{tx.headerSub}</p>

        {/* Counter — همیشه LTR: روز ← ساعت ← دقیقه ← ثانیه */}
        <div
          className="counter flex flex-row gap-4 sm:gap-8 justify-center"
          dir="ltr"
        >
          {units.map(({ label, raw }) => (
            <div key={label} className="counter-unit flex flex-col items-center">
              <span
                className="counter-digit text-5xl sm:text-7xl"
                dir="ltr"
                suppressHydrationWarning
              >
                {mounted ? raw : '—'}
              </span>
              <span className="text-[#888] text-xs sm:text-sm mt-2">{label}</span>
            </div>
          ))}
        </div>

        {mounted && (
          <p className="mt-6 text-[#555] text-xs num" dir="ltr">
            = {elapsed.totalHours.toLocaleString()} hours total
          </p>
        )}
      </div>
    </section>
  )
}
