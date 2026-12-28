import type { CatalogPart, VinLookupResult } from '../types/parts'

export type PartsDataAdapterId = 'partsouq_extension' | 'tecdoc_api'

export interface PartsDataAdapter {
  readonly id: PartsDataAdapterId
  readonly label: string
  isReady(): Promise<boolean>
  lookupByVin(vin: string): Promise<VinLookupResult>
  listParts(schemaId: string, vin: string, schemaUrl?: string): Promise<CatalogPart[]>
}