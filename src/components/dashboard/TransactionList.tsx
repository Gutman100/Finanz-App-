'use client'

import { Trash2, ArrowDownLeft, ArrowUpRight } from 'lucide-react'
import type { Transaction } from '@/lib/types'
import { formatCurrency, formatDate } from '@/lib/utils/formatters'

interface Props {
  transactions: Transaction[]
  onRemove: (id: string) => void
}

export function TransactionList({ transactions, onRemove }: Props) {
  if (transactions.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center text-gray-400 text-sm">
        Noch keine Transaktionen. Füge deine erste Transaktion hinzu.
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100">
        <h3 className="font-semibold text-gray-800">Letzte Transaktionen</h3>
      </div>
      <ul className="divide-y divide-gray-50">
        {transactions.map((t) => (
          <li key={t.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50 group">
            <div
              className={`p-2 rounded-full flex-shrink-0 ${
                t.type === 'income' ? 'bg-emerald-50' : 'bg-red-50'
              }`}
            >
              {t.type === 'income' ? (
                <ArrowDownLeft size={16} className="text-emerald-600" />
              ) : (
                <ArrowUpRight size={16} className="text-red-500" />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-800 truncate">
                {t.description || t.category}
              </p>
              <p className="text-xs text-gray-400">
                {t.category} · {formatDate(t.date)}
              </p>
            </div>

            <span
              className={`text-sm font-semibold flex-shrink-0 ${
                t.type === 'income' ? 'text-emerald-600' : 'text-red-500'
              }`}
            >
              {t.type === 'income' ? '+' : '-'}
              {formatCurrency(t.amount)}
            </span>

            <button
              onClick={() => onRemove(t.id)}
              className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-300 hover:text-red-400 ml-1"
              aria-label="Löschen"
            >
              <Trash2 size={15} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
