'use client'

import { useEffect, useState } from 'react'
import { useLang } from '@/context/LanguageContext'

interface NewsItem {
  title: string
  link: string
  description: string
  pubDate: string
  source: string
}

export default function NewsFeed() {
  const { lang } = useLang()
  const [items, setItems] = useState<NewsItem[]>([])
  const [loading, setLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState('')

  useEffect(() => {
    fetch('/api/news')
      .then(r => r.json())
      .then(data => {
        setItems(data.items || [])
        setLastUpdated(data.lastUpdated || '')
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const title = lang === 'fa' ? 'آخرین اخبار آماری' : 'Latest Statistical News'
  const subtitle =
    lang === 'fa'
      ? 'اخبار فیلترشده از NetBlocks، IranWire، RFERL و Factnameh'
      : 'Filtered news from NetBlocks, IranWire, RFERL & Factnameh'
  const loadingText = lang === 'fa' ? 'در حال بارگذاری اخبار...' : 'Loading news...'
  const updatedLabel = lang === 'fa' ? 'آخرین به‌روزرسانی:' : 'Last updated:'

  if (loading) {
    return (
      <section className="px-6 py-4">
        <div className="max-w-3xl mx-auto bg-[#1a1a1a] border border-[#2e2e2e] rounded-xl p-6">
          <p className="text-[#555] text-sm text-center animate-pulse">{loadingText}</p>
        </div>
      </section>
    )
  }

  if (!items.length) return null

  return (
    <section className="px-6 py-4">
      <div className="max-w-3xl mx-auto bg-[#1a1a1a] border border-[#2e2e2e] rounded-xl p-6">
        <div className="mb-5">
          <div className="text-[#888] text-xs tracking-wide mb-1">{title}</div>
          <div className="text-[#555] text-xs">{subtitle}</div>
        </div>

        <ul className="space-y-4">
          {items.map((item, i) => (
            <li
              key={i}
              className={`pb-4 ${i < items.length - 1 ? 'border-b border-[#2e2e2e]' : ''}`}
            >
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#c0c0c0] hover:text-[#5ba3ff] text-sm leading-relaxed block mb-1.5 transition-colors"
                dir="auto"
              >
                {item.title}
              </a>
              <div className="flex items-center gap-3">
                <span className="text-[#ffb347] text-xs font-semibold">{item.source}</span>
                {item.pubDate && (
                  <span className="text-[#555] text-xs num" dir="ltr">
                    {new Date(item.pubDate).toLocaleDateString(
                      lang === 'fa' ? 'fa-IR' : 'en-US',
                      { year: 'numeric', month: 'short', day: 'numeric' }
                    )}
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>

        {lastUpdated && (
          <p className="text-[#444] text-xs text-center mt-4 num" dir="ltr">
            {updatedLabel}{' '}
            {new Date(lastUpdated).toLocaleString(lang === 'fa' ? 'fa-IR' : 'en-US')}
          </p>
        )}
      </div>
    </section>
  )
}
