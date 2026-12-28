export interface PartCategory {
  id: string
  name: string
  children?: PartSchema[]
}

export interface PartSchema {
  id: string
  name: string
  /** PartSouq diyagram sayfası — eklentiden `url` olarak gelir */
  url?: string
  diagramUrl?: string
}

export interface CatalogPart {
  id: string
  oemCode: string
  name: string
  pnc: string
  qty: number
}

export interface VehicleInfo {
  title: string
  region?: string
  year?: string
  model?: string
  modelCode?: string
}

export interface VinLookupResult {
  vin: string
  vehicleLabel?: string
  vehicleInfo?: VehicleInfo
  categories: PartCategory[]
}

export type StockStatus = 'in_stock' | 'out_of_stock' | 'supplier' | 'in_transit'

export interface SupplierOffer {
  supplierName: string
  price: number
  currency: string
  status: StockStatus
  leadTimeDays?: number
}

export interface ErpStockRow {
  warehouse: string
  quantity: number
  price: number
  currency: string
  status: StockStatus
}

/** @deprecated Eski panel modeli — Mercen Connect artık ConnectSearchResponse kullanır */
export interface OemAvailability {
  oemCode: string
  connectOffers: SupplierOffer[]
  erpRows: ErpStockRow[]
}
