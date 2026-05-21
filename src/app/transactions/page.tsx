import { TransactionsClient } from './TransactionsClient'

export default function TransactionsPage() {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Cashflow</h2>
        <p className="text-sm text-gray-500 mt-1">Einnahmen und Ausgaben verwalten</p>
      </div>
      <TransactionsClient />
    </div>
  )
}
