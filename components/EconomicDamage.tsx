'use client'

import { useState, useEffect } from 'react'
import { useLang } from '@/context/LanguageContext'
import { t } from '@/lib/translations'
import { SHUTDOWN_START, LOSS_PER_SECOND_USD, ECONOMIC_STATS } from '@/lib/data'

function calcDamage() {
  const secondsElapsed = (Date.now() - SHUTDOWN_START.getTime()) / 1000
  return Math.floor(secondsElapsed * LOSS_PER_SECOND_USD)
}

function formatUSD(n: number) {
  if (n >= 1_000_000_000) return `$${(n / 1_000_000_000).toFixed(2)}B`
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`
  return `$${n.toLocaleString()}`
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

  const perSecond = LOSS_PER_SECOND_USD.toFixed(2)

  return (
    <section className="px-6 pb-4">
      <div className="max-w-4xl mx-auto">
        <div className="card-danger rounded-lg p-6 sm:p-8">
          <div className="text-[#6b7280] text-xs tracking-widest uppercase mb-3 num">
            {tx.economicDamage}
          </div>

          <div className={`num font-bold text-[#f4a261] tabular-nums text-4xl sm:text-6xl mb-1 ${!mounted ? 'opacity-0' : ''}`}>
            {mounted ? formatUSD(damage) : '$0.00B'}
          </div>

          <div className="text-[#6b7280] text-xs mb-6">{tx.andCounting}</div>

          <div className="grid grid-cols-2 gap-4 border-t border-[#1f1f1f] pt-4">
            <div>
              <div className="text-[#6b7280] text-xs mb-1">{tx.lossPerSecond}</div>
              <div className="num text-[#f4a261] font-semibold">${perSecond}</div>
              <div className="text-[#6b7280] text-xs mt-0.5">{tx.basedOnEstimate}</div>
            </div>
            <div>
              <div className="text-[#6b7280] text-xs mb-1">{tx.totalDamage}</div>
              <div className="num text-[#f0f0f0] font-semibold">
                $2.5B+ <span className="text-[#6b7280] text-xs font-normal">({tx.estimate})</span>
              </div>
              <div className="text-[#6b7280] text-xs mt-0.5">Factnameh / Donya-e Eqtesad</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
