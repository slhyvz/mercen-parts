const { app, BrowserWindow, ipcMain, session } = require('electron')
const { autoUpdater } = require('electron-updater')
const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')

if (process.platform === 'win32') {
  app.setAppUserModelId('com.mercen.parts')
}

const DEV_URL = process.env.VITE_DEV_SERVER_URL || 'http://127.0.0.1:5173'
const STATIC_PORT = Number(process.env.MERCEN_STATIC_PORT) || 17654

/** @type {string | null} */
let loadedExtensionId = null
/** @type {import('http').Server | null} */
let staticServer = null

function extensionPath() {
  if (app.isPackaged) {
    return path.join(process.resourcesPath, 'extension')
  }
  return path.join(__dirname, '..', 'extension')
}

function distPath() {
  return path.join(__dirname, '..', 'dist')
}

function contentType(filePath) {
  const ext = path.extname(filePath).toLowerCase()
  const map = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.woff2': 'font/woff2',
  }
  return map[ext] || 'application/octet-stream'
}

function startStaticServer(root) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      try {
        const urlPath = decodeURIComponent((req.url || '/').split('?')[0])
        let filePath = path.join(root, urlPath === '/' ? 'index.html' : urlPath)
        if (!filePath.startsWith(root)) {
          res.writeHead(403)
          res.end()
          return
        }
        if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
          filePath = path.join(root, 'index.html')
        }
        const data = fs.readFileSync(filePath)
        res.writeHead(200, { 'Content-Type': contentType(filePath) })
        res.end(data)
      } catch {
        res.writeHead(500)
        res.end()
      }
    })
    server.on('error', reject)
    server.listen(STATIC_PORT, '127.0.0.1', () => resolve(server))
  })
}

async function loadPartSouqExtension() {
  const extDir = extensionPath()
  if (!fs.existsSync(extDir)) {
    console.warn('Extension klasoru bulunamadi:', extDir)
    return
  }
  try {
    const ext = await session.defaultSession.loadExtension(extDir, {
      allowFileAccess: true,
    })
    loadedExtensionId = ext.id
    console.log('PartSouq eklentisi yuklendi, id:', loadedExtensionId)
  } catch (err) {
    console.error('Eklenti yuklenemedi:', err)
  }
}

/** @type {BrowserWindow | null} */
let mainWindow = null

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1024,
    minHeight: 640,
    show: false,
    frame: false,
    backgroundColor: '#0f1419',
    icon: path.join(__dirname, '..', 'build', 'icon.ico'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    },
  })

  mainWindow.once('ready-to-show', () => mainWindow?.show())

  if (app.isPackaged) {
    const url = `http://127.0.0.1:${STATIC_PORT}/`
    void mainWindow.loadURL(url)
  } else {
    void mainWindow.loadURL(DEV_URL)
  }

  mainWindow.on('closed', () => {
    mainWindow = null
  })
}

ipcMain.handle('get-extension-id', () => loadedExtensionId)

ipcMain.handle('extension-request', async (_event, request) => {
  if (!loadedExtensionId || !mainWindow) {
    return { ok: false, error: 'Gomulu eklenti hazir degil' }
  }
  const id = loadedExtensionId
  const payload = { source: 'mercen-parts-app', request }
  const code = `(function() {
    return new Promise((resolve) => {
      const rt = window.chrome && window.chrome.runtime;
      if (!rt || !rt.sendMessage) {
        resolve({ ok: false, error: 'chrome.runtime kullanilamiyor' });
        return;
      }
      rt.sendMessage(${JSON.stringify(id)}, ${JSON.stringify(payload)}, (res) => {
        if (rt.lastError) resolve({ ok: false, error: rt.lastError.message || 'Eklenti hatasi' });
        else resolve(res || { ok: false, error: 'Bos yanit' });
      });
    });
  })()`
  try {
    return await mainWindow.webContents.executeJavaScript(code, true)
  } catch (err) {
    return { ok: false, error: String(err?.message ?? err) }
  }
})
ipcMain.on('window-minimize', () => mainWindow?.minimize())
ipcMain.on('window-maximize', () => {
  if (!mainWindow) return
  if (mainWindow.isMaximized()) mainWindow.unmaximize()
  else mainWindow.maximize()
})
ipcMain.on('window-close', () => mainWindow?.close())

function setupAutoUpdate() {
  if (!app.isPackaged) return

  autoUpdater.autoDownload = true
  autoUpdater.autoInstallOnAppQuit = true

  autoUpdater.on('update-downloaded', () => {
    autoUpdater.quitAndInstall(false, true)
  })

  autoUpdater.on('error', (err) => {
    console.error('Guncelleme hatasi:', err)
  })

  void autoUpdater.checkForUpdatesAndNotify()
  setInterval(() => {
    void autoUpdater.checkForUpdatesAndNotify()
  }, 4 * 60 * 60 * 1000)
}

app.whenReady().then(async () => {
  if (app.isPackaged) {
    staticServer = await startStaticServer(distPath())
  }
  await loadPartSouqExtension()
  createWindow()
  setupAutoUpdate()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})

app.on('before-quit', () => {
  if (staticServer) staticServer.close()
})