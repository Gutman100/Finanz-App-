'use client'

import dynamic from 'next/dynamic'
import { Wallet, TrendingUp, TrendingDown, BarChart3, PieChart } from 'lucide-react'
import { useTransactions } from '@/hooks/useTransactions'
import { usePortfolio } from '@/hooks/usePortfolio'
import { formatCurrency } from '@/lib/utils/formatters'

// Load charts client-side only (recharts uses browser APIs)
const ExpensePieChart = dynamic(
  () => import('@/components/charts/ExpensePieChart').then((m) => m.ExpensePieChart),
  { ssr: false, loading: () => <div className="h-64 animate-pulse bg-gray-100 dark:bg-slate-700 rounded-xl" /> }
)
const IncomeExpenseBarChart = dynamic(
  () => import('@/components/charts/IncomeExpenseBarChart').then((m) => m.IncomeExpenseBarChart),
  { ssr: false, loading: () => <div className="h-64 animate-pulse bg-gray-100 dark:bg-slate-700 rounded-xl" /> }
)

function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-white dark:bg-slate-800 rounded-2xl border border-gray-100 dark:border-slate-700 shadow-sm ${className}`}>
      {children}
    </div>
  )
}

function StatTile({
  label, value, sub, icon: Icon, positive,
}: {
  label: string
  value: string
  sub?: string
  icon: React.ElementType
  positive?: boolean
}) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wide">{label}</p>
          <p className={`text-2xl font-bold mt-1 ${positive === false ? 'text-red-500' : positive === true ? 'text-emerald-500' : 'text-gray-900 dark:text-slate-100'}`}>
            {value}
          </p>
          {sub && <p className="text-xs text-gray-400 dark:text-slate-500 mt-0.5">{sub}</p>}
        </div>
        <div className="p-2.5 bg-emerald-50 dark:bg-emerald-900/30 rounded-xl">
          <Icon size={20} className="text-emerald-500" />
        </div>
      </div>
    </Card>
  )
}

export function DashboardClient() {
  const { totalIncome, totalExpenses, balance, transactions, hydrated: txHydrated } = useTransactions()
  const { totalValue, hydrated: pfHydrated } = usePortfolio()

  const hydrated = txHydrated && pfHydrated
  const netWorth = balance + totalValue

  if (!hydrated) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-32 bg-gray-100 dark:bg-slate-700 rounded-2xl" />
        <div className="grid grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => <div key={i} className="h-24 bg-gray-100 dark:bg-slate-700 rounded-2xl" />)}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-6xl">
      {/* Net Worth Hero */}
      <Card className="p-8">
        <p className="text-sm font-medium text-gray-500 dark:text-slate-400 uppercase tracking-widest mb-2">
          Net Worth
        </p>
        <div className="flex items-end gap-4 flex-wrap">
          <span className={`text-5xl font-extrabold ${netWorth >= 0 ? 'text-gray-900 dark:text-slate-100' : 'text-red-500'}`}>
            {formatCurrency(netWorth, 'EUR')}
          </span>
          <span className={`text-sm font-medium pb-1.5 ${netWorth >= 0 ? 'text-emerald-500' : 'text-red-400'}`}>
            {netWorth >= 0 ? '▲' : '▼'} Gesamtvermögen
          </span>
        </div>
        <div className="flex gap-6 mt-5 text-sm text-gray-400 dark:text-slate-500">
          <span>Kontostand <strong className="text-gray-700 dark:text-slate-300">{formatCurrency(balance)}</strong></span>
          <span>Portfolio <strong className="text-gray-700 dark:text-slate-300">{formatCurrency(totalValue, 'USD')}</strong></span>
        </div>
      </Card>

      {/* KPI tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatTile label="Gesamteinnahmen" value={formatCurrency(totalIncome)} icon={TrendingUp} positive={true} />
        <StatTile label="Gesamtausgaben" value={formatCurrency(totalExpenses)} icon={TrendingDown} positive={false} />
        <StatTile
          label="Portfolio-Wert"
          value={formatCurrency(totalValue, 'USD')}
          sub="Aktienkurse in USD"
          icon={Wallet}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-5">
            <PieChart size={16} className="text-emerald-500" />
            <h3 className="font-semibold text-gray-800 dark:text-slate-200 text-sm">Ausgaben nach Kategorie</h3>
          </div>
          <ExpensePieChart transactions={transactions} />
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-2 mb-5">
            <BarChart3 size={16} className="text-emerald-500" />
            <h3 className="font-semibold text-gray-800 dark:text-slate-200 text-sm">Einnahmen vs. Ausgaben</h3>
          </div>
          <IncomeExpenseBarChart transactions={transactions} />
        </Card>
      </div>
    </div>
  )
}
