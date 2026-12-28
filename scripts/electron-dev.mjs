/**
 * Vite zaten 5173'teyse sadece Electron; degilse once Vite, sonra Electron.
 */
import http from 'node:http'
import { spawn } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
/** Windows'ta Vite bazi kurulumlarda sadece localhost'ta dinler */
const VITE_PROBE_URLS = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
]
const isWin = process.platform === 'win32'

function probeUrl(url) {
  return new Promise((resolve) => {
    const req = http.get(url, (res) => {
      res.resume()
      resolve(res.statusCode !== undefined)
    })
    req.on('error', () => resolve(false))
    req.setTimeout(1500, () => {
      req.destroy()
      resolve(false)
    })
  })
}

async function findViteDevUrl() {
  for (const url of VITE_PROBE_URLS) {
    if (await probeUrl(url)) return url
  }
  return null
}

function waitForVite(maxMs = 120_000) {
  const start = Date.now()
  return new Promise((resolve, reject) => {
    const tick = async () => {
      const url = await findViteDevUrl()
      if (url) {
        resolve(url)
        return
      }
      if (Date.now() - start > maxMs) {
        reject(new Error('Vite 5173 portunda baslamadi (localhost veya 127.0.0.1)'))
        return
      }
      setTimeout(tick, 400)
    }
    void tick()
  })
}

function spawnShell(command, extraEnv = {}) {
  return spawn(command, {
    cwd: root,
    stdio: 'inherit',
    shell: true,
    env: { ...process.env, ...extraEnv },
  })
}

function spawnElectron(viteUrl) {
  return spawnShell('npx electron .', { VITE_DEV_SERVER_URL: viteUrl })
}

function spawnVite() {
  return spawnShell(isWin ? 'npm run dev' : 'npm run dev')
}

const existingUrl = await findViteDevUrl()

if (existingUrl) {
  console.log(`Vite zaten calisiyor (${existingUrl}) → Electron aciliyor.`)
  const electron = spawnElectron(existingUrl)
  electron.on('exit', (code) => process.exit(code ?? 0))
} else {
  console.log('Vite baslatiliyor, ardindan Electron...')
  const vite = spawnVite()

  const shutdown = () => {
    vite.kill()
    process.exit(0)
  }
  process.on('SIGINT', shutdown)
  process.on('SIGTERM', shutdown)

  let viteUrl
  try {
    viteUrl = await waitForVite()
  } catch (err) {
    vite.kill()
    console.error(err instanceof Error ? err.message : err)
    console.error(
      '\nIpucu: Baska terminalde "npm run dev" calisiyorsa onu kullanin veya o islemi kapatip tekrar deneyin.',
    )
    process.exit(1)
  }

  const electron = spawnElectron(viteUrl)
  electron.on('exit', () => {
    vite.kill()
    process.exit(0)
  })
  vite.on('exit', (code) => {
    if (code && code !== 0) process.exit(code)
  })
}