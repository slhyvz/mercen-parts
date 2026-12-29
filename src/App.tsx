import { Loader2 } from 'lucide-react'
import { useState } from 'react'
import { UpdateBanner } from './components/UpdateBanner'
import { useAuth } from './contexts/AuthContext'
import MercenPartsApp from './MercenPartsApp'
import { AdminUsersPage } from './pages/AdminUsersPage'
import { AuthPage } from './pages/AuthPage'
import { PendingApprovalPage } from './pages/PendingApprovalPage'
import { SupabaseSetupPage } from './pages/SupabaseSetupPage'

export default function App() {
  const { configured, loading, session, isApproved, isAdmin } = useAuth()
  const [adminOpen, setAdminOpen] = useState(false)

  let page = (
    <MercenPartsApp onOpenAdmin={isAdmin ? () => setAdminOpen(true) : undefined} />
  )

  if (!configured) {
    page = <SupabaseSetupPage />
  } else if (loading) {
    page = (
      <div className="flex h-full items-center justify-center bg-mercen-bg">
        <Loader2 className="h-8 w-8 animate-spin text-mercen-sub" />
      </div>
    )
  } else if (!session) {
    page = <AuthPage />
  } else if (!isApproved) {
    page = <PendingApprovalPage />
  } else if (isAdmin && adminOpen) {
    page = <AdminUsersPage onBack={() => setAdminOpen(false)} />
  }

  return (
    <>
      <UpdateBanner />
      {page}
    </>
  )
}