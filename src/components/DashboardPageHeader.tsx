import { Clock, Loader2, Search } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { PartDisplayLang } from '../hooks/usePartLanguage'
import type { RecentVinEntry } from '../utils/recentVins'
import { MercenLogo } from './MercenLogo'

type DashboardPageHeaderProps = {
  vin: string
  onVinChange: (value: string) => void
  onSearch: () => void
  onSearchVin: (vin: string) => void
  recentVins: RecentVinEntry[]
  searching: boolean
  connectStatus: 'connected' | 'offline'
  extensionReady: boolean
  partLang: PartDisplayLang
  onPartLangChange: (lang: PartDisplayLang) => void
}

export function DashboardPageHeader({
  vin,
  onVinChange,
  onSearch,
  onSearchVin,
  recentVins,
  searching,
  connectStatus,
  extensionReady,
  partLang,
  onPartLangChange,
}: DashboardPageHeaderProps) {
  const [vinFocused, setVinFocused] = useState(false)
  const vinBlockRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (!vinBlockRef.current?.contains(e.target as Node)) {
        setVinFocused(false)
      }
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
  }, [])

  const showRecent = vinFocused && recentVins.length > 0 && !searching

  return (
    <div className="dashboard-page-header glass-panel flex flex-wrap items-center gap-4 px-4 py-3">
      <div className="flex min-w-[180px] items-center gap-2.5">
        <MercenLogo size={32} />
        <div>
          <h1 className="text-sm font-semibold text-mercen-ink">Mercen Parts</h1>
          <p className="text-[11px] text-mercen-sub">VIN → OEM → Connect & ERP</p>
        </div>
      </div>

      <div className="mx-auto flex min-w-[280px] max-w-xl flex-1 flex-col gap-1">
        <div className="flex items-center gap-2">
          <div ref={vinBlockRef} className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mercen-sub" />
            <input
              type="text"
              value={vin}
              onChange={(e) => onVinChange(e.target.value.toUpperCase())}
              onFocus={() => setVinFocused(true)}
              onKeyDown={(e) => e.key === 'Enter' && onSearch()}
              maxLength={17}
              placeholder="17 haneli şase (VIN)"
              className="glass-input h-9 w-full py-2 pl-9 pr-3 font-mono text-sm tabular-nums tracking-wide"
              spellCheck={false}
              autoComplete="off"
            />
            {showRecent && (
              <div className="absolute left-0 right-0 top-[calc(100%+4px)] z-20 overflow-hidden rounded-xl border border-mercen-border bg-mercen-surface shadow-card">
                <p className="border-b border-mercen-border px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-mercen-sub">
                  Son şaseler
                </p>
                <ul className="max-h-48 overflow-y-auto py-1">
                  {recentVins.map((entry) => (
                    <li key={entry.vin}>
                      <button
                        type="button"
                        className="flex w-full items-start gap-2 px-3 py-2 text-left hover:bg-mercen-muted"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => {
                          onSearchVin(entry.vin)
                          setVinFocused(false)
                        }}
                      >
                        <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-mercen-sub" />
                        <span className="min-w-0 flex-1">
                          <span className="block font-mono text-xs font-semibold tabular-nums text-mercen-ink">
                            {entry.vin}
                          </span>
                          <span className="block truncate text-[10px] text-mercen-sub">
                            {entry.title}
                          </span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <button
            type="button"
            className="btn-primary h-9 px-5"
            onClick={onSearch}
            disabled={searching || vin.trim().length !== 17}
          >
            {searching ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Sorgula'}
          </button>
        </div>
      </div>

      <div className="ml-auto flex flex-wrap items-center gap-2">
        <div
          className="flex overflow-hidden rounded-md ring-1 ring-mercen-border"
          role="group"
          aria-label="Parça adı dili"
        >
          {(['tr', 'en'] as const).map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => onPartLangChange(lang)}
              className={`px-2 py-1 text-[10px] font-semibold uppercase transition ${
                partLang === lang
                  ? 'bg-mercen-accent text-white'
                  : 'bg-mercen-surface text-mercen-sub hover:bg-mercen-muted'
              }`}
            >
              {lang}
            </button>
          ))}
        </div>
        <span
          className={`rounded-md px-2.5 py-1 text-[10px] font-semibold ring-1 ${
            connectStatus === 'connected'
              ? 'bg-emerald-50 text-emerald-800 ring-emerald-200 dark:bg-emerald-900/40 dark:text-emerald-300 dark:ring-emerald-700'
              : 'bg-red-50 text-red-700 ring-red-200 dark:bg-red-900/40 dark:text-red-300 dark:ring-red-700'
          }`}
        >
          Mercen Connect: {connectStatus === 'connected' ? 'Bağlı' : 'Kapalı'}
        </span>
        <span
          className={`rounded-md px-2.5 py-1 text-[10px] font-semibold ring-1 ${
            extensionReady
              ? 'bg-sky-50 text-sky-900 ring-sky-200 dark:bg-sky-900/40 dark:text-sky-200 dark:ring-sky-700'
              : 'bg-amber-50 text-amber-900 ring-amber-200 dark:bg-amber-900/40 dark:text-amber-200 dark:ring-amber-700'
          }`}
        >
          Eklenti: {extensionReady ? 'Hazır' : 'Bekleniyor'}
        </span>
      </div>
    </div>
  )
}