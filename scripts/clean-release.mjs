import { existsSync, rmSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const releaseDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'release')

if (existsSync(releaseDir)) {
  rmSync(releaseDir, { recursive: true, force: true })
  console.log('release/ temizlendi')
}