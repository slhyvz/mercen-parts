import { Clock, LogOut } from 'lucide-react'
import { MercenLogo } from '../components/MercenLogo'
import { useAuth } from '../contexts/AuthContext'

export function PendingApprovalPage() {
  const { profile, signOut, refreshProfile } = useAuth()

  return (
    <div className="flex min-h-full items-center justify-center bg-mercen-bg p-4">
      <div className="glass-panel w-full max-w-md p-6 text-center">
        <MercenLogo size={48} className="mx-auto" />
        <h1 className="mt-4 text-lg font-semibold text-mercen-ink">Onay bekleniyor</h1>
        <p className="mt-2 text-sm text-mercen-sub">
          <span className="font-medium text-mercen-ink">{profile?.email}</span> hesabı
          admin tarafından henüz onaylanmadı. Onaylandığında Mercen Parts açılacak.
        </p>
        <div className="mt-6 flex flex-col gap-2">
          <button type="button" className="btn-primary py-2" onClick={() => refreshProfile()}>
            <Clock className="mr-2 inline h-4 w-4" />
            Durumu yenile
          </button>
          <button type="button" className="btn-ghost py-2" onClick={() => signOut()}>
            <LogOut className="mr-2 inline h-4 w-4" />
            Çıkış yap
          </button>
        </div>
      </div>
    </div>
  )
}