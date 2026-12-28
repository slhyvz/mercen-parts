import type { CatalogPart, PartCategory, VinLookupResult } from '../types/parts'
import { demoListParts, demoVinLookup } from '../data/demoCatalog'
import { pingExtension, sendExtensionRequest } from '../lib/extensionBridge'
import type { PartsDataAdapter } from './types'

type RawSchema = {
  id: string
  name: string
  url?: string
  diagramUrl?: string
}

function normalizeCategories(categories: PartCategory[]): PartCategory[] {
  return categories.map((cat) => ({
    ...cat,
    children: cat.children?.map((s) => {
      const raw = s as unknown as RawSchema
      const url = raw.url ?? raw.diagramUrl ?? s.url ?? s.diagramUrl
      return { ...s, url, diagramUrl: url }
    }),
  }))
}

function parseVinLookup(payload: unknown, vin: string): VinLookupResult {
  if (payload && typeof payload === 'object' && 'categories' in payload) {
    const result = payload as VinLookupResult
    const vehicleInfo = result.vehicleInfo
    return {
      ...result,
      vehicleLabel: vehicleInfo?.title ?? result.vehicleLabel,
      categories: normalizeCategories(result.categories ?? []),
    }
  }
  return demoVinLookup(vin)
}

function parseParts(payload: unknown, schemaId: string): CatalogPart[] {
  if (Array.isArray(payload)) {
    return payload as CatalogPart[]
  }
  return demoListParts(schemaId)
}

export const partsouqExtensionAdapter: PartsDataAdapter = {
  id: 'partsouq_extension',
  label: 'PartSouq (Eklenti)',

  async isReady() {
    return pingExtension()
  },

  async lookupByVin(vin: string) {
    const ready = await pingExtension()
    if (!ready) {
      return demoVinLookup(vin)
    }

    const res = await sendExtensionRequest({ type: 'SEARCH_VIN', vin })
    if (res.ok && res.type === 'SEARCH_VIN') {
      return parseVinLookup(res.payload, vin)
    }
    return demoVinLookup(vin)
  },

  async listParts(schemaId: string, _vin: string, schemaUrl?: string) {
    const ready = await pingExtension()
    if (!ready) {
      return demoListParts(schemaId)
    }

    const diagramUrl = schemaUrl ?? ''
    if (!diagramUrl) {
      return []
    }

    const res = await sendExtensionRequest({
      type: 'LOAD_DIAGRAM',
      url: diagramUrl,
      schemaId,
    })
    if (res.ok && res.type === 'LOAD_DIAGRAM') {
      return parseParts(res.payload, schemaId)
    }
    return []
  },
}