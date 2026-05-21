import { DashboardClient } from './DashboardClient'

export default function DashboardPage() {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Übersicht</h2>
        <p className="text-sm text-gray-500 dark:text-slate-400 mt-1">Dein persönliches Finanzdashboard</p>
      </div>
      <DashboardClient />
    </div>
  )
}
