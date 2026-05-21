import { BudgetClient } from './BudgetClient'

export default function BudgetPage() {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Budget</h2>
        <p className="text-sm text-gray-500 dark:text-slate-400 mt-1">
          Monatliche Ausgabenlimits verwalten
        </p>
      </div>
      <BudgetClient />
    </div>
  )
}
