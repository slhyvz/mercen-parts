import { Loader2 } from 'lucide-react'
import { useState } from 'react'
import { MercenLogo } from '../components/MercenLogo'
import { useAuth } from '../contexts/AuthContext'

type Mode = 'login' | 'register'

export function AuthPage() {
  const { signIn, signUp } = useAuth()
  const [mode, setMode] = useState<Mode>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [displayName, setDisplayName] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setMessage(null)
    setLoading(true)
    try {
      if (mode === 'login') {
        const res = await signIn(email.trim(), password)
        if (res.error) setError(res.error)
      } else {
        const res = await signUp(email.trim(), password, displayName)
        if (res.error) setError(res.error)
        else if (res.needsConfirmation) {
          setMessage('Kayıt alındı. E-posta doğrulamasından sonra admin onayı bekleyin.')
        } else {
          setMessage('Kayıt tamamlandı. Admin onayından sonra giriş yapabilirsiniz.')
        }
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-full items-center justify-center bg-mercen-bg p-4">
      <div className="glass-panel w-full max-w-md p-6">
        <div className="mb-6 flex items-center gap-3">
          <MercenLogo size={40} />
          <div>
            <h1 className="text-lg font-semibold text-mercen-ink">Mercen Parts</h1>
            <p className="text-xs text-mercen-sub">Mercen ekosistem girişi</p>
          </div>
        </div>

        <div className="mb-4 flex rounded-lg bg-mercen-muted/80 p-0.5">
          {(['login', 'register'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`flex-1 rounded-md py-2 text-sm font-semibold transition ${
                mode === m
                  ? 'bg-mercen-surface text-mercen-accent shadow-sm'
                  : 'text-mercen-sub'
              }`}
            >
              {m === 'login' ? 'Giriş' : 'Kayıt ol'}
            </button>
          ))}
        </div>

        <form onSubmit={submit} className="space-y-3">
          {mode === 'register' && (
            <input
              className="glass-input w-full text-sm"
              placeholder="Ad Soyad"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              required
            />
          )}
          <input
            type="email"
            className="glass-input w-full text-sm"
            placeholder="E-posta"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />
          <input
            type="password"
            className="glass-input w-full text-sm"
            placeholder="Şifre"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
          />

          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700 dark:bg-red-950/40 dark:text-red-200">
              {error}
            </p>
          )}
          {message && (
            <p className="rounded-lg bg-emerald-50 px-3 py-2 text-xs text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200">
              {message}
            </p>
          )}

          <button type="submit" className="btn-primary w-full py-2.5" disabled={loading}>
            {loading ? (
              <Loader2 className="mx-auto h-4 w-4 animate-spin" />
            ) : mode === 'login' ? (
              'Giriş yap'
            ) : (
              'Kayıt ol'
            )}
          </button>
        </form>

        <p className="mt-4 text-center text-[11px] text-mercen-sub">
          Yeni hesaplar yalnızca admin onayından sonra aktifleşir.
        </p>
      </div>
    </div>
  )
}