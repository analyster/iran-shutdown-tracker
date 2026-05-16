import { Redis } from '@upstash/redis'
import { XMLParser } from 'fast-xml-parser'

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
})

const RSS_FEEDS = [
  { url: 'https://www.rferl.org/api/zqyjjmefyp/iran/news.rss', name: 'RFERL' },
  { url: 'https://iranwire.com/en/feed/', name: 'IranWire' },
  { url: 'https://factnameh.substack.com/feed', name: 'Factnameh' },
]

const KEYWORDS = [
  'internet', 'shutdown', 'blackout', 'connectivity', 'offline',
  'economic', 'gdp', 'jobs', 'unemployment', 'damage', 'billion',
  'hours', 'اینترنت', 'قطعی', 'خسارت', 'بیکاری', 'ساعت',
]

interface RSSItem {
  title: string
  link: string
  description: string
  pubDate: string
  source: string
}

async function fetchRSS(url: string, sourceName: string): Promise<RSSItem[]> {
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; IranShutdownTracker/1.0)' },
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) return []

    const xml = await res.text()
    const parser = new XMLParser({ ignoreAttributes: false })
    const parsed = parser.parse(xml)
    const items = parsed?.rss?.channel?.item || parsed?.feed?.entry || []
    const arr = Array.isArray(items) ? items : [items]

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return arr.slice(0, 20).map((item: any) => ({
      title: item.title?.['#text'] || item.title || '',
      link: item.link?.['@_href'] || item.link || '',
      description: item.description || item.summary?.['#text'] || item.summary || '',
      pubDate: item.pubDate || item.published || item.updated || '',
      source: sourceName,
    }))
  } catch {
    return []
  }
}

async function filterWithGroq(items: RSSItem[]): Promise<RSSItem[]> {
  const relevant: RSSItem[] = []

  for (const item of items) {
    try {
      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'llama-3.1-8b-instant',
          max_tokens: 5,
          messages: [{
            role: 'user',
            content: `Does this news item contain specific statistics, numbers, or official statements about Iran internet shutdown, economic damage, or job losses? Answer only YES or NO.\n\nTitle: ${item.title}\nSummary: ${item.description?.slice(0, 200)}`,
          }],
        }),
      })
      const data = await res.json()
      const answer = data?.choices?.[0]?.message?.content?.trim().toUpperCase()
      if (answer?.startsWith('YES')) relevant.push(item)
    } catch {
      // fallback به keyword filter
      const text = (item.title + ' ' + item.description).toLowerCase()
      if (KEYWORDS.some(kw => text.includes(kw))) relevant.push(item)
    }
  }

  return relevant
}

export async function GET() {
  try {
    const cached = await redis.get('news-feed')
    if (cached) {
      return Response.json(JSON.parse(cached as string))
    }

    const allItems = (
      await Promise.all(RSS_FEEDS.map(f => fetchRSS(f.url, f.name)))
    ).flat()

    const keywordFiltered = allItems.filter(item => {
      const text = (item.title + ' ' + item.description).toLowerCase()
      return KEYWORDS.some(kw => text.includes(kw))
    })

    const finalItems = await filterWithGroq(keywordFiltered)

    finalItems.sort((a, b) =>
      new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime()
    )

    const result = {
      items: finalItems.slice(0, 8),
      lastUpdated: new Date().toISOString(),
    }

    await redis.set('news-feed', JSON.stringify(result), { ex: 21600 })

    return Response.json(result)
  } catch (err) {
    return Response.json({ error: String(err), items: [] }, { status: 500 })
  }
}
