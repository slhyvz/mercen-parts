import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { Session, User } from '@supabase/supabase-js'
import { supabase, supabaseConfigured } from '../lib/supabase'
import type { UserProfile } from '../types/profile'

type AuthContextValue = {
  configured: boolean
  loading: boolean
  session: Session | null
  user: User | null
  profile: UserProfile | null
  isAdmin: boolean
  isApproved: boolean
  signIn: (email: string, password: string) => Promise<{ error?: string }>
  signUp: (
    email: string,
    password: string,
    displayName: string,
  ) => Promise<{ error?: string; needsConfirmation?: boolean }>
  signOut: () => Promise<void>
  refreshProfile: () => Promise<void>
  profileError: string | null
}

const AuthContext = createContext<AuthContextValue | null>(null)

async function fetchProfile(
  userId: string,
): Promise<{ profile: UserProfile | null; error: string | null }> {
  if (!supabase) return { profile: null, error: 'Supabase yapılandırılmadı' }
  const { data, error } = await supabase
    .from('profiles')
    .select('id, email, display_name, role, approved, created_at')
    .eq('id', userId)
    .maybeSingle()
  if (error) return { profile: null, error: error.message }
  if (!data) return { profile: null, error: 'profiles kaydı bulunamadı' }
  return { profile: data as UserProfile, error: null }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(supabaseConfigured)
  const [session, setSession] = useState<Session | null>(null)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [profileError, setProfileError] = useState<string | null>(null)

  const refreshProfile = useCallback(async () => {
    if (!supabase || !session?.user) {
      setProfile(null)
      setProfileError(null)
      return
    }
    const { profile: p, error } = await fetchProfile(session.user.id)
    setProfile(p)
    setProfileError(error)
  }, [session?.user])

  useEffect(() => {
    if (!supabase) {
      setLoading(false)
      return
    }

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })

    const { data: sub } = supabase.auth.onAuthStateChange((_event, next) => {
      setSession(next)
    })

    return () => sub.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!session?.user) {
      setProfile(null)
      return
    }
    void refreshProfile()
  }, [session?.user?.id, refreshProfile])

  const signIn = useCallback(async (email: string, password: string) => {
    if (!supabase) return { error: 'Supabase yapılandırılmadı' }
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) return { error: error.message }
    if (data.user) {
      const { profile: p, error: pErr } = await fetchProfile(data.user.id)
      setProfile(p)
      setProfileError(pErr)
    }
    return {}
  }, [])

  const signUp = useCallback(
    async (email: string, password: string, displayName: string) => {
      if (!supabase) return { error: 'Supabase yapılandırılmadı' }
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { display_name: displayName.trim() } },
      })
      if (error) return { error: error.message }
      if (data.session) return {}
      return { needsConfirmation: true }
    },
    [],
  )

  const signOut = useCallback(async () => {
    if (supabase) await supabase.auth.signOut()
    setProfile(null)
  }, [])

  const isAdmin = profile?.role === 'admin' && profile.approved
  const isApproved = Boolean(profile?.approved)

  const value = useMemo(
    () => ({
      configured: supabaseConfigured,
      loading,
      session,
      user: session?.user ?? null,
      profile,
      isAdmin,
      isApproved,
      signIn,
      signUp,
      signOut,
      refreshProfile,
      profileError,
    }),
    [
      loading,
      session,
      profile,
      isAdmin,
      isApproved,
      signIn,
      signUp,
      signOut,
      refreshProfile,
      profileError,
    ],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth AuthProvider içinde kullanılmalı')
  return ctx
}