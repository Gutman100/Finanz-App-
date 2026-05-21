'use client'

import { useState, useEffect } from 'react'
import type { Transaction } from '@/lib/types'

const STORAGE_KEY = 'financeflow_transactions'

export function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        setTransactions(JSON.parse(stored))
      } catch {
        // ignore corrupt data
      }
    }
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions))
    }
  }, [transactions, hydrated])

  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0)

  const totalExpenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)

  const balance = totalIncome - totalExpenses

  const addTransaction = (t: Omit<Transaction, 'id'>) =>
    setTransactions((prev) => [{ ...t, id: crypto.randomUUID() }, ...prev])

  const removeTransaction = (id: string) =>
    setTransactions((prev) => prev.filter((t) => t.id !== id))

  return {
    transactions,
    totalIncome,
    totalExpenses,
    balance,
    hydrated,
    addTransaction,
    removeTransaction,
  }
}
