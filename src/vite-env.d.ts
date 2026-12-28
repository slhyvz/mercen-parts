/// <reference types="vite/client" />

interface ElectronAPI {
  isElectron: boolean
  getExtensionId: () => Promise<string | null>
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