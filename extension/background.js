importScripts('bridge-config.js')

const BRIDGE_SOURCE = 'mercen-parts-app'
const PARTSOQ_HOME = 'https://partsouq.com/'
const MERCEN_AWAIT_NAV = '__mercenAwaitNavigation'

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function normalizeUrl(url) {
  try {
    const u = new URL(url)
    return u.origin + u.pathname + u.search
  } catch {
    return url ?? ''
  }
}

function queryPartsouqTab() {
  return new Promise((resolve) => {
    chrome.tabs.query({ url: ['https://partsouq.com/*', 'https://www.partsouq.com/*'] }, (tabs) => {
      resolve(tabs[0] ?? null)
    })
  })
}

async function getOrCreatePartsouqTab() {
  const existing = await queryPartsouqTab()
  if (existing?.id) return existing

  return new Promise((resolve, reject) => {
    chrome.tabs.create({ url: PARTSOQ_HOME, active: false }, (tab) => {
      if (chrome.runtime.lastError) {
        reject(new Error(chrome.runtime.lastError.message))
        return
      }
      resolve(tab)
    })
  })
}

function sendContentRequestOnce(tabId, request) {
  return new Promise((resolve, reject) => {
    chrome.tabs.sendMessage(tabId, { type: 'MERCEN_REQUEST', request }, (payload) => {
      if (chrome.runtime.lastError) {
        reject(new Error(chrome.runtime.lastError.message))
        return
      }
      if (!payload?.ok) {
        reject(new Error(payload?.error ?? 'İçerik betiği yanıt vermedi'))
        return
      }
      resolve(payload.data)
    })
  })
}

async function sendContentRequest(tabId, request) {
  let lastError
  for (let attempt = 0; attempt < 12; attempt++) {
    try {
      return await sendContentRequestOnce(tabId, request)
    } catch (err) {
      lastError = err
      await delay(400)
    }
  }
  throw lastError ?? new Error('İçerik betiği bağlanamadı')
}

function waitForTabComplete(tabId, timeoutMs = 60000) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      chrome.tabs.onUpdated.removeListener(onUpdated)
      reject(new Error('PartSouq sayfası yüklenemedi (zaman aşımı)'))
    }, timeoutMs)

    function onUpdated(updatedTabId, info) {
      if (updatedTabId !== tabId || info.status !== 'complete') return
      clearTimeout(timer)
      chrome.tabs.onUpdated.removeListener(onUpdated)
      resolve()
    }

    chrome.tabs.onUpdated.addListener(onUpdated)
  })
}

async function navigateTab(tabId, url) {
  const tab = await chrome.tabs.get(tabId)
  const current = normalizeUrl(tab.url)
  const target = normalizeUrl(url)

  if (target && current === target) {
    await delay(200)
    return
  }

  const pending = waitForTabComplete(tabId)
  await chrome.tabs.update(tabId, { url, active: false })
  await pending
  await delay(350)
}

async function handleSearchVin(tabId, vin) {
  await navigateTab(tabId, PARTSOQ_HOME)

  const navigationDone = waitForTabComplete(tabId, 90000)

  let data = await sendContentRequest(tabId, {
    type: 'SEARCH_VIN',
    vin,
    timeout: 60000,
  })

  if (data && data[MERCEN_AWAIT_NAV]) {
    await navigationDone
    await delay(450)
    data = await sendContentRequest(tabId, {
      type: 'WAIT_FOR_CATALOG',
      vin,
      timeout: 60000,
    })
  }

  return { ok: true, type: 'SEARCH_VIN', payload: data }
}

async function handleLoadDiagram(tabId, request) {
  const url = request.url
  if (!url) {
    return { ok: false, error: 'Şema URL eksik' }
  }

  await navigateTab(tabId, url)
  const data = await sendContentRequest(tabId, {
    type: 'WAIT_FOR_PARTS_TABLE',
    timeout: 60000,
  })
  return { ok: true, type: 'LOAD_DIAGRAM', payload: data }
}

