import type { StockStatus } from '../types/parts'

const BASE_URL = 'http://127.0.0.1:4545'
const HEALTH_TIMEOUT_MS = 2000

export type ConnectHealth = 'connected' | 'offline'

export type ConnectHealthResponse = {
  ok: boolean
  app?: string
  version?: string
  timestamp?: string
}

export type ConnectSearchResultRow = {
  supplierName: string
  brand?: string
  /** KDV dahil maliyet — kartta ana fiyat */
  costWithVat?: number
  /** Liste / katalog fiyatı */
  listPrice?: number
  currency: string
  status: StockStatus
  stockLabel?: string
  quantity?: number
  leadTimeDays?: number
  raw: Record<string, unknown>
}

const STOCK_SORT_ORDER: Record<StockStatus, number> = {
  in_stock: 0,
  in_transit: 1,
  supplier: 2,
  out_of_stock: 3,
}

export type ConnectSearchResponse = {
  ok: boolean
  oem: string
  count: number
  cancelled: boolean
  notices: string[]
  results: ConnectSearchResultRow[]
  error?: string
}

type ConnectSearchApiBody = {
  ok?: boolean
  oem?: string
  count?: number
  cancelled?: boolean
  notices?: string[]
  results?: unknown[]
  error?: string
}

function inferStockStatus(row: Record<string, unknown>): StockStatus {
  const text = String(
    row.stockStatus ?? row.status ?? row.availability ?? row.stock ?? row.stockState ?? '',
  ).toLowerCase()

  if (text.includes('transit') || text.includes('yolda') || text.includes('way')) {
    return 'in_transit'
  }
  if (text.includes('supplier') || text.includes('tedarik') || text.includes('order')) {
    return 'supplier'
  }
  if (
    text.includes('out') ||
    text.includes('yok') ||
    text.includes('none') ||
    row.inStock === false ||
    row.available === false
  ) {
    return 'out_of_stock'
  }
  if (
    text.includes('stokta') ||
    text.includes('in stock') ||
    text.includes('available') ||
    text.includes('var') ||
    row.inStock === true ||
    (typeof row.quantity === 'number' && row.quantity > 0) ||
    (typeof row.qty === 'number' && row.qty > 0)
  ) {
    return 'in_stock'
  }
  return 'supplier'
}

function parseNumber(value: unknown): number | undefined {
  if (typeof value === 'number' && Number.isFinite(value)) return value
  if (typeof value === 'string') {
    const n = Number.parseFloat(value.replace(',', '.'))
    return Number.isFinite(n) ? n : undefined
  }
  return undefined
}

/** Ana fiyat: Connect'teki KDV'li net fiyat */
const COST_WITH_VAT_KEYS = [
  'kdvliNetFiyat',
  'kdvli_net_fiyat',
  'kdvliNetPrice',
  'kdvli_net_price',
  'netPriceWithVat',
  'net_price_with_vat',
  'netWithVat',
  'kdvDahilNet',
  'kdv_dahil_net',
  'netFiyatKdvli',
  'priceKdvliNet',
  'costWithVat',
  'costWithVAT',
  'kdvliMaliyet',
  'kdvli_maliyet',
  'maliyetKdvli',
  'maliyet_kdvli',
  'grossCost',
  'costGross',
  'priceWithVat',
  'vatIncludedCost',
  'costInclVat',
  'purchasePriceWithVat',
  'netGross',
  'totalCostWithVat',
]

const LIST_PRICE_KEYS = [
  'listPrice',
  'listeFiyati',
  'liste_fiyati',
  'liste_fiyat',
  'catalogPrice',
  'retailPrice',
  'list_price',
  'shelfPrice',
  'liste',
]

function pickNumber(row: Record<string, unknown>, keys: string[]): number | undefined {
  for (const key of keys) {
    const n = parseNumber(row[key])
    if (n != null) return n
  }
  return undefined
}

function pickFromNested(row: Record<string, unknown>, keys: string[]): number | undefined {
  if (!row.price || typeof row.price !== 'object' || Array.isArray(row.price)) return undefined
  const nested = row.price as Record<string, unknown>
  return pickNumber(nested, keys)
}

function scanRowForPrice(
  row: Record<string, unknown>,
  pattern: RegExp,
): number | undefined {
  for (const [key, val] of Object.entries(row)) {
    if (!pattern.test(key)) continue
    const n = parseNumber(val)
    if (n != null) return n
  }
  return undefined
}

