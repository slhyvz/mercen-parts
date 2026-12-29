import { Download, RefreshCw, X } from 'lucide-react'
import { useEffect, useState } from 'react'

type UpdateUiState =
  | { kind: 'hidden' }
  | { kind: 'available'; version: string }
  | { kind: 'downloading'; percent: number; transferred: number; total: number }
  | { kind: 'downloaded'; version: string }
  | { kind: 'error'; message: string }

function formatMb(bytes: number) {
  if (!bytes || bytes < 0) return '0.0'
  return (bytes / (1024 * 1024)).toFixed(1)
}

export function UpdateBanner() {
  const [ui, setUi] = useState<UpdateUiState>({ kind: 'hidden' })
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    const api = window.electronAPI
    if (!api?.isElectron || !api.onUpdateStatus) return

    return api.onUpdateStatus((payload) => {
      if (payload.state === 'available' && payload.version) {
        setDismissed(false)
        setUi({ kind: 'available', version: payload.version })
        return
      }
      if (payload.state === 'downloading') {
        setUi({
          kind: 'downloading',
          percent: payload.percent ?? 0,
          transferred: payload.transferred ?? 0,
          total: payload.total ?? 0,
        })
        return
      }
      if (payload.state === 'downloaded') {
        setUi({ kind: 'downloaded', version: payload.version ?? '' })
        return
      }
      if (payload.state === 'error' && payload.message) {
        setUi({ kind: 'error', message: payload.message })
        return
      }
      if (payload.state === 'idle') {
        setUi({ kind: 'hidden' })
      }
    })
  }, [])

  if (dismissed || ui.kind === 'hidden') return null

  return (
    <div className="pointer-events-none fixed right-3 top-12 z-[80] w-[min(100%-1.5rem,320px)]">
      <div className="pointer-events-auto glass-panel overflow-hidden p-3 shadow-lg">
        <div className="flex items-start gap-2">
          <div className="min-w-0 flex-1">
            {ui.kind === 'available' && (
              <>
                <p className="text-[12px] font-semibold text-mercen-ink">
                  Yeni sürüm mevcut (v{ui.version})
                </p>
                <p className="mt-0.5 text-[10px] text-mercen-sub">
                  Mümkünse yalnızca değişen parçalar indirilir.
                </p>
                <button
                  type="button"
                  className="btn-primary mt-2 h-8 px-3 text-xs"
                  onClick={() => void window.electronAPI?.downloadUpdate()}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Download className="h-3.5 w-3.5" />
                    İndir ve Güncelle
                  </span>
                </button>
              </>
            )}

            {ui.kind === 'downloading' && (
              <>
                <p className="text-[12px] font-semibold text-mercen-ink">Güncelleme indiriliyor</p>
                <p className="mt-0.5 text-[10px] tabular-nums text-mercen-sub">
                  %{ui.percent} · {formatMb(ui.transferred)} / {formatMb(ui.total)} MB
                </p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-mercen-muted">
                  <div
                    className="h-full rounded-full bg-mercen-accent transition-[width]"
                    style={{ width: `${Math.min(100, Math.max(0, ui.percent))}%` }}
                  />
                </div>
              </>
            )}

            {ui.kind === 'downloaded' && (
              <>
                <p className="text-[12px] font-semibold text-mercen-ink">
                  Güncelleme hazır{ui.version ? ` (v${ui.version})` : ''}
                </p>
                <p className="mt-0.5 text-[10px] text-mercen-sub">
                  Kurulum için uygulama yeniden başlatılacak.
                </p>
                <button
                  type="button"
                  className="btn-primary mt-2 h-8 px-3 text-xs"
                  onClick={() => void window.electronAPI?.installUpdate()}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <RefreshCw className="h-3.5 w-3.5" />
                    Yeniden Başlat ve Kur
                  </span>
                </button>
              </>
            )}

            {ui.kind === 'error' && (
              <>
                <p className="text-[12px] font-semibold text-mercen-ink">Güncelleme hatası</p>
                <p className="mt-0.5 text-[10px] text-mercen-sub">{ui.message}</p>
              </>
            )}
          </div>
          {ui.kind !== 'downloading' && (
            <button
              type="button"
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-mercen-sub hover:bg-mercen-muted"
              aria-label="Kapat"
              onClick={() => setDismissed(true)}
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
