'use client'

import { useState } from 'react'
import { PiggyBank, Trash2, AlertTriangle, CheckCircle } from 'lucide-react'
import { useBudget } from '@/hooks/useBudget'
import { useTransactions } from '@/hooks/useTransactions'
import { EXPENSE_CATEGORIES } from '@/lib/types'
import { formatCurrency } from '@/lib/utils/formatters'

function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-white dark:bg-slate-800 rounded-2xl border border-gray-100 dark:border-slate-700 shadow-sm ${className}`}>
      {children}
    </div>
  )
}

function ProgressBar({ percent }: { percent: number }) {
  const clamped = Math.min(percent, 100)
  const color =
    percent >= 100
      ? 'bg-red-500'
      : percent >= 75
      ? 'bg-amber-400'
      : 'bg-emerald-500'

  return (
    <div className="w-full h-2.5 bg-gray-100 dark:bg-slate-700 rounded-full overflow-hidden">
      <div
        className={`h-full rounded-full transition-all duration-500 ${color}`}
        style={{ width: `${clamped}%` }}
      />
    </div>
  )
}

export function BudgetClient() {
  const { budgets, hydrated: budgetHydrated, addBudget, removeBudget, updateLimit } = useBudget()
  const { transactions, hydrated: txHydrated } = useTransactions()

  const [selectedCategory, setSelectedCategory] = useState('')
  const [limitInput, setLimitInput] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editValue, setEditValue] = useState('')

  const hydrated = budgetHydrated && txHydrated

  // Current month spending per category
  const now = new Date()
  const currentMonth = now.getMonth()
  const currentYear = now.getFullYear()

  const spentByCategory: Record<string, number> = {}
  transactions.forEach((t) => {
    if (t.type !== 'expense') return
    const d = new Date(t.date)
    if (d.getMonth() !== currentMonth || d.getFullYear() !== currentYear) return
    spentByCategory[t.category] = (spentByCategory[t.category] ?? 0) + t.amount
  })

  const usedCategories = new Set(budgets.map((b) => b.category))
  const availableCategories = EXPENSE_CATEGORIES.filter((c) => !usedCategories.has(c))

  const totalLimit = budgets.reduce((s, b) => s + b.limit, 0)
  const totalSpent = budgets.reduce((s, b) => s + (spentByCategory[b.category] ?? 0), 0)
  const totalRemaining = totalLimit - totalSpent

  function handleAdd(e: React.FormEvent) {
    e.preventDefault()
    const limit = parseFloat(limitInput)
    if (!selectedCategory || isNaN(limit) || limit <= 0) return
    addBudget(selectedCategory, limit)
    setSelectedCategory('')
    setLimitInput('')
  }

  function startEdit(id: string, current: number) {
    setEditingId(id)
    setEditValue(String(current))
  }

  function commitEdit(id: string) {
    const val = parseFloat(editValue)
    if (!isNaN(val) && val > 0) updateLimit(id, val)
    setEditingId(null)
  }

  if (!hydrated) {
    return <div className="text-sm text-gray-400">Lade Daten…</div>
  }

  const monthLabel = now.toLocaleDateString('de-DE', { month: 'long', year: 'numeric' })

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Summary tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Gesamt-Budget', value: formatCurrency(totalLimit), color: 'text-gray-900 dark:text-slate-100' },
          { label: 'Ausgegeben', value: formatCurrency(totalSpent), color: 'text-red-500' },
          {
            label: 'Verbleibend',
            value: formatCurrency(totalRemaining),
            color: totalRemaining >= 0 ? 'text-emerald-500' : 'text-red-500',
          },
        ].map(({ label, value, color }) => (
          <Card key={label} className="p-5">
            <p className="text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wide">
              {label}
            </p>
            <p className={`text-2xl font-bold mt-1 ${color}`}>{value}</p>
            <p className="text-xs text-gray-400 dark:text-slate-500 mt-0.5">{monthLabel}</p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Add budget form */}
        <Card className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <PiggyBank size={16} className="text-emerald-500" />
            <h3 className="font-semibold text-gray-800 dark:text-slate-200 text-sm">
              Budget hinzufügen
            </h3>
          </div>

          {availableCategories.length === 0 ? (
            <p className="text-sm text-gray-400 dark:text-slate-500">
              Alle Kategorien haben bereits ein Budget.
            </p>
          ) : (
            <form onSubmit={handleAdd} className="space-y-3">
              <div>
                <label className="block text-xs text-gray-500 dark:text-slate-400 mb-1">
                  Kategorie
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  required
                  className="w-full rounded-lg border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-slate-100 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
                >
                  <option value="">Bitte wählen…</option>
                  {availableCategories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs text-gray-500 dark:text-slate-400 mb-1">
                  Monatliches Limit (€)
                </label>
                <input
                  type="number"
                  min="1"
                  step="0.01"
                  value={limitInput}
                  onChange={(e) => setLimitInput(e.target.value)}
                  placeholder="z.B. 300"
                  required
                  className="w-full rounded-lg border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-slate-100 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg py-2 text-sm font-medium transition-colors"
              >
                Hinzufügen
              </button>
            </form>
          )}
        </Card>

        {/* Budget cards */}
        <div className="lg:col-span-2 space-y-3">
          {budgets.length === 0 && (
            <Card className="p-8 text-center">
              <p className="text-gray-400 dark:text-slate-500 text-sm">
                Noch keine Budgets definiert. Füge links eine Kategorie hinzu.
              </p>
            </Card>
          )}

          {budgets.map((b) => {
            const spent = spentByCategory[b.category] ?? 0
            const percent = b.limit > 0 ? (spent / b.limit) * 100 : 0
            const remaining = b.limit - spent
            const isOver = spent > b.limit

            return (
              <Card key={b.id} className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {isOver ? (
                      <AlertTriangle size={15} className="text-red-500 shrink-0" />
                    ) : (
                      <CheckCircle size={15} className="text-emerald-500 shrink-0" />
                    )}
                    <span className="font-medium text-gray-800 dark:text-slate-200 text-sm">
                      {b.category}
                    </span>
                    {isOver && (
                      <span className="text-xs bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 px-2 py-0.5 rounded-full">
                        Überzogen
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {editingId === b.id ? (
                      <div className="flex items-center gap-1">
                        <input
                          type="number"
                          min="1"
                          step="0.01"
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          onBlur={() => commitEdit(b.id)}
                          onKeyDown={(e) => e.key === 'Enter' && commitEdit(b.id)}
                          autoFocus
                          className="w-24 rounded border border-gray-300 dark:border-slate-500 bg-white dark:bg-slate-700 text-gray-900 dark:text-slate-100 px-2 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-400"
                        />
                        <span className="text-xs text-gray-400">€</span>
                      </div>
                    ) : (
                      <button
                        onClick={() => startEdit(b.id, b.limit)}
                        className="text-xs text-gray-400 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors"
                        title="Limit bearbeiten"
                      >
                        Limit: {formatCurrency(b.limit)}
                      </button>
                    )}
                    <button
                      onClick={() => removeBudget(b.id)}
                      className="p-1 text-gray-300 hover:text-red-500 dark:text-slate-600 dark:hover:text-red-400 transition-colors"
                      title="Budget entfernen"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                <ProgressBar percent={percent} />

                <div className="flex justify-between mt-2 text-xs text-gray-500 dark:text-slate-400">
                  <span>
                    Ausgegeben:{' '}
                    <span className={isOver ? 'text-red-500 font-medium' : 'font-medium text-gray-700 dark:text-slate-300'}>
                      {formatCurrency(spent)}
                    </span>
                  </span>
                  <span>
                    {isOver ? 'Überzogen um ' : 'Noch '}
                    <span className={isOver ? 'text-red-500 font-medium' : 'text-emerald-600 dark:text-emerald-400 font-medium'}>
                      {formatCurrency(Math.abs(remaining))}
                    </span>
                  </span>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
