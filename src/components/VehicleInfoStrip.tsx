import { Car } from 'lucide-react'
import type { VehicleInfo } from '../types/parts'

type VehicleInfoStripProps = {
  vin: string
  vehicleInfo?: VehicleInfo
  fallbackTitle?: string
}

function Pill({ children, className = '' }: { children: string; className?: string }) {
  return (
    <span
      className={`rounded-md px-2 py-px text-[10px] font-semibold ring-1 ${className}`}
    >
      {children}
    </span>
  )
}

export function VehicleInfoStrip({ vin, vehicleInfo, fallbackTitle }: VehicleInfoStripProps) {
  const title =
    vehicleInfo?.title?.trim() || fallbackTitle?.trim() || 'Araç kataloğu'

  const pills: { key: string; label: string; className: string }[] = []
  if (vehicleInfo?.region) {
    pills.push({
      key: 'region',
      label: vehicleInfo.region,
      className:
        'bg-mercen-accent-soft text-mercen-navy ring-mercen-border dark:bg-mercen-accent-soft dark:text-mercen-navy',
    })
  }
  if (vehicleInfo?.year) {
    pills.push({
      key: 'year',
      label: vehicleInfo.year,
      className: 'bg-mercen-muted text-mercen-ink ring-mercen-border',
    })
  }
  if (vehicleInfo?.modelCode) {
    pills.push({
      key: 'code',
      label: vehicleInfo.modelCode,
      className: 'font-mono tabular-nums bg-mercen-muted text-mercen-sub ring-mercen-border',
    })
  }

  return (
    <div className="glass-panel flex flex-wrap items-center gap-x-3 gap-y-2 border border-mercen-border bg-mercen-muted/60 px-4 py-1.5">
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-mercen-accent-soft text-mercen-accent">
          <Car className="h-4 w-4" />
        </span>
        <p className="truncate text-sm font-semibold text-mercen-ink">{title}</p>
      </div>
      <div className="flex flex-wrap items-center gap-1.5">
        {pills.map((p) => (
          <Pill key={p.key} className={p.className}>
            {p.label}
          </Pill>
        ))}
        <Pill className="font-mono tabular-nums tracking-wide bg-mercen-surface text-mercen-accent ring-mercen-border">
          {vin}
        </Pill>
      </div>
    </div>
  )
}