const EXTENSION_ID_STORAGE = 'mercen-parts.extension-id'
const BRIDGE_SOURCE = 'mercen-parts-app'
const EXT_SOURCE = 'mercen-parts-extension'

export type ExtensionRequest =
  | { type: 'PING' }
  | { type: 'SEARCH_VIN'; vin: string }
  | { type: 'LOAD_DIAGRAM'; url: string; schemaId: string }
  | { type: 'VIN_LOOKUP'; vin: string }
  | { type: 'LIST_PARTS'; vin: string; schemaId: string; schemaUrl?: string }
  | { type: 'LOAD_PART_DETAIL'; oem: string }

export type ExtensionResponse =
  | { ok: true; type: 'PING' }
  | { ok: true; type: 'SEARCH_VIN'; payload: unknown }
  | { ok: true; type: 'LOAD_DIAGRAM'; payload: unknown }
  | { ok: true; type: 'VIN_LOOKUP'; payload: unknown }
  | { ok: true; type: 'LIST_PARTS'; payload: unknown }
  | { ok: true; type: 'LOAD_PART_DETAIL'; payload: unknown }
  | { ok: false; error: string }

function getExtensionId(): string | null {
  return localStorage.getItem(EXTENSION_ID_STORAGE)
}

export function setExtensionId(id: string) {
  localStorage.setItem(EXTENSION_ID_STORAGE, id.trim())
}

function useElectronBridge(): boolean {
  return Boolean(window.electronAPI?.isElectron && window.electronAPI.extensionRequest)
}

async function requestViaElectron(request: ExtensionRequest): Promise<ExtensionResponse> {
  const api = window.electronAPI
  if (!api?.extensionRequest) {
    return { ok: false, error: 'Electron eklenti koprusu yok' }
  }
  if (!getExtensionId()) {
    const id = await api.getExtensionId()
    if (id) setExtensionId(id)
  }
  return api.extensionRequest(request)
}

declare global {
  interface Window {
    chrome?: {
      runtime?: {
        sendMessage: (
          extensionId: string,
          message: unknown,
          responseCallback: (response: ExtensionResponse) => void,
        ) => void
        lastError?: { message?: string }
      }
    }
  }
}

export async function pingExtension(): Promise<boolean> {
  if (useElectronBridge()) {
    const res = await requestViaElectron({ type: 'PING' })
    return Boolean(res.ok && res.type === 'PING')
  }

  return new Promise((resolve) => {
    const id = getExtensionId()
    const chromeRuntime = window.chrome?.runtime
    if (!id || !chromeRuntime?.sendMessage) {
      resolve(false)
      return
    }
    chromeRuntime.sendMessage(id, { source: BRIDGE_SOURCE, request: { type: 'PING' } }, (res) => {
      if (chromeRuntime.lastError) {
        resolve(false)
        return
      }
      resolve(Boolean(res?.ok && res.type === 'PING'))
    })
  })
}

export function sendExtensionRequest<T extends ExtensionRequest>(
  request: T,
): Promise<ExtensionResponse> {
  if (useElectronBridge()) {
    return requestViaElectron(request)
  }

  return new Promise((resolve) => {
    const id = getExtensionId()
    const chromeRuntime = window.chrome?.runtime
    if (!id || !chromeRuntime?.sendMessage) {
      resolve({ ok: false, error: 'Eklenti köprüsü kullanılamıyor' })
      return
    }
    chromeRuntime.sendMessage(id, { source: BRIDGE_SOURCE, request }, (res) => {
      if (chromeRuntime.lastError) {
        resolve({ ok: false, error: chromeRuntime.lastError.message ?? 'Eklenti hatası' })
        return
      }
      resolve(res ?? { ok: false, error: 'Boş yanıt' })
    })
  })
}

/** Fallback: window.postMessage when content script injects a relay. */
export function listenExtensionRelay(
  handler: (data: ExtensionResponse) => void,
): () => void {
  const onMessage = (event: MessageEvent) => {
    if (event.data?.source !== EXT_SOURCE) return
    handler(event.data.payload as ExtensionResponse)
  }
  window.addEventListener('message', onMessage)
  return () => window.removeEventListener('message', onMessage)
}