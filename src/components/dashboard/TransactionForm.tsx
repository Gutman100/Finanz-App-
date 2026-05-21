'use client'

import { useState } from 'react'
import { PlusCircle } from 'lucide-react'
import type { Transaction } from '@/lib/types'
import { INCOME_CATEGORIES, EXPENSE_CATEGORIES } from '@/lib/types'

type FormData = Omit<Transaction, 'id'>

const today = new Date().toISOString().split('T')[0]

const emptyForm: FormData = {
  type: 'expense',
  amount: 0,
  category: EXPENSE_CATEGORIES[0],
  description: '',
  date: today,
}

interface Props {
  onAdd: (t: Omit<Transaction, 'id'>) => void
}

export function TransactionForm({ onAdd }: Props) {
  const [form, setForm] = useState<FormData>(emptyForm)

  const categories = form.type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES

  function handleTypeChange(type: 'income' | 'expense') {
    const defaultCat = type === 'income' ? INCOME_CATEGORIES[0] : EXPENSE_CATEGORIES[0]
    setForm((f) => ({ ...f, type, category: defaultCat }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.amount || form.amount <= 0) return
    onAdd(form)
    setForm({ ...emptyForm, type: form.type })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-4"
    >
      <h3 className="font-semibold text-gray-800">Neue Transaktion</h3>

      {/* Typ */}
      <div className="flex rounded-lg overflow-hidden border border-gray-200">
        {(['expense', 'income'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => handleTypeChange(t)}
            className={`flex-1 py-2 text-sm font-medium transition-colors ${
              form.type === t
                ? t === 'income'
                  ? 'bg-emerald-500 text-white'
                  : 'bg-red-500 text-white'
                : 'text-gray-500 hover:bg-gray-50'
            }`}
          >
            {t === 'income' ? 'Einnahme' : 'Ausgabe'}
          </button>
        ))}
      </div>

      {/* Betrag */}
      <div>
        <label className="block text-xs font-medium text-gray-500 mb-1">Betrag (€)</label>
        <input
          type="number"
          min="0.01"
          step="0.01"
          required
          value={form.amount || ''}
          onChange={(e) => setForm((f) => ({ ...f, amount: parseFloat(e.target.value) || 0 }))}
          placeholder="0,00"
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
        />
      </div>

      {/* Kategorie */}
      <div>
        <label className="block text-xs font-medium text-gray-500 mb-1">Kategorie</label>
        <select
          value={form.category}
          onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Beschreibung */}
      <div>
        <label className="block text-xs font-medium text-gray-500 mb-1">Beschreibung</label>
        <input
          type="text"
          value={form.description}
          onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
          placeholder="z. B. Netflix, Lidl, Gehalt April…"
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
        />
      </div>

      {/* Datum */}
      <div>
        <label className="block text-xs font-medium text-gray-500 mb-1">Datum</label>
        <input
          type="date"
          required
          value={form.date}
          onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
        />
      </div>

      <button
        type="submit"
        className="w-full flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-2.5 rounded-lg transition-colors"
      >
        <PlusCircle size={16} />
        Hinzufügen
      </button>
    </form>
  )
}
