# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # start dev server at http://localhost:3000
npm run build    # production build
npm run lint     # ESLint check
```

No test suite is configured yet.

## Architecture

**FinanceFlow** is a personal finance and portfolio tracking app built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, and Recharts.

### Data persistence
There is **no database**. All state lives in `localStorage` via two custom hooks:
- `src/hooks/useTransactions.ts` — manages income/expense transactions (`financeflow_transactions` key)
- `src/hooks/usePortfolio.ts` — manages stock portfolio entries (`financeflow_portfolio` key)

Both hooks hydrate from `localStorage` on mount and sync back on every state change. They guard against SSR hydration mismatches with a `hydrated` flag.

### Stock price fetching
Live quotes come from Alpha Vantage via `src/app/api/quote/route.ts` (`GET /api/quote?symbol=AAPL`). The API key is read from `ALPHA_VANTAGE_API_KEY` in `.env.local`. Responses are cached for 5 minutes via Next.js `revalidate`. `usePortfolio` calls this route client-side on `addEntry` and `refreshPrices`.

### Page/component pattern
Each route follows a server/client split:
- `src/app/<route>/page.tsx` — thin server component (heading + metadata only)
- `src/app/<route>/<Route>Client.tsx` — client component with actual logic and hooks

Pages: `/` (dashboard), `/transactions`, `/portfolio`.

### Shared types
`src/lib/types/index.ts` defines `Transaction`, `Asset`, `Portfolio`, `Budget`, and the German-language category constants (`INCOME_CATEGORIES`, `EXPENSE_CATEGORIES`).

### Key dependencies
- `next@16.2.6` with React 19 — **breaking changes** vs. older Next.js; read `node_modules/next/dist/docs/` before touching routing or data-fetching APIs
- `recharts@^3` for charts
- `lucide-react@^1` for icons
- Tailwind CSS v4 (PostCSS plugin via `@tailwindcss/postcss`)
