import { app, BrowserWindow, ipcMain, shell, clipboard } from 'electron';
import { validateLicense } from '../license/validate';
import { cancelExtensionJobsForOem } from '../extension-bridge/server';
import { cancelOemSearch, searchOemAcrossSuppliers } from '../scrapers/search-oem';
import { getDeviceInfo } from '../license/device-info';
import { getSystemProfile } from '../license/system-profile';
import { getMachineHwid } from '../license/hwid';
import { getSupplierTabStatuses } from '../suppliers/supplier-tab-statuses';
import { enqueueFocusSupplierTab, getChromeExtensionPath, getExtensionBridgeStatus, supplierHasChromeTab, } from '../extension-bridge/server';
import { SUPPLIER_PORTAL_URLS } from '../../shared/supplier-portal-urls';
import { chromeWindowHintsForSupplier, focusChromeBrowserWindow, } from '../platform/focus-chrome-win';
function windowFromEvent(event) {
    return BrowserWindow.fromWebContents(event.sender);
}
export function registerIpcHandlers() {
    ipcMain.handle('window-minimize', (event) => {
        windowFromEvent(event)?.minimize();
    });
    ipcMain.handle('window-maximize-toggle', (event) => {
        const win = windowFromEvent(event);
        if (!win)
            return false;
        if (win.isMaximized())
            win.unmaximize();
        else
            win.maximize();
        return win.isMaximized();
    });
    ipcMain.handle('window-close', (event) => {
        windowFromEvent(event)?.close();
    });
    ipcMain.handle('window-is-maximized', (event) => {
        return windowFromEvent(event)?.isMaximized() ?? false;
    });
    ipcMain.handle('window-set-auth-layout', (event) => {
        const win = windowFromEvent(event);
        if (!win)
            return;
        if (win.isMaximized())
            win.unmaximize();
        win.setMinimumSize(400, 520);
        const [w, h] = win.getSize();
        if (w !== 440 || h !== 620) {
            win.setSize(440, 620, true);
        }
    });
    ipcMain.handle('window-set-app-layout', (event) => {
        const win = windowFromEvent(event);
        if (!win)
            return;
        win.setMinimumSize(1024, 700);
        if (!win.isMaximized())
            win.maximize();
    });
    ipcMain.handle('get-hwid', () => getMachineHwid());
    ipcMain.handle('get-device-info', () => getDeviceInfo());
    ipcMain.handle('get-system-profile', () => getSystemProfile());
    ipcMain.handle('get-app-version', () => app.getVersion());
    ipcMain.handle('get-extension-bridge-status', () => {
        const s = getExtensionBridgeStatus();
        return {
            extensionConnected: s.extensionConnected,
            extensionVersion: s.extensionVersion,
        };
    });
    ipcMain.handle('validate-license', async (_event, payload) => {
        return validateLicense(payload.userId, payload.accessToken, payload.refreshToken);
    });
    ipcMain.handle('get-himka-tab-status', async () => {
        const all = await getSupplierTabStatuses();
        return all.himka;
    });
    ipcMain.handle('get-supplier-tab-statuses', async () => getSupplierTabStatuses());
    ipcMain.handle('get-chrome-extension-path', () => getChromeExtensionPath());
    ipcMain.handle('open-chrome-extension-folder', async () => {
        const folder = getChromeExtensionPath();
        await shell.openPath(folder);
        clipboard.writeText(folder);
        return folder;
    });
    ipcMain.handle('open-supplier-portal', async (event, id) => {
        const url = SUPPLIER_PORTAL_URLS[id];
        if (!url)
            return { ok: false, error: 'Bilinmeyen tedarikçi.' };
        const bridgeId = id;
        const chromeHints = chromeWindowHintsForSupplier(bridgeId);
        const mercenWin = windowFromEvent(event);
        const raiseChrome = () => void focusChromeBrowserWindow(chromeHints);
        if (supplierHasChromeTab(bridgeId)) {
            mercenWin?.blur();
            raiseChrome();
            enqueueFocusSupplierTab(bridgeId);
            setTimeout(raiseChrome, 320);
            setTimeout(raiseChrome, 700);
            return { ok: true, focusedExisting: true };
        }
        await shell.openExternal(url);
        setTimeout(raiseChrome, 450);
        return { ok: true, focusedExisting: false };
    });
    ipcMain.handle('open-all-supplier-portals', async () => {
        const urls = Object.values(SUPPLIER_PORTAL_URLS);
        for (const url of urls) {
            await shell.openExternal(url);
            await new Promise((resolve) => setTimeout(resolve, 120));
        }
        return { ok: true, count: urls.length };
    });
    ipcMain.handle('search-oem', async (event, payload) => {
        const trimmed = typeof payload === 'string' ? payload.trim() : (payload.oemNumber ?? '').trim();
        const searchId = typeof payload === 'string' ? undefined : payload.searchId;
        if (!trimmed) {
            return { ok: false, error: 'OEM numarası boş olamaz.' };
        }
        try {
            const { rows, cancelled } = await searchOemAcrossSuppliers(trimmed, {
                searchId,
                onProgress: searchId
                    ? (partial) => {
                        if (!event.sender.isDestroyed()) {
                            event.sender.send('search-oem-progress', { searchId, results: partial });
                        }
                    }
                    : undefined,
            });
            return { ok: true, data: rows, cancelled };
        }
        catch (err) {
            const message = err instanceof Error ? err.message : 'OEM araması başarısız.';
            return { ok: false, error: message };
        }
    });
    ipcMain.handle('cancel-search-oem', (_event, payload) => {
        const searchId = payload?.searchId;
        const oem = typeof payload?.oem === 'string' ? payload.oem.trim() : '';
        if (!searchId || typeof searchId !== 'string') {
            if (oem) {
                cancelExtensionJobsForOem(oem);
                return { ok: true };
            }
            return { ok: false };
        }
        return { ok: cancelOemSearch(searchId, oem || undefined) };
    });
}
