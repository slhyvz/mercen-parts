const { autoUpdater } = require('electron-updater')

/** @type {import('electron').BrowserWindow | null} */
let mainWindow = null
/** @type {Record<string, unknown> | null} */
let lastStatus = null

function sendStatus(payload) {
  lastStatus = payload
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.webContents.send('update:status', payload)
  }
}

function attachWindow(win) {
  mainWindow = win
  win.webContents.on('did-finish-load', () => {
    if (lastStatus) {
      win.webContents.send('update:status', lastStatus)
    }
  })
}

function setupAutoUpdate(getWindow) {
  const { app, ipcMain } = require('electron')

  autoUpdater.autoDownload = false
  autoUpdater.autoInstallOnAppQuit = true
  autoUpdater.disableDifferentialDownload = false
  autoUpdater.allowDowngrade = false

  autoUpdater.on('checking-for-update', () => {
    sendStatus({ state: 'checking' })
  })

  autoUpdater.on('update-available', (info) => {
    sendStatus({
      state: 'available',
      version: info?.version ?? '',
    })
  })

  autoUpdater.on('update-not-available', (info) => {
    sendStatus({
      state: 'idle',
      version: info?.version ?? '',
    })
  })

  autoUpdater.on('download-progress', (progress) => {
    sendStatus({
      state: 'downloading',
      percent: Math.round(progress?.percent ?? 0),
      transferred: progress?.transferred ?? 0,
      total: progress?.total ?? 0,
      bytesPerSecond: progress?.bytesPerSecond ?? 0,
    })
  })

  autoUpdater.on('update-downloaded', (info) => {
    sendStatus({
      state: 'downloaded',
      version: info?.version ?? '',
    })
  })

  autoUpdater.on('error', (err) => {
    const message = err instanceof Error ? err.message : String(err)
    console.error('Guncelleme hatasi:', err)
    sendStatus({ state: 'error', message })
  })

  ipcMain.handle('update:download', async () => {
    try {
      await autoUpdater.downloadUpdate()
      return { ok: true }
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err)
      sendStatus({ state: 'error', message })
      return { ok: false, error: message }
    }
  })

  ipcMain.handle('update:install', () => {
    autoUpdater.quitAndInstall(false, true)
    return { ok: true }
  })

  ipcMain.handle('update:check', async () => {
    if (!app.isPackaged) return { ok: false, error: 'Gelistirme modunda guncelleme yok' }
    try {
      await autoUpdater.checkForUpdates()
      return { ok: true }
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err)
      return { ok: false, error: message }
    }
  })

  const win = getWindow()
  if (win) attachWindow(win)

  if (!app.isPackaged) return

  void autoUpdater.checkForUpdates()
  setInterval(() => {
    void autoUpdater.checkForUpdates()
  }, 4 * 60 * 60 * 1000)
}

module.exports = { setupAutoUpdate, attachWindow }
