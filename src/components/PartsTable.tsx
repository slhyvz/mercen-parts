import { Check, PackageSearch, Search, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import type { PartDisplayLang } from '../hooks/usePartLanguage'
import type { CatalogPart } from '../types/parts'
import { translatePartText } from '../utils/autoPartTranslator'
import { matchesSearchQuery } from '../utils/textSearch'

type PartsTableProps = {
  parts: CatalogPart[]
  loading?: boolean
  loadingMessage?: string
  selectedOem: string | null
  onInspect: (part: CatalogPart) => void
  partLang: PartDisplayLang
}

export function PartsTable({
  parts,
  loading,
  loadingMessage = 'Parçalar PartSouq\'tan getiriliyor…',
  selectedOem,
  onInspect,
  partLang,
}: PartsTableProps) {
  const [partQuery, setPartQuery] = useState('')
  const [copiedOem, setCopiedOem] = useState<string | null>(null)

  const filteredParts = useMemo(() => {
    const q = partQuery.trim()
    if (!q) return parts
    return parts.filter((part) => {
      const trName = translatePartText(part.name)
      return matchesSearchQuery(q, part.oemCode, part.name, trName, part.pnc)
    })
  }, [parts, partQuery])

  const copyOem = async (oem: string) => {
    if (oem === '—') return
    try {
      await navigator.clipboard.writeText(oem)
      setCopiedOem(oem)
      window.setTimeout(() => {
        setCopiedOem((current) => (current === oem ? null : current))
      }, 1500)
    } catch {
      /* panoya erişim yok */
    }
  }

  return (
    <section className="glass-panel flex h-full min-h-0 flex-col overflow-hidden">
      <div className="flex flex-wrap items-center gap-2 border-b border-mercen-border px-4 py-3">
        <h2 className="flex shrink-0 items-center gap-2 text-xs font-semibold text-mercen-ink">
          <PackageSearch className="h-4 w-4 text-mercen-accent" />
          Parça listesi
        </h2>
        <div className="relative min-w-[140px] flex-1 max-w-xs">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-mercen-sub" />
          <input
            type="search"
            value={partQuery}
            onChange={(e) => setPartQuery(e.target.value)}
            placeholder="OEM, ad veya PNC"
            className="glass-input h-8 w-full py-1.5 pl-8 pr-8 text-xs"
            spellCheck={false}
            disabled={loading}
          />
          {partQuery && (
            <button
              type="button"
              className="absolute right-1 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-mercen-sub hover:bg-mercen-muted"
              onClick={() => setPartQuery('')}
              aria-label="Filtreyi temizle"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
        <span className="ml-auto font-mono text-[10px] tabular-nums text-mercen-sub">
          {filteredParts.length}/{parts.length} kayıt
        </span>
      </div>
      <div className="min-h-0 flex-1 overflow-auto">
        <table className="parts-table w-full min-w-[520px] border-collapse">
          <thead>
            <tr>
              <th>OEM Kodu</th>
              <th>Parça Adı</th>
              <th className="w-16">PNC</th>
              <th className="w-14">Adet</th>
              <th className="w-[120px] border-r-0">İşlem</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={5} className="py-8 text-center text-xs text-mercen-sub">
                  {loadingMessage}
                </td>
              </tr>
            )}
            {!loading && parts.length === 0 && (
              <tr>
                <td colSpan={5} className="py-8 text-center text-xs text-mercen-sub">
                  Soldan bir şema seçin.
                </td>
              </tr>
            )}
            {!loading && parts.length > 0 && filteredParts.length === 0 && (
              <tr>
                <td colSpan={5} className="py-8 text-center text-xs text-mercen-sub">
                  Filtreye uygun parça yok.
                </td>
              </tr>
            )}
            {!loading &&
              filteredParts.map((part) => {
                const active = selectedOem === part.oemCode
                const copied = copiedOem === part.oemCode
                return (
                  <tr key={part.id} className={active ? 'bg-mercen-accent-soft/60' : undefined}>
                    <td className="font-mono tabular-nums">
                      <button
                        type="button"
                        onClick={() => copyOem(part.oemCode)}
                        className="group inline-flex max-w-full items-center gap-1.5 rounded-md px-1 py-0.5 text-left hover:bg-mercen-accent-soft/50"
                        title="OEM kodunu kopyala"
                      >
                        <span className="truncate">{part.oemCode}</span>
                        {copied && (
                          <span className="inline-flex shrink-0 items-center gap-0.5 rounded-md bg-emerald-100 px-1.5 py-px text-[9px] font-semibold text-emerald-800 ring-1 ring-emerald-200 dark:bg-emerald-900/50 dark:text-emerald-200 dark:ring-emerald-700">
                            <Check className="h-3 w-3" />
                            Kopyalandı
                          </span>
                        )}
                      </button>
                    </td>
                    <td>
                      {partLang === 'tr' ? (
                        <div className="flex flex-col gap-0.5">
                          <span className="font-medium text-mercen-ink">
                            {translatePartText(part.name)}
                          </span>
                          <span className="text-[10px] text-mercen-sub">{part.name}</span>
                        </div>
                      ) : (
                        part.name
                      )}
                    </td>
                    <td className="font-mono tabular-nums text-mercen-sub">{part.pnc}</td>
                    <td className="font-mono tabular-nums text-center">{part.qty}</td>
                    <td className="border-r-0">
                      <button
                        type="button"
                        className="btn-primary w-full px-2 py-1.5 text-[11px]"
                        onClick={() => onInspect(part)}
                        disabled={part.oemCode === '—'}
                      >
                        Fiyat &amp; Stok Gör
                      </button>
                    </td>
                  </tr>
                )
              })}
          </tbody>
        </table>
      </div>
    </section>
  )
}