'use client'

import { useTransactions } from '@/hooks/useTransactions'
import { TransactionForm } from '@/components/dashboard/TransactionForm'
import { TransactionList } from '@/components/dashboard/TransactionList'
import { CashflowSummary } from '@/components/dashboard/CashflowSummary'

export function TransactionsClient() {
  const { transactions, totalIncome, totalExpenses, balance, hydrated, addTransaction, removeTransaction } =
    useTransactions()

  if (!hydrated) {
    return <div className="text-sm text-gray-400">Lade Daten…</div>
  }

  return (
    <div className="space-y-6">
      <CashflowSummary
        totalIncome={totalIncome}
        totalExpenses={totalExpenses}
        balance={balance}
      />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-1">
          <TransactionForm onAdd={addTransaction} />
        </div>
        <div className="lg:col-span-2">
          <TransactionList transactions={transactions} onRemove={removeTransaction} />
        </div>
      </div>
    </div>
  )
}
