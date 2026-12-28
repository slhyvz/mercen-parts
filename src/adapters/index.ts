import { partsouqExtensionAdapter } from './partsouqExtensionAdapter'
import type { PartsDataAdapter, PartsDataAdapterId } from './types'

const adapters: Record<PartsDataAdapterId, PartsDataAdapter> = {
  partsouq_extension: partsouqExtensionAdapter,
  tecdoc_api: partsouqExtensionAdapter, // yer tutucu — TecDoc adapter eklenecek
}

export function getPartsAdapter(id: PartsDataAdapterId = 'partsouq_extension'): PartsDataAdapter {
  return adapters[id]
}

export { partsouqExtensionAdapter }
export type { PartsDataAdapter, PartsDataAdapterId }