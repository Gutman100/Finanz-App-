export interface Transaction {
  id: string
  date: string
  description: string
  amount: number
  category: string
  type: 'income' | 'expense'
}

export interface Asset {
  id: string
  symbol: string
  name: string
  quantity: number
  purchasePrice: number
  currentPrice: number
}

export interface Portfolio {
  assets: Asset[]
  totalValue: number
  totalGain: number
  totalGainPercent: number
}

export interface Budget {
  id: string
  category: string
  limit: number
  spent: number
}

export const INCOME_CATEGORIES = [
  'Gehalt',
  'Freelance',
  'Investitionen',
  'Mieteinnahmen',
  'Sonstiges',
] as const

export const EXPENSE_CATEGORIES = [
  'Miete',
  'Essen & Trinken',
  'Supermarkt',
  'Transport',
  'Subscriptions',
  'Versicherung',
  'Gesundheit',
  'Freizeit',
  'Kleidung',
  'Bildung',
  'Sonstiges',
] as const
