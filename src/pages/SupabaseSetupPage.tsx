export function SupabaseSetupPage() {
  return (
    <div className="flex min-h-full items-center justify-center bg-mercen-bg p-6">
      <div className="glass-panel max-w-lg p-6 text-sm text-mercen-ink">
        <h1 className="text-lg font-semibold">Supabase bağlantısı gerekli</h1>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-mercen-sub">
          <li>
            <a className="text-mercen-accent underline" href="https://supabase.com" target="_blank" rel="noreferrer">
              supabase.com
            </a>{' '}
            üzerinde proje oluşturun.
          </li>
          <li>
            SQL Editor&apos;da <code className="text-mercen-ink">supabase/schema.sql</code> dosyasını çalıştırın.
          </li>
          <li>
            Proje kökünde <code className="text-mercen-ink">.env</code> oluşturun (
            <code>.env.example</code> şablonu).
          </li>
          <li>
            <code>VITE_SUPABASE_URL</code> ve <code>VITE_SUPABASE_ANON_KEY</code> değerlerini ekleyip dev
            sunucusunu yeniden başlatın.
          </li>
        </ol>
      </div>
    </div>
  )
}