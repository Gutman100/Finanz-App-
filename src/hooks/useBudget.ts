'use client'

import { useState, useEffect } from 'react'

export interface BudgetEntry {
  id: string
  category: string
  limit: number
}

const STORAGE_KEY = 'financeflow_budgets'

export function useBudget() {
  const [budgets, setBudgets] = useState<BudgetEntry[]>([])
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        setBudgets(JSON.parse(stored))
      } catch {
        // ignore corrupt data
      }
    }
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(budgets))
    }
  }, [budgets, hydrated])

  const addBudget = (category: string, limit: number) => {
    if (budgets.some((b) => b.category === category)) return
    setBudgets((prev) => [...prev, { id: crypto.randomUUID(), category, limit }])
  }

  const removeBudget = (id: string) =>
    setBudgets((prev) => prev.filter((b) => b.id !== id))

  const updateLimit = (id: string, limit: number) =>
    setBudgets((prev) => prev.map((b) => (b.id === id ? { ...b, limit } : b)))

  return { budgets, hydrated, addBudget, removeBudget, updateLimit }
}
