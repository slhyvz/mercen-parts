/** Logo → kare PNG / ICO (Windows masaüstü + kurulum) */
import { copyFileSync, mkdirSync, existsSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import pngToIco from 'png-to-ico'
import sharp from 'sharp'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const src = path.join(root, 'Logo', 'mpartsLogo.png')
const buildDir = path.join(root, 'build')
const squarePng = path.join(buildDir, 'icon-square.png')

if (!existsSync(src)) {
  console.error('Logo/mpartsLogo.png bulunamadi')
  process.exit(1)
}

mkdirSync(buildDir, { recursive: true })
const extIcons = path.join(root, 'extension', 'icons')
mkdirSync(extIcons, { recursive: true })

await sharp(src)
  .resize(256, 256, { fit: 'contain', background: { r: 15, g: 20, b: 25, alpha: 1 } })
  .png()
  .toFile(squarePng)

copyFileSync(squarePng, path.join(buildDir, 'icon.png'))
copyFileSync(squarePng, path.join(extIcons, 'icon128.png'))
const ico = await pngToIco(squarePng)
writeFileSync(path.join(buildDir, 'icon.ico'), ico)
console.log('build/icon.ico + extension/icons hazir')