async function handleExtensionRequest(tabId, request) {
  if (request.type === 'PING') {
    return { ok: true, type: 'PING' }
  }

  if (request.type === 'SEARCH_VIN') {
    return handleSearchVin(tabId, request.vin)
  }

  if (request.type === 'LOAD_DIAGRAM') {
    return handleLoadDiagram(tabId, request)
  }

  if (request.type === 'LOAD_PART_DETAIL') {
    const data = await sendContentRequest(tabId, request)
    return { ok: true, type: 'LOAD_PART_DETAIL', payload: data }
  }

  if (request.type === 'VIN_LOOKUP') {
    return handleSearchVin(tabId, request.vin).then((r) =>
      r.ok ? { ok: true, type: 'VIN_LOOKUP', payload: r.payload } : r,
    )
  }

  if (request.type === 'LIST_PARTS' && request.schemaUrl) {
    return handleLoadDiagram(tabId, {
      url: request.schemaUrl,
      schemaId: request.schemaId,
    }).then((r) =>
      r.ok ? { ok: true, type: 'LIST_PARTS', payload: r.payload } : r,
    )
  }

  return { ok: false, error: 'Bilinmeyen istek' }
}

function dispatchFromApp(message, sendResponse) {
  if (message?.source !== BRIDGE_SOURCE || !message.request) {
    sendResponse({ ok: false, error: 'Geçersiz istek' })
    return true
  }

  ;(async () => {
    try {
      const tab = await getOrCreatePartsouqTab()
      if (!tab?.id) {
        sendResponse({ ok: false, error: 'PartSouq sekmesi oluşturulamadı' })
        return
      }

      const result = await handleExtensionRequest(tab.id, message.request)
      sendResponse(result)
    } catch (err) {
      sendResponse({ ok: false, error: String(err?.message ?? err) })
    }
  })()

  return true
}

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) =>
  dispatchFromApp(message, sendResponse),
)

chrome.runtime.onMessageExternal.addListener((message, _sender, sendResponse) =>
  dispatchFromApp(message, sendResponse),
)

const MERCEN_BRIDGE_CFG = globalThis.__MERCEN_BRIDGE__ ?? {
  bases: ['http://127.0.0.1:4546', 'http://localhost:4546'],
  pollMs: 1750,
  alarmMinutes: 1,
}
const BRIDGE_POLL_MS = MERCEN_BRIDGE_CFG.pollMs
const BRIDGE_ALARM = 'mercen-parts-bridge-poll'
let bridgePollTimer = null

async function withBridgeFetch(path, init) {
  const bases = MERCEN_BRIDGE_CFG.bases ?? ['http://127.0.0.1:4546']
  let lastErr
  for (const base of bases) {
    try {
      const res = await fetch(`${base}${path}`, init)
      if (!res.ok) {
        lastErr = new Error(`Kopru ${path}: ${res.status}`)
        continue
      }
      return res
    } catch (err) {
      lastErr = err
    }
  }
  throw lastErr ?? new Error(`Kopru ${path}: ulasilamadi`)
}

async function bridgePost(path, body) {
  const init = { method: 'POST', cache: 'no-store' }
  if (body !== undefined) {
    init.headers = { 'Content-Type': 'application/json' }
    init.body = JSON.stringify(body)
  }
  const res = await withBridgeFetch(path, init)
  return res.json().catch(() => ({}))
}

async function bridgeGet(path) {
  const res = await withBridgeFetch(path, { method: 'GET', cache: 'no-store' })
  return res.json()
}

async function runBridgeJob(job) {
  const { requestId, request } = job
  try {
    const tab = await getOrCreatePartsouqTab()
    if (!tab?.id) {
      await bridgePost('/result', { requestId, error: 'PartSouq sekmesi olusturulamadi' })
      return
    }
    const result = await handleExtensionRequest(tab.id, request)
    await bridgePost('/result', { requestId, data: result })
  } catch (err) {
    await bridgePost('/result', {
      requestId,
      error: String(err?.message ?? err),
    }).catch(() => {})
  }
}

async function bridgeTick() {
  try {
    await bridgePost('/ping')
    const poll = await bridgeGet('/poll')
    if (poll?.pending && poll.requestId && poll.request) {
      await runBridgeJob(poll)
    }
  } catch {
    /* Electron koprusu kapali veya ulasilamiyor */
  }
}

function startBridgePolling() {
  void bridgeTick()
  if (bridgePollTimer) return
  bridgePollTimer = setInterval(() => void bridgeTick(), BRIDGE_POLL_MS)
}

function scheduleBridgeAlarm() {
  const minutes = MERCEN_BRIDGE_CFG.alarmMinutes ?? 1
  chrome.alarms.create(BRIDGE_ALARM, { periodInMinutes: minutes })
}

chrome.runtime.onInstalled.addListener(() => {
  scheduleBridgeAlarm()
  startBridgePolling()
})

chrome.runtime.onStartup.addListener(() => {
  startBridgePolling()
})

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === BRIDGE_ALARM) startBridgePolling()
})

startBridgePolling()
scheduleBridgeAlarm()