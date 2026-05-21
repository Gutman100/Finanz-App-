'use client'

import { useState, useEffect, useCallback } from 'react'

export interface PortfolioEntry {
  id: string
  symbol: string
  name: string
  quantity: number
  currentPrice: number | null
  change: number | null
  changePercent: string | null
  lastUpdated: string | null
  error: string | null
}

const STORAGE_KEY = 'financeflow_portfolio'

export function usePortfolio() {
  const [entries, setEntries] = useState<PortfolioEntry[]>([])
  const [hydrated, setHydrated] = useState(false)
  const [loadingSymbol, setLoadingSymbol] = useState<string | null>(null)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        setEntries(JSON.parse(stored))
      } catch {
        // ignore corrupt data
      }
    }
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
    }
  }, [entries, hydrated])

  const fetchPrice = useCallback(async (symbol: string): Promise<Partial<PortfolioEntry>> => {
    const res = await fetch(`/api/quote?symbol=${encodeURIComponent(symbol)}`)
    const data = await res.json()
    if (!res.ok) return { error: data.error ?? 'Fehler beim Abrufen' }
    return {
      currentPrice: data.price,
      change: data.change,
      changePercent: data.changePercent,
      lastUpdated: new Date().toISOString(),
      error: null,
    }
  }, [])

  const addEntry = useCallback(
    async (symbol: string, quantity: number) => {
      const upper = symbol.toUpperCase().trim()
      if (entries.some((e) => e.symbol === upper)) return

      const id = crypto.randomUUID()
      const stub: PortfolioEntry = {
        id,
        symbol: upper,
        name: upper,
        quantity,
        currentPrice: null,
        change: null,
        changePercent: null,
        lastUpdated: null,
        error: null,
      }
      setEntries((prev) => [...prev, stub])
      setLoadingSymbol(upper)

      const priceData = await fetchPrice(upper)
      setEntries((prev) =>
        prev.map((e) => (e.id === id ? { ...e, ...priceData } : e))
      )
      setLoadingSymbol(null)
    },
    [entries, fetchPrice]
  )

  const refreshPrices = useCallback(async () => {
    for (const entry of entries) {
      setLoadingSymbol(entry.symbol)
      const priceData = await fetchPrice(entry.symbol)
      setEntries((prev) =>
        prev.map((e) => (e.id === entry.id ? { ...e, ...priceData } : e))
      )
    }
    setLoadingSymbol(null)
  }, [entries, fetchPrice])

  const removeEntry = useCallback(
    (id: string) => setEntries((prev) => prev.filter((e) => e.id !== id)),
    []
  )

  const updateQuantity = useCallback((id: string, quantity: number) => {
    setEntries((prev) => prev.map((e) => (e.id === id ? { ...e, quantity } : e)))
  }, [])

  const totalValue = entries.reduce(
    (sum, e) => sum + (e.currentPrice ?? 0) * e.quantity,
    0
  )

  return {
    entries,
    totalValue,
    hydrated,
    loadingSymbol,
    addEntry,
    removeEntry,
    updateQuantity,
    refreshPrices,
  }
}
