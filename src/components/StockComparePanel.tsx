import { useEffect, useMemo, useState } from 'react'
import {
  AlertCircle,
  Building2,
  ImageIcon,
  Info,
  Loader2,
  Search,
  Truck,
} from 'lucide-react'
import type { ConnectSearchResponse } from '../api/mercenConnect'
import type { PartSouqDetail } from '../types/partDetail'
import type { StockStatus } from '../types/parts'
import { StatusBadge } from './StatusBadge'

type StockComparePanelProps = {
  theme: 'light' | 'dark'
  connectLoading: boolean
  partDetailLoading: boolean
  data: ConnectSearchResponse | null
  partDetail: PartSouqDetail | null
  partName?: string
  selectedOem?: string | null
  substitutionLoadingOem: string | null
  onSearchConnect: (oem: string) => void
}

type StockFilter = 'all' | 'in_stock' | 'out'

function formatMoney(value: number, currency: string) {
  try {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: currency.length === 3 ? currency : 'TRY',
      maximumFractionDigits: 2,
    }).format(value)
  } catch {
    return `${value} ${currency}`
  }
}

function isInStock(status: StockStatus) {
  return status === 'in_stock'
}

function isOut(status: StockStatus) {
  return status !== 'in_stock'
}

function PartDetailCard({
  loading,
  detail,
  oem,
}: {
  loading: boolean
  detail: PartSouqDetail | null
  oem?: string | null
}) {
  const [expanded, setExpanded] = useState(false)

  if (!loading && !detail && !oem) return null

  return (
    <section className="rounded-xl border border-mercen-border bg-mercen-muted/25 p-3">
      <h3 className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-mercen-sub">
        Parça Detayı
      </h3>
      {loading && (
        <div className="flex items-center gap-2 py-3 text-xs text-mercen-sub">
          <Loader2 className="h-4 w-4 animate-spin" />
          PartSouq modalından okunuyor…
        </div>
      )}
      {!loading && detail && (
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => detail.imageUrl && setExpanded((v) => !v)}
            className={`flex shrink-0 items-center justify-center overflow-hidden rounded-lg border border-mercen-border bg-mercen-surface ${
              expanded ? 'h-28 w-28' : 'h-16 w-16'
            }`}
            title={detail.imageUrl ? 'Görseli büyüt' : undefined}
          >
            {detail.imageUrl ? (
              <img src={detail.imageUrl} alt="" className="h-full w-full object-contain" />
            ) : (
              <ImageIcon className="h-6 w-6 text-mercen-sub" />
            )}
          </button>
          <div className="min-w-0 flex-1">
            {detail.weight && (
              <p className="text-xs text-mercen-ink">
                <span className="text-mercen-sub">Ağırlık: </span>
                <span className="font-mono tabular-nums">{detail.weight}</span>
              </p>
            )}
            {detail.compatibility.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1">
                {detail.compatibility.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-mercen-accent-soft px-1.5 py-px text-[9px] font-semibold text-mercen-accent"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
            {!detail.weight && detail.compatibility.length === 0 && (
              <p className="text-[11px] text-mercen-sub">Detay verisi sınırlı.</p>
            )}
          </div>
        </div>
      )}
      {!loading && !detail && oem && (
        <p className="text-[11px] text-mercen-sub">PartSouq detayı alınamadı.</p>
      )}
    </section>
  )
}

export function StockComparePanel({
  theme,
  connectLoading,
  partDetailLoading,
  data,
  partDetail,
  partName,
  selectedOem,
  substitutionLoadingOem,
  onSearchConnect,
}: StockComparePanelProps) {
  const [stockFilter, setStockFilter] = useState<StockFilter>('all')

  useEffect(() => {
    setStockFilter('all')
  }, [data?.oem])

  const counts = useMemo(() => {
    const rows = data?.results ?? []
    return {
      all: rows.length,
      in_stock: rows.filter((r) => isInStock(r.status)).length,
      out: rows.filter((r) => isOut(r.status)).length,
    }
  }, [data?.results])

  const filteredResults = useMemo(() => {
    const rows = data?.results ?? []
    if (stockFilter === 'in_stock') return rows.filter((r) => isInStock(r.status))
    if (stockFilter === 'out') return rows.filter((r) => isOut(r.status))
    return rows
  }, [data?.results, stockFilter])

  const showError = data && (!data.ok || data.error)
  const showResults = data && data.ok && !data.error
  const hasSelection = Boolean(selectedOem || data?.oem)

  const filterEmptyMessage =
    stockFilter === 'in_stock'
      ? 'Bu OEM için stokta ürün bulunamadı.'
      : stockFilter === 'out'
        ? 'Bu OEM için stok dışı kayıt bulunamadı.'
        : null

  const filterButtons: { id: StockFilter; label: string; count: number }[] = [
    { id: 'all', label: 'Tümü', count: counts.all },
    { id: 'in_stock', label: 'Stokta', count: counts.in_stock },
    { id: 'out', label: 'Yok', count: counts.out },
  ]

  const substitutions = partDetail?.substitutions ?? []
  const displayOem = data?.oem ?? selectedOem

  return (
    <aside className="glass-panel flex h-full min-h-0 flex-col overflow-hidden">
      <div className="border-b border-mercen-border px-4 py-3">
        <h2 className="text-xs font-semibold text-mercen-ink">Fiyat &amp; stok</h2>
        {displayOem ? (
          <p className="mt-1 font-mono text-[11px] tabular-nums text-mercen-accent">{displayOem}</p>
        ) : (
          <p className="mt-1 text-[11px] text-mercen-sub">OEM seçilmedi</p>
        )}
        {partName && <p className="text-[11px] text-mercen-sub">{partName}</p>}
      </div>

      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4">
        {!hasSelection && !connectLoading && !partDetailLoading && (
          <p className="py-8 text-center text-xs text-mercen-sub">
            Tablodan &quot;Fiyat &amp; Stok Gör&quot; ile sorgulayın.
          </p>
        )}

        {hasSelection && (
          <PartDetailCard
            loading={partDetailLoading}
            detail={partDetail}
            oem={selectedOem}
          />
        )}

        {connectLoading && (
          <div className="flex items-center justify-center gap-2 py-4 text-xs text-mercen-sub">
            <Loader2 className="h-4 w-4 animate-spin" />
            Mercen Connect sorgulanıyor…
          </div>
        )}

        {!connectLoading && data && data.notices.length > 0 && (
          <div className="rounded-xl border border-sky-200 bg-sky-50 px-3 py-2 text-[11px] text-sky-900 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-100">
            <div className="mb-1 flex items-center gap-1.5 font-semibold">
              <Info className="h-3.5 w-3.5" />
              Bilgi
            </div>
            <ul className="list-inside list-disc space-y-0.5 text-sky-800 dark:text-sky-200">
              {data.notices.map((note, i) => (
                <li key={`${note}-${i}`}>{note}</li>
              ))}
            </ul>
          </div>
        )}

        {!connectLoading && showError && (
          <div className="flex gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-3 text-[11px] text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <p>{data.error ?? 'Tedarikçi araması tamamlanamadı.'}</p>
          </div>
        )}

        {!connectLoading && data && (
          <section>
            <h3 className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-mercen-sub">
              <Truck className="h-4 w-4" />
              Mercen Connect — tedarikçiler
              {showResults && (
                <span className="font-mono tabular-nums text-mercen-accent">({data.count})</span>
              )}
            </h3>

            {showResults && data.results.length > 0 && (
              <div className="mb-2 flex flex-wrap gap-1 rounded-lg bg-mercen-muted/60 p-0.5">
                {filterButtons.map((btn) => (
                  <button
                    key={btn.id}
                    type="button"
                    onClick={() => setStockFilter(btn.id)}
                    className={`rounded-md px-2 py-1 text-[10px] font-semibold transition ${
                      stockFilter === btn.id
                        ? 'bg-mercen-surface text-mercen-accent shadow-sm ring-1 ring-mercen-border'
                        : 'text-mercen-sub hover:text-mercen-ink'
                    }`}
                  >
                    {btn.label} ({btn.count})
                  </button>
                ))}
              </div>
            )}

            {showResults && data.results.length === 0 && (
              <p className="rounded-xl border border-dashed border-mercen-border bg-mercen-muted/50 px-3 py-4 text-[11px] text-mercen-sub">
                Bu OEM için tedarikçi sonucu dönmedi.
              </p>
            )}

            {showResults && data.results.length > 0 && filteredResults.length === 0 && (
              <p className="rounded-xl border border-dashed border-mercen-border bg-mercen-muted/50 px-3 py-4 text-center text-[11px] text-mercen-sub">
                {filterEmptyMessage}
              </p>
            )}

            {showResults && filteredResults.length > 0 && (
              <ul className="space-y-2">
                {filteredResults.map((row, i) => (
                  <li
                    key={`${row.supplierName}-${i}`}
                    className="relative rounded-xl border border-mercen-border bg-mercen-muted/30 px-3 py-2 pb-12"
                  >
                    <div className="flex items-start justify-between gap-2 pr-1">
                      <div className="min-w-0">
                        <span className="text-xs font-medium text-mercen-ink">{row.supplierName}</span>
                        {row.brand && (
                          <p className="text-[10px] text-mercen-sub">Marka: {row.brand}</p>
                        )}
                      </div>
                      <StatusBadge status={row.status} theme={theme} />
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-0.5 pr-20 text-[10px] text-mercen-sub">
                      {row.stockLabel && <span>{row.stockLabel}</span>}
                      {row.quantity != null && (
                        <span className="font-mono tabular-nums">Adet: {row.quantity}</span>
                      )}
                      {row.leadTimeDays != null && <span>{row.leadTimeDays} gün termin</span>}
                    </div>
                    {(row.costWithVat != null || row.listPrice != null) && (
                      <div className="absolute bottom-2 right-2 text-right">
                        {row.costWithVat != null && (
                          <>
                            <p className="text-sm font-bold tabular-nums text-mercen-accent-dark">
                              {formatMoney(row.costWithVat, row.currency)}
                            </p>
                            <p className="text-[9px] font-medium text-mercen-sub">
                              KDV&apos;li Net Fiyat
                            </p>
                          </>
                        )}
                        {row.listPrice != null && (
                          <p
                            className={`text-[11px] font-medium tabular-nums text-mercen-sub ${
                              row.costWithVat != null ? 'mt-0.5' : ''
                            }`}
                          >
                            Liste: {formatMoney(row.listPrice, row.currency)}
                          </p>
                        )}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            )}

            {data.cancelled && (
              <p className="mt-2 text-[10px] text-amber-700 dark:text-amber-300">
                Arama iptal edilmiş olabilir (cancelled).
              </p>
            )}
          </section>
        )}

        {!partDetailLoading && substitutions.length > 0 && (
          <section>
            <h3 className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-mercen-sub">
              Muadil Kodlar (Substitutions)
            </h3>
            <ul className="space-y-2">
              {substitutions.map((sub) => (
                <li
                  key={sub.partNumber}
                  className="flex items-center gap-2 rounded-xl border border-mercen-border bg-mercen-muted/30 px-2 py-2"
                >
                  {sub.imageUrl ? (
                    <img
                      src={sub.imageUrl}
                      alt=""
                      className="h-10 w-10 shrink-0 rounded-md border border-mercen-border object-contain"
                    />
                  ) : (
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-dashed border-mercen-border">
                      <ImageIcon className="h-4 w-4 text-mercen-sub" />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    {sub.brand && (
                      <p className="text-[10px] text-mercen-sub">{sub.brand}</p>
                    )}
                    <p className="font-mono text-xs font-semibold tabular-nums text-mercen-ink">
                      {sub.partNumber}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn-ghost shrink-0 px-2 py-1.5 text-[10px]"
                    disabled={substitutionLoadingOem === sub.partNumber}
                    onClick={() => onSearchConnect(sub.partNumber)}
                  >
                    {substitutionLoadingOem === sub.partNumber ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <>
                        <Search className="mr-1 inline h-3 w-3" />
                        Connect&apos;te Ara
                      </>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section>
          <h3 className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-mercen-sub">
            <Building2 className="h-4 w-4" />
            Mercen ERP — envanter
          </h3>
          <p className="rounded-xl border border-dashed border-mercen-border bg-mercen-muted/40 px-3 py-3 text-[11px] text-mercen-sub">
            Mercen ERP stok bağlantısı yakında
          </p>
        </section>
      </div>
    </aside>
  )
}