function extractPrices(row: Record<string, unknown>): {
  costWithVat?: number
  listPrice?: number
} {
  let costWithVat =
    pickNumber(row, COST_WITH_VAT_KEYS) ??
    pickFromNested(row, [
      'kdvliNetFiyat',
      'kdvliNet',
      'netWithVat',
      'costWithVat',
      'withVat',
      'gross',
      'kdvliMaliyet',
      'maliyetKdvli',
      'total',
    ]) ??
    scanRowForPrice(
      row,
      /kdv.*net|net.*kdv|kdvlinet|kdv.*maliyet|maliyet.*kdv|cost.*vat|vat.*cost|withvat|gross.*cost/i,
    )

  let listPrice =
    pickNumber(row, LIST_PRICE_KEYS) ??
    pickFromNested(row, ['list', 'listPrice', 'retail', 'catalog']) ??
    scanRowForPrice(row, /list.*price|liste|retail|catalog/i)

  const genericPrice = pickNumber(row, [
    'price',
    'unitPrice',
    'salePrice',
    'fiyat',
    'amount',
  ])

  if (listPrice == null && genericPrice != null) {
    listPrice = genericPrice
  }

  if (costWithVat != null && listPrice != null && costWithVat === listPrice) {
    const hasMainPriceField =
      pickNumber(row, COST_WITH_VAT_KEYS) != null ||
      scanRowForPrice(row, /kdv.*net|net.*kdv|kdv.*maliyet/i) != null
    if (!hasMainPriceField) {
      costWithVat = undefined
    }
  }

  return { costWithVat, listPrice }
}

export function logMissingCostWithVatSample(rawResults: unknown[] | undefined) {
  if (!rawResults?.length) return
  const first = rawResults[0]
  if (!first || typeof first !== 'object') return
  const normalized = normalizeConnectResult(first)
  if (normalized?.costWithVat != null) return
  console.log(
    "[Mercen Parts] Connect results[0] — KDV'li net fiyat alanı bulunamadı:",
    first,
  )
}

export function sortConnectResults(
  results: ConnectSearchResultRow[],
): ConnectSearchResultRow[] {
  return [...results].sort((a, b) => {
    const byStock = STOCK_SORT_ORDER[a.status] - STOCK_SORT_ORDER[b.status]
    if (byStock !== 0) return byStock
    const sortPrice = (r: ConnectSearchResultRow) =>
      r.costWithVat ?? r.listPrice ?? Number.POSITIVE_INFINITY
    const pa = sortPrice(a)
    const pb = sortPrice(b)
    return pa - pb
  })
}

export function normalizeConnectResult(item: unknown): ConnectSearchResultRow | null {
  if (!item || typeof item !== 'object') return null
  const row = item as Record<string, unknown>

  const supplierName = String(
    row.supplierName ??
      row.supplier ??
      row.vendor ??
      row.source ??
      row.dealer ??
      row.name ??
      'Tedarikçi',
  )

  const brandRaw = row.brand ?? row.make ?? row.manufacturer
  const brand = brandRaw != null ? String(brandRaw) : undefined

  const { costWithVat, listPrice } = extractPrices(row)
  let currency = String(row.currency ?? row.ccy ?? row.priceCurrency ?? '')
  if (!currency && row.price && typeof row.price === 'object') {
    const nestedCur = (row.price as Record<string, unknown>).currency
    if (nestedCur != null) currency = String(nestedCur)
  }
  if (!currency) currency = 'TRY'
  const quantity = parseNumber(row.quantity ?? row.qty ?? row.stockQty ?? row.stock)
  const leadTimeDays = parseNumber(row.leadTimeDays ?? row.leadTime ?? row.deliveryDays)

  const status = inferStockStatus(row)
  const stockLabel = row.stockLabel != null ? String(row.stockLabel) : undefined

  return {
    supplierName,
    brand,
    costWithVat,
    listPrice,
    currency,
    status,
    stockLabel,
    quantity,
    leadTimeDays,
    raw: row,
  }
}

export async function checkConnectHealth(): Promise<ConnectHealth> {
  try {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), HEALTH_TIMEOUT_MS)
    const res = await fetch(`${BASE_URL}/api/health`, { signal: controller.signal })
    clearTimeout(timeout)
    if (!res.ok) return 'offline'
    const data = (await res.json()) as ConnectHealthResponse
    return data?.ok === true ? 'connected' : 'offline'
  } catch {
    return 'offline'
  }
}

export async function searchSuppliersByOem(oem: string): Promise<ConnectSearchResponse> {
  const oemCode = oem.trim()
  const empty: ConnectSearchResponse = {
    ok: false,
    oem: oemCode,
    count: 0,
    cancelled: false,
    notices: [],
    results: [],
  }

  try {
    const res = await fetch(`${BASE_URL}/api/search`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ oem: oemCode }),
    })

    let data: ConnectSearchApiBody
    try {
      data = (await res.json()) as ConnectSearchApiBody
    } catch {
      return {
        ...empty,
        error: res.ok ? 'Geçersiz JSON yanıtı' : `HTTP ${res.status}`,
      }
    }

    const rawResults = data.results ?? []
    const results = sortConnectResults(
      rawResults
        .map(normalizeConnectResult)
        .filter((r): r is ConnectSearchResultRow => r != null),
    )

    logMissingCostWithVatSample(rawResults)

    return {
      ok: Boolean(data.ok),
      oem: data.oem ?? oemCode,
      count: data.count ?? results.length,
      cancelled: Boolean(data.cancelled),
      notices: Array.isArray(data.notices) ? data.notices.map(String) : [],
      results,
      error: data.error ? String(data.error) : undefined,
    }
  } catch {
    return {
      ...empty,
      error: 'Mercen Connect\'e ulaşılamadı. Servisin çalıştığından emin olun.',
    }
  }
}