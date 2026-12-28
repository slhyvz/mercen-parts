const EXTENSION_ID_STORAGE = 'mercen-parts.extension-id'
const BRIDGE_SOURCE = 'mercen-parts-app'
const BRIDGE_HTTP = 'http://127.0.0.1:4546'
const HTTP_TIMEOUT_MS = 120_000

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

export function setExtensionId(id: string) {
  localStorage.setItem(EXTENSION_ID_STORAGE, id.trim())
}

function getExtensionId(): string | null {
  return localStorage.getItem(EXTENSION_ID_STORAGE)
}

/** Electron masaustu: Chrome eklentisi HTTP koprusu (127.0.0.1:4546) */
function useHttpBridge(): boolean {
  return Boolean(window.electronAPI?.isElectron)
}

function hasChromeRuntimeMessaging(): boolean {
  return Boolean(window.chrome?.runtime?.sendMessage && getExtensionId())
}

async function bridgeHealth(): Promise<{ ok: boolean; extensionAlive?: boolean }> {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), 4000)
  try {
    const res = await fetch(`${BRIDGE_HTTP}/health`, { signal: controller.signal })
    return (await res.json()) as { ok: boolean; extensionAlive?: boolean }
  } catch {
    return { ok: false }
  } finally {
    window.clearTimeout(timer)
  }
}

async function bridgeEnqueue(request: ExtensionRequest): Promise<ExtensionResponse> {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), HTTP_TIMEOUT_MS)
  try {
    const res = await fetch(`${BRIDGE_HTTP}/enqueue`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ request }),
      signal: controller.signal,
    })
    const data = (await res.json()) as ExtensionResponse
    if (!res.ok && 'error' in data) return data
    if (!res.ok) return { ok: false, error: `Kopru hatasi (${res.status})` }
    return data
  } catch (err) {
    return { ok: false, error: String(err instanceof Error ? err.message : err) }
  } finally {
    window.clearTimeout(timer)
  }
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

export function waitForExtensionRelay(_maxMs = 12000): Promise<boolean> {
  if (!useHttpBridge()) return Promise.resolve(true)
  return pingExtension()
}

export async function pingExtension(): Promise<boolean> {
  if (useHttpBridge()) {
    const health = await bridgeHealth()
    if (health.ok && health.extensionAlive) return true
  }

  if (!hasChromeRuntimeMessaging()) {
    return false
  }

  return new Promise((resolve) => {
    const id = getExtensionId()!
    const chromeRuntime = window.chrome!.runtime!
    chromeRuntime.sendMessage(
      id,
      { source: BRIDGE_SOURCE, request: { type: 'PING' } },
      (res) => {
        if (chromeRuntime.lastError) {
          resolve(false)
          return
        }
        resolve(Boolean(res?.ok && res.type === 'PING'))
      },
    )
  })
}

export async function sendExtensionRequest<T extends ExtensionRequest>(
  request: T,
): Promise<ExtensionResponse> {
  if (useHttpBridge()) {
    return bridgeEnqueue(request)
  }

  if (!hasChromeRuntimeMessaging()) {
    return { ok: false, error: 'Eklenti köprüsü kullanılamıyor' }
  }

  return new Promise((resolve) => {
    const id = getExtensionId()!
    const chromeRuntime = window.chrome!.runtime!
    chromeRuntime.sendMessage(id, { source: BRIDGE_SOURCE, request }, (res) => {
      if (chromeRuntime.lastError) {
        resolve({ ok: false, error: chromeRuntime.lastError.message ?? 'Eklenti hatası' })
        return
      }
      resolve(res ?? { ok: false, error: 'Boş yanıt' })
    })
  })
}

export function listenExtensionRelay(
  handler: (data: ExtensionResponse) => void,
): () => void {
  const onMessage = (event: MessageEvent) => {
    if (event.data?.source !== 'mercen-parts-extension') return
    if (event.data.payload) handler(event.data.payload as ExtensionResponse)
  }
  window.addEventListener('message', onMessage)
  return () => window.removeEventListener('message', onMessage)
}