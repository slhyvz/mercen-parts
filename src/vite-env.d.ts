/// <reference types="vite/client" />

import type { ExtensionRequest, ExtensionResponse } from './lib/extensionBridge'

interface ElectronAPI {
  isElectron: boolean
  getExtensionId: () => Promise<string | null>
  extensionRequest: (request: ExtensionRequest) => Promise<ExtensionResponse>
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