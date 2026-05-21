'use client'

import { useState } from 'react'
import { PlusCircle, Trash2, RefreshCw, TrendingUp, TrendingDown, Loader2 } from 'lucide-react'
import { usePortfolio } from '@/hooks/usePortfolio'
import { formatCurrency } from '@/lib/utils/formatters'

export function PortfolioClient() {
  const { entries, totalValue, hydrated, loadingSymbol, addEntry, removeEntry, updateQuantity, refreshPrices } =
    usePortfolio()

  const [symbol, setSymbol] = useState('')
  const [quantity, setQuantity] = useState('')
  const [adding, setAdding] = useState(false)

  if (!hydrated) return <div className="text-sm text-gray-400">Lade Portfolio…</div>

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault()
    const qty = parseFloat(quantity)
    if (!symbol.trim() || isNaN(qty) || qty <= 0) return
    setAdding(true)
    await addEntry(symbol, qty)
    setSymbol('')
    setQuantity('')
    setAdding(false)
  }

  const totalGain = entries.reduce(
    (sum, e) => sum + (e.change ?? 0) * e.quantity,
    0
  )

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">Portfolio-Gesamtwert</p>
          <p className="text-3xl font-bold text-gray-900">{formatCurrency(totalValue, 'USD')}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">Tagesveränderung</p>
          <p className={`text-3xl font-bold ${totalGain >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
            {totalGain >= 0 ? '+' : ''}{formatCurrency(totalGain, 'USD')}
          </p>
        </div>
      </div>

      {/* Add form */}
      <form
        onSubmit={handleAdd}
        className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 flex flex-wrap gap-3 items-end"
      >
        <div className="flex-1 min-w-36">
          <label className="block text-xs font-medium text-gray-500 mb-1">Ticker-Symbol</label>
          <input
            type="text"
            value={symbol}
            onChange={(e) => setSymbol(e.target.value.toUpperCase())}
            placeholder="z. B. AAPL"
            required
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm uppercase focus:outline-none focus:ring-2 focus:ring-emerald-400"
          />
        </div>
        <div className="flex-1 min-w-28">
          <label className="block text-xs font-medium text-gray-500 mb-1">Anzahl Aktien</label>
          <input
            type="number"
            min="0.0001"
            step="any"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="z. B. 10"
            required
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
          />
        </div>
        <button
          type="submit"
          disabled={adding}
          className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-60 text-white font-medium px-4 py-2 rounded-lg transition-colors text-sm"
        >
          {adding ? <Loader2 size={15} className="animate-spin" /> : <PlusCircle size={15} />}
          Hinzufügen
        </button>
        <button
          type="button"
          onClick={refreshPrices}
          disabled={!!loadingSymbol || entries.length === 0}
          className="flex items-center gap-2 border border-gray-200 hover:bg-gray-50 disabled:opacity-50 text-gray-600 font-medium px-4 py-2 rounded-lg transition-colors text-sm"
        >
          <RefreshCw size={15} className={loadingSymbol ? 'animate-spin' : ''} />
          Kurse aktualisieren
        </button>
      </form>

      {/* Table */}
      {entries.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-10 text-center text-gray-400 text-sm">
          Noch keine Aktien im Portfolio. Füge dein erstes Ticker-Symbol hinzu.
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-left">
                <th className="px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">Symbol</th>
                <th className="px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide text-right">Anzahl</th>
                <th className="px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide text-right">Aktueller Kurs</th>
                <th className="px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide text-right">Tagesänderung</th>
                <th className="px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide text-right">Positionswert</th>
                <th className="px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide w-10"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {entries.map((entry) => {
                const positionValue = (entry.currentPrice ?? 0) * entry.quantity
                const positionGain = (entry.change ?? 0) * entry.quantity
                const isLoading = loadingSymbol === entry.symbol

                return (
                  <tr key={entry.id} className="hover:bg-gray-50 group">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-gray-900">{entry.symbol}</span>
                        {isLoading && <Loader2 size={13} className="animate-spin text-gray-400" />}
                      </div>
                      {entry.error && (
                        <span className="text-xs text-red-400">{entry.error}</span>
                      )}
                      {entry.lastUpdated && !entry.error && (
                        <span className="text-xs text-gray-400">
                          {new Date(entry.lastUpdated).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      )}
                    </td>

                    <td className="px-5 py-4 text-right">
                      <input
                        type="number"
                        min="0.0001"
                        step="any"
                        value={entry.quantity}
                        onChange={(e) => updateQuantity(entry.id, parseFloat(e.target.value) || 0)}
                        className="w-20 border border-transparent rounded px-1 py-0.5 text-right text-sm focus:border-gray-200 focus:outline-none"
                      />
                    </td>

                    <td className="px-5 py-4 text-right font-medium text-gray-800">
                      {entry.currentPrice !== null
                        ? formatCurrency(entry.currentPrice, 'USD')
                        : <span className="text-gray-300">–</span>}
                    </td>

                    <td className="px-5 py-4 text-right">
                      {entry.change !== null ? (
                        <div className={`flex items-center justify-end gap-1 ${entry.change >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                          {entry.change >= 0
                            ? <TrendingUp size={14} />
                            : <TrendingDown size={14} />}
                          <span>{entry.changePercent}</span>
                        </div>
                      ) : (
                        <span className="text-gray-300">–</span>
                      )}
                    </td>

                    <td className="px-5 py-4 text-right">
                      <div className="font-semibold text-gray-900">
                        {entry.currentPrice !== null
                          ? formatCurrency(positionValue, 'USD')
                          : <span className="text-gray-300">–</span>}
                      </div>
                      {entry.change !== null && (
                        <div className={`text-xs ${positionGain >= 0 ? 'text-emerald-500' : 'text-red-400'}`}>
                          {positionGain >= 0 ? '+' : ''}{formatCurrency(positionGain, 'USD')} heute
                        </div>
                      )}
                    </td>

                    <td className="px-5 py-4 text-right">
                      <button
                        onClick={() => removeEntry(entry.id)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-300 hover:text-red-400"
                        aria-label="Entfernen"
                      >
                        <Trash2 size={15} />
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-gray-100 bg-gray-50">
                <td colSpan={4} className="px-5 py-3.5 text-sm font-semibold text-gray-600">Gesamt</td>
                <td className="px-5 py-3.5 text-right font-bold text-gray-900">
                  {formatCurrency(totalValue, 'USD')}
                </td>
                <td />
              </tr>
            </tfoot>
          </table>
        </div>
      )}
    </div>
  )
}
