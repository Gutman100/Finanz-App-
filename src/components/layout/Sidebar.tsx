'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, TrendingUp, ArrowLeftRight, PiggyBank, Settings } from 'lucide-react'
import { ThemeToggle } from './ThemeToggle'

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/portfolio', label: 'Portfolio', icon: TrendingUp },
  { href: '/transactions', label: 'Cashflow', icon: ArrowLeftRight },
  { href: '/budget', label: 'Budget', icon: PiggyBank },
  { href: '/settings', label: 'Einstellungen', icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 min-h-screen bg-gray-900 dark:bg-slate-950 text-white flex flex-col border-r border-gray-800 dark:border-slate-800">
      <div className="p-6 border-b border-gray-800 dark:border-slate-800">
        <h1 className="text-xl font-bold text-emerald-400">FinanceFlow</h1>
        <p className="text-xs text-gray-500 mt-1">Persönlicher Finanz-Tracker</p>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
              pathname === href
                ? 'bg-emerald-600 text-white'
                : 'text-gray-400 hover:bg-gray-800 dark:hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Icon size={18} />
            {label}
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-800 dark:border-slate-800 flex items-center justify-between">
        <span className="text-xs text-gray-500">v1.0</span>
        <ThemeToggle />
      </div>
    </aside>
  )
}
