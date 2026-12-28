import type { StockStatus } from '../types/parts'

const styles: Record<StockStatus, { light: string; dark: string; label: string }> = {
  in_stock: {
    label: 'Stokta',
    light: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
    dark: 'bg-emerald-900/40 text-emerald-300 ring-emerald-700',
  },
  out_of_stock: {
    label: 'Yok',
    light: 'bg-red-50 text-red-700 ring-red-200',
    dark: 'bg-red-900/40 text-red-300 ring-red-700',
  },
  supplier: {
    label: 'Tedarikçi',
    light: 'bg-sky-50 text-sky-900 ring-sky-200',
    dark: 'bg-sky-900/40 text-sky-200 ring-sky-700',
  },
  in_transit: {
    label: 'Yolda',
    light: 'bg-amber-50 text-amber-900 ring-amber-200',
    dark: 'bg-amber-900/40 text-amber-200 ring-amber-700',
  },
}

type StatusBadgeProps = {
  status: StockStatus
  theme: 'light' | 'dark'
  children?: string
}

export function StatusBadge({ status, theme, children }: StatusBadgeProps) {
  const cfg = styles[status]
  const palette = theme === 'dark' ? cfg.dark : cfg.light
  return (
    <span
      className={`inline-flex items-center rounded-md px-2 py-px text-[10px] font-semibold ring-1 ${palette}`}
    >
      {children ?? cfg.label}
    </span>
  )
}