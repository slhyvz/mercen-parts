import { pingExtension, sendExtensionRequest } from '../lib/extensionBridge'
import type { PartSouqDetail } from '../types/partDetail'

export async function loadPartDetailFromExtension(oem: string): Promise<PartSouqDetail | null> {
  const ready = await pingExtension()
  if (!ready) return null

  const res = await sendExtensionRequest({ type: 'LOAD_PART_DETAIL', oem })
  if (res.ok && res.type === 'LOAD_PART_DETAIL') {
    return res.payload as PartSouqDetail
  }
  return null
}