/** Mercen Parts (Electron / localhost) ↔ extension service worker */
const BRIDGE_SOURCE = 'mercen-parts-app'
const EXT_SOURCE = 'mercen-parts-extension'

function isAppOrigin(origin) {
  return (
    origin.startsWith('http://127.0.0.1:') ||
    origin.startsWith('http://localhost:') ||
    origin.startsWith('https://localhost:')
  )
}

function announceReady(targetOrigin) {
  window.postMessage(
    {
      source: EXT_SOURCE,
      ready: true,
      extensionId: typeof chrome.runtime?.id === 'string' ? chrome.runtime.id : undefined,
    },
    targetOrigin,
  )
}

announceReady(window.location.origin)

window.addEventListener('message', (event) => {
  if (event.source !== window || !isAppOrigin(event.origin)) return
  if (event.data?.source === BRIDGE_SOURCE && event.data.wantReady) {
    announceReady(event.origin)
    return
  }
  if (event.data?.source !== BRIDGE_SOURCE || !event.data.request) return

  chrome.runtime.sendMessage(event.data, (response) => {
    const payload =
      response ??
      (chrome.runtime.lastError
        ? { ok: false, error: chrome.runtime.lastError.message }
        : { ok: false, error: 'Bos yanit' })
    window.postMessage({ source: EXT_SOURCE, payload }, event.origin)
  })
})