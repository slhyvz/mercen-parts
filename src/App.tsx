import { Loader2 } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from './contexts/AuthContext'
import MercenPartsApp from './MercenPartsApp'
import { AdminUsersPage } from './pages/AdminUsersPage'
import { AuthPage } from './pages/AuthPage'
import { PendingApprovalPage } from './pages/PendingApprovalPage'
import { SupabaseSetupPage } from './pages/SupabaseSetupPage'

export default function App() {
  const { configured, loading, session, isApproved, isAdmin } = useAuth()
  const [adminOpen, setAdminOpen] = useState(false)

  if (!configured) {
    return <SupabaseSetupPage />
  }

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center bg-mercen-bg">
        <Loader2 className="h-8 w-8 animate-spin text-mercen-sub" />
      </div>
    )
  }

  if (!session) {
    return <AuthPage />
  }

  if (!isApproved) {
    return <PendingApprovalPage />
  }

  if (isAdmin && adminOpen) {
    return <AdminUsersPage onBack={() => setAdminOpen(false)} />
  }

  return (
    <MercenPartsApp onOpenAdmin={isAdmin ? () => setAdminOpen(true) : undefined} />
  )
}