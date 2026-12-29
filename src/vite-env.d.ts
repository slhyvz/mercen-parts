/// <reference types="vite/client" />

type UpdateStatusPayload = {
  state: 'checking' | 'idle' | 'available' | 'downloading' | 'downloaded' | 'error'
  version?: string
  percent?: number
  transferred?: number
  total?: number
  bytesPerSecond?: number
  message?: string
}

interface ElectronAPI {
  isElectron: boolean
  getExtensionId: () => Promise<string | null>
  getBridgeBases: () => Promise<string[]>
  minimizeWindow: () => void
  maximizeWindow: () => void
  closeWindow: () => void
  downloadUpdate: () => Promise<{ ok: boolean; error?: string }>
  installUpdate: () => Promise<{ ok: boolean }>
  checkForUpdates: () => Promise<{ ok: boolean; error?: string }>
  onUpdateStatus: (handler: (payload: UpdateStatusPayload) => void) => () => void
}

declare global {
  interface Window {
    electronAPI?: ElectronAPI
  }
}

export {}