import { setExtensionId } from './extensionBridge'

export async function initElectronBridge() {
  if (!window.electronAPI?.isElectron) return
  for (let i = 0; i < 15; i++) {
    try {
      const id = await window.electronAPI.getExtensionId()
      if (id) {
        setExtensionId(id)
        return
      }
    } catch {
      /* retry */
    }
    await new Promise((r) => setTimeout(r, 200))
  }
}