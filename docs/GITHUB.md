# Yayın (Actions yok — hepsi bilgisayarında)

## Her sürüm

1. `package.json` → **`version`** artır.
2. `.env` → Supabase (derleme için; repoya gitmez).
3. `.env.github` → `GITHUB_TOKEN`, `GITHUB_REPO=slhyvz/mercen-parts`

```powershell
npm run deploy:github
```

Bu komut:

- Kodu GitHub’a push eder
- Bilgisayarında `.exe` derler
- **Releases**’e yükler (`v0.1.1` etiketi + indirme linki + otomatik güncelleme dosyaları)

**Actions sekmesine gerek yok.**

## İlk kurulum (kullanıcı)

https://github.com/slhyvz/mercen-parts/releases

Kurulu program açılışta GitHub Releases’te yeni sürüm arar. Güncelleme varsa uygulamada banner görünür; indirme kullanıcı onayıyla başlar. `latest.yml` ve `.exe.blockmap` Release’te olmalıdır.

## Token

Classic: **repo** + **workflow** (workflow yalnızca workflow dosyası push edeceksen; Actions kullanmıyorsan `repo` çoğu zaman yeter).