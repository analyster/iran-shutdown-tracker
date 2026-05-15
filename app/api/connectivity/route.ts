export async function GET() {
  const until = Math.floor(Date.now() / 1000)
  const from = until - 86400 * 30

  try {
    const res = await fetch(
      `https://api.ioda.inetintel.cc.gatech.edu/v2/signals/raw` +
      `?entityType=country&entityCode=IR&datasource=ping-slash24` +
      `&from=${from}&until=${until}`,
      { next: { revalidate: 3600 } }
    )

    if (!res.ok) throw new Error(`IODA ${res.status}`)
    const data = await res.json()
    return Response.json(data)
  } catch (err) {
    console.warn('IODA unavailable:', err)
    return Response.json({ error: 'IODA unavailable' }, { status: 503 })
  }
}
