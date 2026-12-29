/**
 * electron-builder sonrasi GitHub Release + asset yukleme (token: classic repo)
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const releaseDir = path.join(root, 'release')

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

const token = process.env.GITHUB_TOKEN
const repoFull = process.env.GITHUB_REPO || 'slhyvz/mercen-parts'

if (!token) {
  console.error('GITHUB_TOKEN (.env.github) gerekli')
  process.exit(1)
}

const [owner, repo] = repoFull.split('/')
const version = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8')).version
const tag = `v${version}`

function releaseFiles() {
  if (!existsSync(releaseDir)) {
    throw new Error('release/ klasoru yok — once electron:pack calissin')
  }
  const names = readdirSync(releaseDir)
  const installers = names.filter(
    (n) => n.endsWith('.exe') && !n.includes('uninstaller') && !n.startsWith('__'),
  )

  const setup =
    installers.find((n) => n.includes(version)) ??
    installers.find((n) => n.replace(/\D/g, '').includes(version.replace(/\./g, '')))

  if (!setup) {
    throw new Error(
      `Surum ${version} ile eslesen .exe yok (release/: ${installers.join(', ') || 'bos'}). ` +
        'npm run deploy:github ile yeniden derleyin.',
    )
  }
  if (!setup.includes(version)) {
    throw new Error(
      `Yanlis kurulum dosyasi: ${setup} (package.json ${version}). ` +
        'release/ temizlenip yeniden electron:pack calistirilmali.',
    )
  }

  const yml = names.find((n) => n === 'latest.yml')
  const blockmap = names.find((n) => n === `${setup}.blockmap`)
  if (!yml) {
    throw new Error('latest.yml yok — electron-builder NSIS ciktisini kontrol edin.')
  }
  if (!blockmap) {
    throw new Error(
      `${setup}.blockmap yok — diferansiyel guncelleme icin blockmap gerekli.`,
    )
  }
  return { setup, yml, blockmap }
}

async function gh(method, apiPath, body) {
  const res = await fetch(`https://api.github.com${apiPath}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      ...(body && !(body instanceof Buffer)
        ? { 'Content-Type': 'application/json' }
        : {}),
    },
    body:
      body instanceof Buffer ? body : body !== undefined ? JSON.stringify(body) : undefined,
  })
  if (!res.ok) {
    const text = await res.text()
    throw new Error(`${method} ${apiPath} → ${res.status}: ${text.slice(0, 500)}`)
  }
  return res.status === 204 ? null : res.json()
}

async function findExistingRelease() {
  try {
    return await gh('GET', `/repos/${owner}/${repo}/releases/tags/${tag}`)
  } catch {
    return null
  }
}

async function uploadAsset(uploadUrl, filePath, label) {
  const data = readFileSync(filePath)
  const name = path.basename(filePath)
  const url = uploadUrl.replace(/\{\?.*\}$/, `?name=${encodeURIComponent(name)}`)
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'Content-Type': 'application/octet-stream',
      'Content-Length': String(data.length),
    },
    body: data,
  })
  if (!res.ok) {
    throw new Error(`Asset yukleme ${label}: ${res.status} ${await res.text()}`)
  }
  console.log('  +', name)
}

async function main() {
  const { setup, yml, blockmap } = releaseFiles()
  const setupPath = path.join(releaseDir, setup)

  let rel = await findExistingRelease()
  if (rel) {
    console.log('Mevcut release bulundu, assetler guncelleniyor:', tag)
    for (const a of rel.assets ?? []) {
      await gh('DELETE', `/repos/${owner}/${repo}/releases/assets/${a.id}`)
    }
  } else {
    console.log('Yeni release:', tag)
    rel = await gh('POST', `/repos/${owner}/${repo}/releases`, {
      tag_name: tag,
      target_commitish: 'main',
      name: `Mercen Parts ${tag}`,
      body: `Windows kurulum dosyasi. Kurulu uygulama otomatik guncellenir.`,
      draft: false,
      prerelease: false,
      generate_release_notes: true,
    })
  }

  await uploadAsset(rel.upload_url, setupPath, setup)
  await uploadAsset(rel.upload_url, path.join(releaseDir, yml), 'latest.yml')
  await uploadAsset(rel.upload_url, path.join(releaseDir, blockmap), blockmap)

  console.log('\nIndirme:', `https://github.com/${owner}/${repo}/releases/tag/${tag}`)
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err)
  process.exit(1)
})