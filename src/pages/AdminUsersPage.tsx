import { ArrowLeft, Check, Loader2, UserCog, X } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { UserProfile } from '../types/profile'
import { useAuth } from '../contexts/AuthContext'

type AdminUsersPageProps = {
  onBack: () => void
}

export function AdminUsersPage({ onBack }: AdminUsersPageProps) {
  const { refreshProfile } = useAuth()
  const [users, setUsers] = useState<UserProfile[]>([])
  const [loading, setLoading] = useState(true)
  const [busyId, setBusyId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async () => {
    if (!supabase) return
    setLoading(true)
    setError(null)
    const { data, error: qErr } = await supabase
      .from('profiles')
      .select('id, email, display_name, role, approved, created_at')
      .order('created_at', { ascending: false })
    if (qErr) setError(qErr.message)
    else setUsers((data ?? []) as UserProfile[])
    setLoading(false)
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  const setApproved = async (user: UserProfile, approved: boolean) => {
    if (!supabase) return
    setBusyId(user.id)
    const { error: uErr } = await supabase
      .from('profiles')
      .update({ approved })
      .eq('id', user.id)
    if (uErr) setError(uErr.message)
    else await load()
    setBusyId(null)
  }

  const pending = users.filter((u) => !u.approved)

  return (
    <div className="flex h-full flex-col bg-mercen-bg">
      <div className="border-b border-mercen-border bg-mercen-surface px-4 py-3">
        <button
          type="button"
          className="btn-ghost mb-2 inline-flex items-center gap-1 py-1 text-xs"
          onClick={onBack}
        >
          <ArrowLeft className="h-4 w-4" />
          Uygulamaya dön
        </button>
        <h1 className="flex items-center gap-2 text-sm font-semibold text-mercen-ink">
          <UserCog className="h-4 w-4 text-mercen-accent" />
          Kullanıcı yönetimi
          <span className="font-normal text-mercen-sub">({pending.length} bekleyen)</span>
        </h1>
      </div>

      <div className="min-h-0 flex-1 overflow-auto p-4">
        {loading && (
          <div className="flex justify-center py-12">
            <Loader2 className="h-6 w-6 animate-spin text-mercen-sub" />
          </div>
        )}
        {error && (
          <p className="mb-3 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">{error}</p>
        )}
        {!loading && (
          <table className="parts-table w-full border border-mercen-border bg-mercen-surface">
            <thead>
              <tr>
                <th>E-posta</th>
                <th>Ad</th>
                <th>Rol</th>
                <th>Durum</th>
                <th className="border-r-0">İşlem</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="text-xs">{u.email}</td>
                  <td className="text-xs">{u.display_name || '—'}</td>
                  <td className="text-xs uppercase">{u.role}</td>
                  <td className="text-xs">{u.approved ? 'Onaylı' : 'Bekliyor'}</td>
                  <td className="border-r-0">
                    {!u.approved && (
                      <button
                        type="button"
                        className="btn-primary mr-1 px-2 py-1 text-[10px]"
                        disabled={busyId === u.id}
                        onClick={() => setApproved(u, true)}
                      >
                        {busyId === u.id ? (
                          <Loader2 className="h-3 w-3 animate-spin" />
                        ) : (
                          <>
                            <Check className="mr-0.5 inline h-3 w-3" />
                            Onayla
                          </>
                        )}
                      </button>
                    )}
                    {u.approved && u.role !== 'admin' && (
                      <button
                        type="button"
                        className="btn-ghost px-2 py-1 text-[10px]"
                        disabled={busyId === u.id}
                        onClick={() => setApproved(u, false)}
                      >
                        <X className="mr-0.5 inline h-3 w-3" />
                        Askıya al
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <button type="button" className="btn-ghost mt-4 text-xs" onClick={() => refreshProfile()}>
          Profilimi yenile
        </button>
      </div>
    </div>
  )
}