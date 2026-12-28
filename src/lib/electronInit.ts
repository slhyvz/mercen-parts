import { MERCEN_BRIDGE_BASES } from './bridgeConfig'

export async function initElectronBridge() {
  if (!window.electronAPI?.isElectron) return
  try {
    const bases = await window.electronAPI.getBridgeBases?.()
    if (bases?.length) {
      MERCEN_BRIDGE_BASES.length = 0
      bases.forEach((b) => MERCEN_BRIDGE_BASES.push(b.replace(/\/$/, '')))
    }
  } catch {
    /* optional */
  }
}