import type { CSSProperties } from 'react'
import { LogOut, Minus, Moon, Square, Sun, UserCog, X } from 'lucide-react'
import { MercenLogo } from './MercenLogo'
import { useAuth } from '../contexts/AuthContext'

type TitleBarProps = {
  theme: 'light' | 'dark'
  onToggleTheme: () => void
  onOpenAdmin?: () => void
}

function useIsElectron() {
  return (
    Boolean(window.electronAPI?.isElectron) ||
    /Electron/i.test(navigator.userAgent)
  )
}

export function TitleBar({ theme, onToggleTheme, onOpenAdmin }: TitleBarProps) {
  const { profile, signOut } = useAuth()
  const isElectron = useIsElectron()
  const win = window.electronAPI
  const dragStyle: CSSProperties | undefined = isElectron
    ? ({ WebkitAppRegion: 'drag' } as CSSProperties)
    : undefined
  const noDragStyle: CSSProperties | undefined = isElectron
    ? ({ WebkitAppRegion: 'no-drag' } as CSSProperties)
    : undefined

  return (
    <header
      className="title-bar-gradient flex h-11 shrink-0 items-center justify-between px-3 text-white select-none"
      style={dragStyle}
    >
      <div className="flex min-w-0 items-center gap-2" style={noDragStyle}>
        <MercenLogo size={22} />
        <span className="text-[13px] font-semibold tracking-tight">Mercen Parts</span>
      </div>
      <div className="flex shrink-0 items-center gap-0.5" style={noDragStyle}>
        {profile?.email && (
          <span className="mr-1 hidden max-w-[140px] truncate text-[10px] text-white/80 sm:inline">
            {profile.email}
          </span>
        )}
        {onOpenAdmin && (
          <button
            type="button"
            className="flex h-7 items-center gap-1 rounded-md px-2 text-[11px] font-medium hover:bg-white/15"
            onClick={onOpenAdmin}
            title="Kullanıcı yönetimi"
          >
            <UserCog className="h-3.5 w-3.5" />
            Admin
          </button>
        )}
        <button
          type="button"
          className="flex h-7 w-8 items-center justify-center rounded-md hover:bg-white/15"
          onClick={() => void signOut()}
          title="Çıkış"
          aria-label="Çıkış"
        >
          <LogOut className="h-4 w-4" strokeWidth={2} />
        </button>
        <button
          type="button"
          className="flex h-7 w-8 items-center justify-center rounded-md hover:bg-white/15"
          onClick={onToggleTheme}
          title={theme === 'light' ? 'Koyu tema' : 'Açık tema'}
          aria-label="Tema değiştir"
        >
          {theme === 'light' ? (
            <Moon className="h-4 w-4" strokeWidth={2} />
          ) : (
            <Sun className="h-4 w-4" strokeWidth={2} />
          )}
        </button>
        {isElectron && (
          <div className="ml-1 flex items-center border-l border-white/20 pl-1">
            <button
              type="button"
              className="flex h-8 w-9 items-center justify-center rounded-md hover:bg-white/15"
              aria-label="Simge durumuna küçült"
              onClick={() => win?.minimizeWindow()}
            >
              <Minus className="h-4 w-4" strokeWidth={2} />
            </button>
            <button
              type="button"
              className="flex h-8 w-9 items-center justify-center rounded-md hover:bg-white/15"
              aria-label="Ekranı büyüt"
              onClick={() => win?.maximizeWindow()}
            >
              <Square className="h-3.5 w-3.5" strokeWidth={2} />
            </button>
            <button
              type="button"
              className="flex h-8 w-9 items-center justify-center rounded-md hover:bg-red-500/85"
              aria-label="Kapat"
              onClick={() => win?.closeWindow()}
            >
              <X className="h-4 w-4" strokeWidth={2} />
            </button>
          </div>
        )}
      </div>
    </header>
  )
}