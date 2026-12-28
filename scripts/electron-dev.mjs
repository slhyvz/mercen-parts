/**
 * Vite zaten 5173'teyse sadece Electron; degilse once Vite, sonra Electron.
 */
import http from 'node:http'
import { spawn } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const VITE_URL = 'http://127.0.0.1:5173'
const isWin = process.platform === 'win32'

function viteAlive() {
  return new Promise((resolve) => {
    const req = http.get(VITE_URL, (res) => {
      res.resume()
      resolve(res.statusCode !== undefined)
    })
    req.on('error', () => resolve(false))
    req.setTimeout(800, () => {
      req.destroy()
      resolve(false)
    })
  })
}

function waitForVite(maxMs = 120_000) {
  const start = Date.now()
  return new Promise((resolve, reject) => {
    const tick = async () => {
      if (await viteAlive()) {
        resolve()
        return
      }
      if (Date.now() - start > maxMs) {
        reject(new Error('Vite 5173 portunda baslamadi'))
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

function spawnElectron() {
  const cmd = isWin ? 'npx electron .' : 'npx electron .'
  return spawnShell(cmd, { VITE_DEV_SERVER_URL: VITE_URL })
}

function spawnVite() {
  return spawnShell(isWin ? 'npm run dev' : 'npm run dev')
}

const up = await viteAlive()

if (up) {
  console.log('Vite zaten calisiyor → Electron aciliyor.')
  const electron = spawnElectron()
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

  try {
    await waitForVite()
  } catch (err) {
    vite.kill()
    console.error(err instanceof Error ? err.message : err)
    process.exit(1)
  }

  const electron = spawnElectron()
  electron.on('exit', () => {
    vite.kill()
    process.exit(0)
  })
  vite.on('exit', (code) => {
    if (code && code !== 0) process.exit(code)
  })
}