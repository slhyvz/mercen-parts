# Yayın ve güncelleme (kısa)

## Her yeni sürüm

1. `package.json` içinde **`version`** artır (ör. `0.1.0` → `0.1.1`).
2. Terminal:

```powershell
npm run deploy:github
```

3. GitHub → **Actions** bitince → **Releases** → `.exe` indirme linki hazır.

Kurulu program açılışta ve saatte bir **yeni sürümü kontrol eder**; indirip kurar (electron-updater).

## Tek seferlik ayar

- `.env.github` → `GITHUB_TOKEN` (classic: **repo** + **workflow**), `GITHUB_REPO=slhyvz/mercen-parts`
- Repo **Secrets (Actions):** `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`
- **Pages:** Source = **GitHub Actions**

## İlk kurulum (kullanıcı)

https://github.com/slhyvz/mercen-parts/releases → son **Mercen Parts Setup** dosyası.

Geliştirici yerel masaüstü: `npm run electron:dev`