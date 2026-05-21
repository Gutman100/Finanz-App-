import { TrendingUp, TrendingDown, Wallet } from 'lucide-react'
import { formatCurrency } from '@/lib/utils/formatters'

interface Props {
  totalIncome: number
  totalExpenses: number
  balance: number
}

export function CashflowSummary({ totalIncome, totalExpenses, balance }: Props) {
  const cards = [
    {
      label: 'Gesamteinnahmen',
      value: totalIncome,
      icon: TrendingUp,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
      prefix: '+',
    },
    {
      label: 'Gesamtausgaben',
      value: totalExpenses,
      icon: TrendingDown,
      color: 'text-red-500',
      bg: 'bg-red-50',
      prefix: '-',
    },
    {
      label: 'Kontostand',
      value: balance,
      icon: Wallet,
      color: balance >= 0 ? 'text-emerald-600' : 'text-red-500',
      bg: balance >= 0 ? 'bg-emerald-50' : 'bg-red-50',
      prefix: '',
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {cards.map(({ label, value, icon: Icon, color, bg, prefix }) => (
        <div key={label} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">{label}</span>
            <div className={`p-2 rounded-lg ${bg}`}>
              <Icon size={16} className={color} />
            </div>
          </div>
          <p className={`text-2xl font-bold ${color}`}>
            {prefix}{formatCurrency(Math.abs(value))}
          </p>
        </div>
      ))}
    </div>
  )
}
