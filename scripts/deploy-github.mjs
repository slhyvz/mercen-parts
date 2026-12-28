/**
 * 1) Kod push  2) Temiz derleme  3) GitHub Release
 * Once package.json version artir ve kaydet.
 */
import { readFileSync, existsSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import fs from 'node:fs'
import git from 'isomorphic-git'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')

function loadEnvFile(filename) {
  const filePath = path.join(root, filename)
  if (!existsSync(filePath)) return
  for (const line of readFileSync(filePath, 'utf8').split('\n')) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const eq = trimmed.indexOf('=')
    if (eq === -1) continue
    const key = trimmed.slice(0, eq).trim()
    const val = trimmed.slice(eq + 1).trim()
    if (key && process.env[key] === undefined) process.env[key] = val
  }
}

loadEnvFile('.env.github')
loadEnvFile('.env')

const version = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8')).version

if (!/^\d+\.\d+\.\d+/.test(version)) {
  console.error('package.json version gecersiz:', version)
  process.exit(1)
}

if (!process.env.GITHUB_TOKEN) {
  console.error('.env.github icinde GITHUB_TOKEN gerekli')
  process.exit(1)
}

function run(label, command, args, extraEnv = {}) {
  console.log('\n---', label, '---')
  const result = spawnSync(command, args, {
    cwd: root,
    stdio: 'inherit',
    shell: process.platform === 'win32',
    env: {
      ...process.env,
      ...extraEnv,
      GITHUB_COMMIT_MESSAGE: `release v${version}`,
    },
  })
  if (result.status !== 0) {
    console.error(label, 'basarisiz')
    process.exit(result.status === null ? 1 : result.status)
  }
}

function assertBuiltInstaller() {
  const releaseDir = path.join(root, 'release')
  if (!existsSync(releaseDir)) {
    console.error('release/ yok')
    process.exit(1)
  }
  const installers = readdirSync(releaseDir).filter(
    (n) => n.endsWith('.exe') && !n.includes('uninstaller'),
  )
  const built = installers.find((n) => n.includes(version))
  if (!built) {
    console.error(
      `Beklenen surum ${version}, release/ icinde: ${installers.join(', ') || '(bos)'}`,
    )
    process.exit(1)
  }
  console.log('Dogru kurulum dosyasi:', built)
}

console.log(`Mercen Parts v${version} — yerel yayin (GitHub Release)`)

async function dropOldCiWorkflow() {
  const old = '.github/workflows/release-deploy.yml'
  try {
    await git.remove({ fs, dir: root, filepath: old })
    console.log('Eski Actions workflow silindi:', old)
  } catch {
    /* zaten yok */
  }
}

await dropOldCiWorkflow()

run('GitHub push', 'node', ['scripts/github-sync.mjs'])

run('Windows kurulum (temiz derleme)', 'npm', ['run', 'electron:pack'], {
  ELECTRON_BUILD: '1',
  CSC_IDENTITY_AUTO_DISCOVERY: 'false',
})

assertBuiltInstaller()

run('GitHub Release yukleme', 'node', ['scripts/publish-release-github.mjs'])

console.log('\nTamam. Indirme:', `https://github.com/slhyvz/mercen-parts/releases/tag/v${version}`)