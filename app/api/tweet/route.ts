import crypto from 'crypto'

function oauthSign(
  method: string,
  url: string,
  consumerKey: string,
  consumerSecret: string,
  token: string,
  tokenSecret: string,
): string {
  const nonce = crypto.randomBytes(16).toString('hex')
  const timestamp = Math.floor(Date.now() / 1000).toString()

  const oauthParams: Record<string, string> = {
    oauth_consumer_key: consumerKey,
    oauth_nonce: nonce,
    oauth_signature_method: 'HMAC-SHA1',
    oauth_timestamp: timestamp,
    oauth_token: token,
    oauth_version: '1.0',
  }

  const paramString = Object.keys(oauthParams)
    .sort()
    .map(k => `${encodeURIComponent(k)}=${encodeURIComponent(oauthParams[k])}`)
    .join('&')

  const baseString = [
    method.toUpperCase(),
    encodeURIComponent(url),
    encodeURIComponent(paramString),
  ].join('&')

  const signingKey = `${encodeURIComponent(consumerSecret)}&${encodeURIComponent(tokenSecret)}`
  const signature = crypto.createHmac('sha1', signingKey).update(baseString).digest('base64')

  oauthParams['oauth_signature'] = signature

  return (
    'OAuth ' +
    Object.keys(oauthParams)
      .sort()
      .map(k => `${encodeURIComponent(k)}="${encodeURIComponent(oauthParams[k])}"`)
      .join(', ')
  )
}

function buildTweetText(): string {
  const start = new Date('2026-02-28T00:00:00Z')
  const now = new Date()
  const diffMs = now.getTime() - start.getTime()
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24))
  const totalHours = Math.floor(diffMs / (1000 * 60 * 60))

  const januaryDamage = 480 * 1_500_000
  const currentDamage = totalHours * 1_500_000
  const totalDamageB = ((januaryDamage + currentDamage) / 1_000_000_000).toFixed(1)

  return `🔴 روز ${days}ام قطعی اینترنت ایران
⏱ ${totalHours.toLocaleString()} ساعت بدون اینترنت
💸 خسارت تجمعی: ~$${totalDamageB}B

Day ${days} of Iran's internet blackout
${totalHours.toLocaleString()} hours offline
~$${totalDamageB}B estimated economic damage

iran-shutdown-tracker.vercel.app
#IranInternetShutdown #Iran`
}

// GET برای Vercel Cron — POST برای تریگر دستی
async function sendTweet() {
  const tweetText = buildTweetText()
  const apiUrl = 'https://api.twitter.com/2/tweets'

  const authHeader = oauthSign(
    'POST',
    apiUrl,
    process.env.TWITTER_API_KEY!,
    process.env.TWITTER_API_SECRET!,
    process.env.TWITTER_ACCESS_TOKEN!,
    process.env.TWITTER_ACCESS_TOKEN_SECRET!,
  )

  const res = await fetch(apiUrl, {
    method: 'POST',
    headers: {
      Authorization: authHeader,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text: tweetText }),
  })

  const data = await res.json()
  if (!res.ok) return Response.json({ ok: false, error: data }, { status: res.status })
  return Response.json({ ok: true, tweet: data })
}

export async function GET() {
  return sendTweet()
}

export async function POST() {
  return sendTweet()
}
