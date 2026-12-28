import { Clock, LogOut } from 'lucide-react'
import { MercenLogo } from '../components/MercenLogo'
import { useAuth } from '../contexts/AuthContext'

export function PendingApprovalPage() {
  const { profile, user, signOut, refreshProfile, profileError } = useAuth()

  const email = profile?.email || user?.email || '—'
  const role = profile?.role ?? '—'
  const approved = profile?.approved === true

  return (
    <div className="flex min-h-full items-center justify-center bg-mercen-bg p-4">
      <div className="glass-panel w-full max-w-md p-6 text-center">
        <MercenLogo size={48} className="mx-auto" />
        <h1 className="mt-4 text-lg font-semibold text-mercen-ink">Onay bekleniyor</h1>

        {profile?.role === 'admin' && !approved && (
          <p className="mt-2 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-900 dark:bg-amber-950/40 dark:text-amber-100">
            Admin rolü görünüyor ama <strong>approved</strong> hâlâ kapalı. Supabase SQL Editor’da{' '}
            <code className="text-[11px]">approved = true</code> yapın (fix-admin-bootstrap.sql).
          </p>
        )}

        <p className="mt-2 text-sm text-mercen-sub">
          <span className="font-medium text-mercen-ink">{email}</span> hesabı henüz onaylı değil.
          Onaylandığında Mercen Parts açılacak.
        </p>

        <dl className="mt-3 space-y-1 text-left text-[11px] text-mercen-sub">
          <div className="flex justify-between gap-2">
            <dt>Rol</dt>
            <dd className="font-mono text-mercen-ink">{role}</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt>Onaylı</dt>
            <dd className="font-mono text-mercen-ink">{approved ? 'evet' : 'hayır'}</dd>
          </div>
          {user?.id && (
            <div className="flex justify-between gap-2">
              <dt>Kullanıcı ID</dt>
              <dd className="truncate font-mono text-[10px] text-mercen-ink">{user.id}</dd>
            </div>
          )}
        </dl>

        {profileError && (
          <p className="mt-2 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700 dark:bg-red-950/40 dark:text-red-200">
            {profileError}
          </p>
        )}

        <div className="mt-6 flex flex-col gap-2">
          <button type="button" className="btn-primary py-2" onClick={() => void refreshProfile()}>
            <Clock className="mr-2 inline h-4 w-4" />
            Durumu yenile
          </button>
          <button type="button" className="btn-ghost py-2" onClick={() => void signOut()}>
            <LogOut className="mr-2 inline h-4 w-4" />
            Çıkış yap
          </button>
        </div>
      </div>
    </div>
  )
}