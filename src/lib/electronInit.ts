import { setExtensionId } from './extensionBridge'

export async function initElectronBridge() {
  if (!window.electronAPI?.isElectron) return
  try {
    const id = await window.electronAPI.getExtensionId()
    if (id) setExtensionId(id)
  } catch {
    // eklenti henüz yüklenmemiş olabilir
  }
}