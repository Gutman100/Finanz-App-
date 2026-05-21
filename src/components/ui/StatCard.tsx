import type { LucideIcon } from 'lucide-react'

interface StatCardProps {
  title: string
  value: string
  icon: LucideIcon
  trend?: { value: string; positive: boolean }
}

export function StatCard({ title, value, icon: Icon, trend }: StatCardProps) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-slate-700">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm text-gray-500 dark:text-slate-400">{title}</span>
        <div className="p-2 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg">
          <Icon size={18} className="text-emerald-600" />
        </div>
      </div>
      <p className="text-2xl font-bold text-gray-900 dark:text-slate-100">{value}</p>
      {trend && (
        <p className={`text-xs mt-1 ${trend.positive ? 'text-emerald-600' : 'text-red-500'}`}>
          {trend.positive ? '▲' : '▼'} {trend.value}
        </p>
      )}
    </div>
  )
}
