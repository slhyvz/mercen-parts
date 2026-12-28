/**
 * Git kurmadan GitHub'a push — GITHUB_TOKEN + GITHUB_REPO gerekir.
 * Bkz. docs/GITHUB.md ve .env.github.example
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import git from 'isomorphic-git'
import http from 'isomorphic-git/http/node'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')

function loadEnvFile(filename) {
  const filePath = path.join(root, filename)
  if (!fs.existsSync(filePath)) return
  for (const line of fs.readFileSync(filePath, 'utf8').split('\n')) {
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
const repo = process.env.GITHUB_REPO
const commitMessage =
  process.env.GITHUB_COMMIT_MESSAGE?.trim() || 'Mercen Parts güncellemesi'

if (!token || !repo) {
  console.error(
    'Eksik ayar: GITHUB_TOKEN ve GITHUB_REPO (ornek: kullanici/mercen-parts)\n' +
      'Proje kökünde .env.github dosyasi olusturun — .env.github.example',
  )
  process.exit(1)
}

if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) {
  console.error('GITHUB_REPO formati: kullanici-adi/repo-adi')
  process.exit(1)
}

const remoteUrl = `https://github.com/${repo}.git`
const onAuth = () => ({ username: 'x-access-token', password: token })

const gitDir = path.join(root, '.git')

async function ensureRepo() {
  if (!fs.existsSync(gitDir)) {
    await git.init({ fs, dir: root, defaultBranch: 'main' })
    console.log('Yerel repo olusturuldu (main).')
  }

  const remotes = await git.listRemotes({ fs, dir: root })
  if (!remotes.some((r) => r.remote === 'origin')) {
    await git.addRemote({ fs, dir: root, remote: 'origin', url: remoteUrl })
    console.log('origin ->', remoteUrl)
  }
}

async function tryPullMerge() {
  try {
    await git.pull({
      fs,
      http,
      dir: root,
      ref: 'main',
      remote: 'origin',
      singleBranch: true,
      author: { name: 'Mercen Parts', email: 'mercen-parts@users.noreply.github.com' },
      onAuth,
    })
    console.log('Uzak main ile birlestirildi.')
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err)
    if (msg.includes('Could not find') || msg.includes('not found')) {
      console.log('Uzakta henuz main yok; ilk push yapilacak.')
      return
    }
    throw err
  }
}

async function hasStagedOrDirty() {
  const matrix = await git.statusMatrix({ fs, dir: root })
  return matrix.some(([_, head, workdir, stage]) => head !== workdir || head !== stage)
}

async function main() {
  await ensureRepo()

  let branch = await git.currentBranch({ fs, dir: root })
  if (!branch) {
    await git.checkout({ fs, dir: root, ref: 'main', force: true })
    branch = 'main'
  }

  await tryPullMerge()

  await git.add({ fs, dir: root, filepath: '.' })

  if (!(await hasStagedOrDirty())) {
    console.log('Commit edilecek degisiklik yok; push deneniyor...')
  } else {
    await git.commit({
      fs,
      dir: root,
      message: commitMessage,
      author: {
        name: 'Mercen Parts',
        email: 'mercen-parts@users.noreply.github.com',
      },
    })
    console.log('Commit:', commitMessage)
  }

  await git.push({
    fs,
    http,
    dir: root,
    remote: 'origin',
    ref: branch,
    onAuth,
  })

  console.log('Push tamam. Actions sekmesinden Release & Deploy isini kontrol edin.')
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err)
  console.error(
    '\nIpucu: GitHub\'da bos repo acin (README eklemeden) veya once uzak README\'yi pull ile alin.',
  )
  process.exit(1)
})