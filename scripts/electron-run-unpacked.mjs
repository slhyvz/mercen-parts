/**
 * Kurulum .exe olmadan paketlenmis win-unpacked klasorunu calistirir.
 * Once: npm run electron:pack
 */
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const exe = path.join(root, 'release', 'win-unpacked', 'Mercen Parts.exe')

if (!fs.existsSync(exe)) {
  console.error('Bulunamadi:', exe)
  console.error('Once yerel kurulum paketi olusturun: npm run electron:pack')
  process.exit(1)
}

console.log('Gomulu eklenti + dist ile test (kurulu sürüm gibi):', exe)
const child = spawn(exe, [], {
  cwd: path.dirname(exe),
  stdio: 'inherit',
  shell: false,
})
child.on('exit', (code) => process.exit(code ?? 0))