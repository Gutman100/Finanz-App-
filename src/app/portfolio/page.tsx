import { PortfolioClient } from './PortfolioClient'

export default function PortfolioPage() {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Aktien-Portfolio</h2>
        <p className="text-sm text-gray-500 mt-1">Kurse via Alpha Vantage · Preise in USD</p>
      </div>
      <PortfolioClient />
    </div>
  )
}
