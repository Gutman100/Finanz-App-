import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest) {
  const symbol = req.nextUrl.searchParams.get('symbol')
  if (!symbol) {
    return NextResponse.json({ error: 'Symbol fehlt' }, { status: 400 })
  }

  const apiKey = process.env.ALPHA_VANTAGE_API_KEY
  if (!apiKey || apiKey === 'DEIN_KEY_HIER') {
    return NextResponse.json({ error: 'API-Key nicht konfiguriert' }, { status: 500 })
  }

  const url = `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${encodeURIComponent(symbol)}&apikey=${apiKey}`

  try {
    const res = await fetch(url, { next: { revalidate: 300 } }) // 5-min cache
    if (!res.ok) throw new Error(`Alpha Vantage HTTP ${res.status}`)

    const data = await res.json()
    const quote = data['Global Quote']

    if (!quote || !quote['05. price']) {
      return NextResponse.json({ error: `Kein Kurs für ${symbol} gefunden` }, { status: 404 })
    }

    return NextResponse.json({
      symbol: quote['01. symbol'],
      price: parseFloat(quote['05. price']),
      change: parseFloat(quote['09. change']),
      changePercent: quote['10. change percent'],
    })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unbekannter Fehler'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
