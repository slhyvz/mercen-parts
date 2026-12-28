/// <reference types="vite/client" />

interface ElectronAPI {
  isElectron: boolean
  getExtensionId: () => Promise<string | null>
  getBridgeBases: () => Promise<string[]>
  minimizeWindow: () => void
  maximizeWindow: () => void
  closeWindow: () => void
}

declare global {
  interface Window {
    electronAPI?: ElectronAPI
  }
}

export {}