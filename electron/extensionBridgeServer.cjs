const http = require('node:http')
const { randomUUID } = require('node:crypto')

const DEFAULT_PORT = 4546
/** chrome.alarms ile en fazla ~1 dk ara; toleranslı tutulur */
const PING_TTL_MS = 90_000
const REQUEST_TIMEOUT_MS = 120_000

/** @type {import('http').Server | null} */
let server = null
let lastExtensionPingAt = 0

/** @type {{ requestId: string; request: unknown }[]} */
const jobQueue = []

/**
 * @type {Map<string, {
 *   resolve: (value: unknown) => void
 *   reject: (err: Error) => void
 *   timer: NodeJS.Timeout
 * }>}
 */
const waiters = new Map()

function extensionAlive() {
  return Date.now() - lastExtensionPingAt < PING_TTL_MS
}

function bridgePort() {
  return Number(process.env.MERCEN_BRIDGE_PORT) || DEFAULT_PORT
}

function isAllowedOrigin(origin) {
  if (!origin) return true
  if (origin.startsWith('chrome-extension://')) return true
  if (origin.startsWith('http://127.0.0.1:')) return true
  if (origin.startsWith('http://localhost:')) return true
  if (origin.startsWith('https://localhost:')) return true
  return false
}

function applyCors(req, res) {
  const origin = req.headers.origin
  if (origin && isAllowedOrigin(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin)
    res.setHeader('Vary', 'Origin')
  } else if (!origin) {
    res.setHeader('Access-Control-Allow-Origin', '*')
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
}

function sendJson(res, status, body) {
  const data = JSON.stringify(body)
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(data),
  })
  res.end(data)
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = ''
    req.on('data', (chunk) => {
      raw += chunk
      if (raw.length > 2_000_000) {
        reject(new Error('Govde cok buyuk'))
        req.destroy()
      }
    })
    req.on('end', () => {
      if (!raw.trim()) {
        resolve({})
        return
      }
      try {
        resolve(JSON.parse(raw))
      } catch {
        reject(new Error('Gecersiz JSON'))
      }
    })
    req.on('error', reject)
  })
}

function enqueueRequest(request) {
  return new Promise((resolve, reject) => {
    const requestId = randomUUID()
    jobQueue.push({ requestId, request })

    const timer = setTimeout(() => {
      waiters.delete(requestId)
      const idx = jobQueue.findIndex((j) => j.requestId === requestId)
      if (idx >= 0) jobQueue.splice(idx, 1)
      reject(new Error('Eklenti yanit vermedi (zaman asimi)'))
    }, REQUEST_TIMEOUT_MS)

    waiters.set(requestId, { resolve, reject, timer })
  })
}

function completeRequest(requestId, payload) {
  const waiter = waiters.get(requestId)
  if (!waiter) return false
  clearTimeout(waiter.timer)
  waiters.delete(requestId)
  waiter.resolve(payload)
  return true
}

function handleRequest(req, res) {
  applyCors(req, res)

  if (req.method === 'OPTIONS') {
    res.writeHead(204)
    res.end()
    return
  }

  const pathOnly = (req.url || '/').split('?')[0]

  if (req.method === 'GET' && pathOnly === '/health') {
    sendJson(res, 200, {
      ok: true,
      extensionAlive: extensionAlive(),
      port: bridgePort(),
    })
    return
  }

  if (req.method === 'POST' && pathOnly === '/ping') {
    lastExtensionPingAt = Date.now()
    sendJson(res, 200, { ok: true })
    return
  }

  if (req.method === 'GET' && pathOnly === '/poll') {
    const job = jobQueue.shift()
    if (!job) {
      sendJson(res, 200, { pending: false })
      return
    }
    sendJson(res, 200, { pending: true, requestId: job.requestId, request: job.request })
    return
  }

  if (req.method === 'POST' && pathOnly === '/result') {
    void (async () => {
      try {
        const body = await readJsonBody(req)
        const requestId = body.requestId
        if (!requestId || typeof requestId !== 'string') {
          sendJson(res, 400, { ok: false, error: 'requestId gerekli' })
          return
        }
        if (body.error) {
          completeRequest(requestId, { ok: false, error: String(body.error) })
        } else if (body.data !== undefined) {
          completeRequest(requestId, body.data)
        } else {
          completeRequest(requestId, { ok: false, error: 'Bos sonuc' })
        }
        sendJson(res, 200, { ok: true })
      } catch (err) {
        sendJson(res, 400, { ok: false, error: String(err?.message ?? err) })
      }
    })()
    return
  }

  if (req.method === 'POST' && pathOnly === '/enqueue') {
    void (async () => {
      try {
        const body = await readJsonBody(req)
        const request = body.request
        if (!request || typeof request !== 'object') {
          sendJson(res, 400, { ok: false, error: 'request gerekli' })
          return
        }
        const result = await enqueueRequest(request)
        sendJson(res, 200, result)
      } catch (err) {
        sendJson(res, 504, { ok: false, error: String(err?.message ?? err) })
      }
    })()
    return
  }

  sendJson(res, 404, { ok: false, error: 'Bulunamadi' })
}

function startExtensionBridgeServer() {
  if (server) return Promise.resolve(server)

  return new Promise((resolve, reject) => {
    const port = bridgePort()
    const created = http.createServer(handleRequest)
    created.on('error', reject)
    created.listen(port, '127.0.0.1', () => {
      server = created
      console.log(`Eklenti HTTP koprusu: http://127.0.0.1:${port}`)
      resolve(server)
    })
  })
}

function stopExtensionBridgeServer() {
  if (!server) return
  server.close()
  server = null
  for (const [id, waiter] of waiters) {
    clearTimeout(waiter.timer)
    waiter.reject(new Error('Kopru kapatildi'))
    waiters.delete(id)
  }
  jobQueue.length = 0
  lastExtensionPingAt = 0
}

module.exports = {
  startExtensionBridgeServer,
  stopExtensionBridgeServer,
  extensionAlive,
  bridgePort,
}