import { useCallback, useEffect, useState } from 'react'
import { getPartsAdapter } from './adapters'
import {
  checkConnectHealth,
  searchSuppliersByOem,
  type ConnectSearchResponse,
} from './api/mercenConnect'
import { CategoryPanel } from './components/CategoryPanel'
import { DashboardPageHeader } from './components/DashboardPageHeader'
import { PartsTable } from './components/PartsTable'
import { StockComparePanel } from './components/StockComparePanel'
import { TitleBar } from './components/TitleBar'
import { VehicleInfoStrip } from './components/VehicleInfoStrip'
import { usePartLanguage } from './hooks/usePartLanguage'
import { useTheme } from './hooks/useTheme'
import { loadPartDetailFromExtension } from './api/partSouqDetail'
import type { PartSouqDetail } from './types/partDetail'
import type { CatalogPart, PartSchema, VinLookupResult } from './types/parts'
import { loadRecentVins, saveRecentVin, type RecentVinEntry } from './utils/recentVins'

const adapter = getPartsAdapter('partsouq_extension')

type MercenPartsAppProps = {
  onOpenAdmin?: () => void
}

export default function MercenPartsApp({ onOpenAdmin }: MercenPartsAppProps) {
  const { theme, toggleTheme } = useTheme()
  const { partLang, setPartLang } = usePartLanguage()
  const [vin, setVin] = useState('')
  const [catalog, setCatalog] = useState<VinLookupResult | null>(null)
  const [selectedSchemaId, setSelectedSchemaId] = useState<string | null>(null)
  const [parts, setParts] = useState<CatalogPart[]>([])
  const [vinLoading, setVinLoading] = useState(false)
  const [partsLoading, setPartsLoading] = useState(false)
  const [connectStatus, setConnectStatus] = useState<'connected' | 'offline'>('offline')
  const [extensionReady, setExtensionReady] = useState(false)
  const [selectedPart, setSelectedPart] = useState<CatalogPart | null>(null)
  const [availability, setAvailability] = useState<ConnectSearchResponse | null>(null)
  const [connectLoading, setConnectLoading] = useState(false)
  const [partDetailLoading, setPartDetailLoading] = useState(false)
  const [partDetail, setPartDetail] = useState<PartSouqDetail | null>(null)
  const [substitutionLoadingOem, setSubstitutionLoadingOem] = useState<string | null>(null)
  const [recentVins, setRecentVins] = useState<RecentVinEntry[]>(() => loadRecentVins())

  const refreshServices = useCallback(async () => {
    const [connect, ext] = await Promise.all([checkConnectHealth(), adapter.isReady()])
    setConnectStatus(connect)
    setExtensionReady(ext)
  }, [])

  useEffect(() => {
    refreshServices()
    const id = window.setInterval(refreshServices, 10000)
    return () => window.clearInterval(id)
  }, [refreshServices])

  const runVinSearch = async (vinOverride?: string) => {
    const normalized = (vinOverride ?? vin).trim().toUpperCase()
    if (normalized.length !== 17) {
      return
    }
    setVin(normalized)
    setVinLoading(true)
    setCatalog(null)
    setSelectedSchemaId(null)
    setParts([])
    setSelectedPart(null)
    setAvailability(null)
    setPartDetail(null)
    try {
      const result = await adapter.lookupByVin(normalized)
      setCatalog(result)
      setRecentVins(
        saveRecentVin({
          vin: normalized,
          title: result.vehicleInfo?.title ?? result.vehicleLabel ?? normalized,
        }),
      )
    } finally {
      setVinLoading(false)
    }
  }

  const onSelectSchema = async (schema: PartSchema) => {
    if (!catalog) return
    setSelectedSchemaId(schema.id)
    setPartsLoading(true)
    setSelectedPart(null)
    setAvailability(null)
    setPartDetail(null)
    try {
      const list = await adapter.listParts(
        schema.id,
        catalog.vin,
        schema.url ?? schema.diagramUrl,
      )
      setParts(list)
    } finally {
      setPartsLoading(false)
    }
  }

  const onInspectPart = async (part: CatalogPart) => {
    setSelectedPart(part)
    setAvailability(null)
    setPartDetail(null)
    setConnectLoading(true)
    setPartDetailLoading(true)

    void (async () => {
      try {
        const data = await searchSuppliersByOem(part.oemCode)
        setAvailability(data)
      } finally {
        setConnectLoading(false)
      }
    })()

    void (async () => {
      try {
        const detail = await loadPartDetailFromExtension(part.oemCode)
        setPartDetail(detail)
      } finally {
        setPartDetailLoading(false)
      }
    })()
  }

  const onSearchConnectSubstitution = async (oem: string) => {
    setSubstitutionLoadingOem(oem)
    setSelectedPart((prev) =>
      prev
        ? { ...prev, oemCode: oem, name: prev.name }
        : {
            id: `sub-${oem}`,
            oemCode: oem,
            name: 'Muadil parça',
            pnc: '—',
            qty: 0,
          },
    )
    setConnectLoading(true)
    try {
      const data = await searchSuppliersByOem(oem)
      setAvailability(data)
    } finally {
      setConnectLoading(false)
      setSubstitutionLoadingOem(null)
    }
  }

  return (
    <div className="flex h-full flex-col">
      <TitleBar theme={theme} onToggleTheme={toggleTheme} onOpenAdmin={onOpenAdmin} />
      <div className="flex min-h-0 flex-1 flex-col gap-3 p-3">
        <DashboardPageHeader
          vin={vin}
          onVinChange={setVin}
          onSearch={() => runVinSearch()}
          onSearchVin={(v) => runVinSearch(v)}
          recentVins={recentVins}
          searching={vinLoading}
          connectStatus={connectStatus}
          extensionReady={extensionReady}
          partLang={partLang}
          onPartLangChange={setPartLang}
        />

        {catalog && !vinLoading && (
          <VehicleInfoStrip
            vin={catalog.vin}
            vehicleInfo={catalog.vehicleInfo}
            fallbackTitle={catalog.vehicleLabel}
          />
        )}

        <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 lg:grid-cols-[minmax(220px,260px)_1fr_minmax(280px,320px)]">
          <CategoryPanel
            categories={catalog?.categories ?? []}
            selectedSchemaId={selectedSchemaId}
            onSelectSchema={onSelectSchema}
            vehicleLabel={catalog?.vehicleLabel}
            loading={vinLoading}
            partLang={partLang}
          />
          <PartsTable
            parts={parts}
            loading={partsLoading}
            selectedOem={selectedPart?.oemCode ?? null}
            onInspect={onInspectPart}
            partLang={partLang}
          />
          <StockComparePanel
            theme={theme}
            connectLoading={connectLoading}
            partDetailLoading={partDetailLoading}
            data={availability}
            partDetail={partDetail}
            partName={selectedPart?.name}
            selectedOem={selectedPart?.oemCode ?? null}
            substitutionLoadingOem={substitutionLoadingOem}
            onSearchConnect={onSearchConnectSubstitution}
          />
        </div>
      </div>
    </div>
  )
}