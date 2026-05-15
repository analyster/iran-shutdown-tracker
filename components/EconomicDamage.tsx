'use client'

import { useState, useEffect } from 'react'
import { useLang } from '@/context/LanguageContext'
import { t } from '@/lib/translations'
import { SHUTDOWN_START, LOSS_PER_SECOND_USD, JANUARY_SHUTDOWN_HOURS, LOSS_PER_HOUR_USD, ECONOMIC_STATS } from '@/lib/data'

// ژانویه هم در محاسبه لحاظ می‌شه
const JANUARY_BASE_USD = JANUARY_SHUTDOWN_HOURS * LOSS_PER_HOUR_USD

function calcDamage(): number {
  const secondsElapsed = (Date.now() - SHUTDOWN_START.getTime()) / 1000
  return JANUARY_BASE_USD + secondsElapsed * LOSS_PER_SECOND_USD
}

function calcGdpPercent(damage: number): string {
  return ((damage / ECONOMIC_STATS.gdpIran2026_USD) * 100).toFixed(2)
}

function formatUSD(n: number): string {
  if (n >= 1_000_000_000) return `$${(n / 1_000_000_000).toFixed(3)}B`
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`
  return `$${Math.floor(n).toLocaleString()}`
}

export default function EconomicDamage() {
  const { lang } = useLang()
  const tx = t[lang]
  const [damage, setDamage] = useState(calcDamage())
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const id = setInterval(() => setDamage(calcDamage()), 1000)
    return () => clearInterval(id)
  }, [])

  const gdpPct = calcGdpPercent(damage)

  return (
    <section className="px-6 pb-4">
      <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-3">

        {/* Damage card */}
        <div className="bg-[#1a1a1a] border border-[#2e2e2e] rounded-xl p-6">
          <div className="text-[#888] text-xs tracking-wide mb-3">{tx.damageTitle}</div>
          <div
            className="num font-bold text-[#ffb347] tabular-nums text-4xl mb-1"
            suppressHydrationWarning
            dir="ltr"
          >
            {mounted ? formatUSD(damage) : '…'}
          </div>
          <div className="text-[#888] text-xs mb-4">{tx.andCounting}</div>
          <div className="border-t border-[#2e2e2e] pt-3">
            <div className="text-[#555] text-xs leading-relaxed">{tx.damageNote}</div>
            <div className="text-[#555] text-xs mt-1">{tx.damageSub}</div>
          </div>
        </div>

        {/* GDP card */}
        <div className="bg-[#1a1a1a] border border-[#2e2e2e] rounded-xl p-6">
          <div className="text-[#888] text-xs tracking-wide mb-3">{tx.gdpTitle}</div>
          <div
            className="num font-bold text-[#ffb347] tabular-nums text-4xl mb-1"
            suppressHydrationWarning
            dir="ltr"
          >
            {mounted ? `${gdpPct}%` : '…'}
          </div>
          <div className="text-[#888] text-xs mb-4">{tx.gdpSub}</div>
          <div className="border-t border-[#2e2e2e] pt-3">
            <div className="text-[#555] text-xs">{tx.gdpBase}</div>
          </div>
        </div>

      </div>
    </section>
  )
}
