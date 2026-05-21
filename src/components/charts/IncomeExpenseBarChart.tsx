'use client'

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from 'recharts'
import type { Transaction } from '@/lib/types'

const MONTH_NAMES = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez']

interface Props {
  transactions: Transaction[]
}

export function IncomeExpenseBarChart({ transactions }: Props) {
  // Group by year-month
  const byMonth: Record<string, { income: number; expenses: number }> = {}

  for (const t of transactions) {
    const d = new Date(t.date)
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
    if (!byMonth[key]) byMonth[key] = { income: 0, expenses: 0 }
    if (t.type === 'income') byMonth[key].income += t.amount
    else byMonth[key].expenses += t.amount
  }

  const data = Object.entries(byMonth)
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-6) // last 6 months
    .map(([key, val]) => {
      const [, month] = key.split('-')
      return {
        name: MONTH_NAMES[parseInt(month) - 1],
        Einnahmen: parseFloat(val.income.toFixed(2)),
        Ausgaben: parseFloat(val.expenses.toFixed(2)),
      }
    })

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-sm text-gray-400 dark:text-slate-500">
        Noch keine Transaktionen vorhanden
      </div>
    )
  }

  const fmt = (v: number) =>
    new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(v)

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} barCategoryGap="30%" barGap={4}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis
          dataKey="name"
          tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tickFormatter={(v) => `€${v >= 1000 ? (v / 1000).toFixed(0) + 'k' : v}`}
          tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
          axisLine={false}
          tickLine={false}
          width={48}
        />
        <Tooltip
          formatter={(v) => fmt(Number(v))}
          contentStyle={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: '8px',
            color: 'var(--text-primary)',
            fontSize: '13px',
          }}
        />
        <Legend
          iconType="circle"
          iconSize={8}
          formatter={(value) => (
            <span style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>{value}</span>
          )}
        />
        <Bar dataKey="Einnahmen" fill="#10b981" radius={[4, 4, 0, 0]} />
        <Bar dataKey="Ausgaben" fill="#ef4444" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
