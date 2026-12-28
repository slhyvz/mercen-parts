/**
 * package.json sürümünü sen yükseltirsin → bu komut commit + GitHub push tetikler → Actions release atar.
 */
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const version = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8')).version

if (!/^\d+\.\d+\.\d+/.test(version)) {
  console.error('package.json version gecersiz:', version)
  process.exit(1)
}

process.env.GITHUB_COMMIT_MESSAGE = `release v${version}`

console.log(`Yayin: v${version} → GitHub (Actions kurulum dosyasi + otomatik guncelleme)`)

const result = spawnSync('node', ['scripts/github-sync.mjs'], {
  cwd: root,
  stdio: 'inherit',
  env: { ...process.env },
})

process.exit(result.status === null ? 1 : result.status)