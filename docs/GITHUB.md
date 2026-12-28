# GitHub (Git kurmadan) + otomatik sürüm ve deploy

Web uygulaması **GitHub Pages** üzerinde yayınlanır. Her `main` güncellemesinde (veya manuel tetiklemede) iş akışı:

1. `package.json` içinde **patch** sürümü artırır (`0.1.0` → `0.1.1`)
2. Projeyi derler (`npm run build`)
3. `dist` klasörünü Pages’e yükler
4. Sürüm değişikliğini `[skip ci]` ile geri commit eder (sonsuz döngü olmaz)

Chrome eklentisi (`extension/`) bu akışa dahil değildir; eklentiyi yerelde `chrome://extensions` üzerinden güncellersiniz.

---

## 1. Hazırlık (bir kez)

### Supabase gizlileri (GitHub)

Repo → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**:

| Secret | Değer |
|--------|--------|
| `VITE_SUPABASE_URL` | Supabase Project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase anon (public) key |

`.env` dosyası repoya **konmaz**.

### GitHub Pages

Repo → **Settings** → **Pages** → **Build and deployment** → Source: **GitHub Actions**.

---

## 2. Projeyi Git kurmadan GitHub’a aktarmak

### A) Personal Access Token ile (önerilen)

Git kurmadan tek komutla yükleme/güncelleme. Token yalnızca **bilgisayarınızdaki** `.env.github` dosyasında kalır; repoya veya sohbete yapıştırmayın.

**Token oluşturma**

1. GitHub → profil → **Settings** → **Developer settings** → **Personal access tokens**
2. **Fine-grained token** (tercih): sadece `mercen-parts` reposu →
   - **Contents: Read and write** (kod push)
   - **Workflows: Read and write** (`.github/workflows/` — olmadan Actions dosyasi reddedilir)
3. Veya **Classic token**: `repo` + **`workflow`** işaretli
4. Oluşan `ghp_…` değerini kopyalayın (bir daha gösterilmez)

**Repo:** [github.com/new](https://github.com/new) → boş repo (README **eklemeden**) örn. `mercen-parts`

**Proje klasöründe:**

```powershell
cd "e:\MParts\MParts Guncel"
copy .env.github.example .env.github
# .env.github icinde GITHUB_TOKEN ve GITHUB_REPO duzenleyin
npm install
npm run github:sync
```

Her güncellemeden sonra yine:

```powershell
npm run github:sync
```

**“Merges with conflicts” / README çakışması:** Repoyu README ile açtıysanız, `.env.github` içine **bir kez**  
`GITHUB_FORCE_PUSH=true` ekleyip `npm run github:sync` çalıştırın; sonra bu satırı silin.

`main`’e giden her push otomatik **sürüm artırır + Pages deploy + Windows `.exe` Release** üretir.

**Masaüstü kurulum:** https://github.com/slhyvz/mercen-parts/releases → son sürümün **Assets** bölümünden installer’ı indirin (imzasız olduğu için Windows ilk açılışta “SmartScreen” uyarısı verebilir).

| Ne | Token mı, Actions secret mı? |
|----|------------------------------|
| `npm run github:sync` (push) | **GITHUB_TOKEN** → `.env.github` |
| Derlemede Supabase URL/key | **VITE_SUPABASE_*** → repo **Secrets** (Actions) |
| Deploy işinin kendi push’u | GitHub’ın hazır **GITHUB_TOKEN**’ı (siz ayarlamazsınız) |

### B) Tarayıcıdan yükleme (token istemezseniz)

1. [github.com/new](https://github.com/new) → repo adı örn. `mercen-parts` → **Create repository**
2. Boş repoda **Add file** → **Upload files**
3. Bilgisayarda proje klasöründen şunları **sürükleyip bırakın**:
   - Tüm kaynak dosyalar (`src`, `extension`, `public`, `supabase`, `.github`, vb.)
   - `package.json`, `package-lock.json`, `vite.config.ts`, …
   - **`node_modules`, `dist`, `.env` yüklemeyin**
4. Commit message: `Initial upload` → **Commit changes**

GitHub tek seferde en fazla **100 dosya** alır. Çok dosya varsa birkaç commit’e bölün veya aşağıdaki zip yardımcısını kullanıp klasörü parça parça yükleyin.

**Zip yardımcısı (isteğe bağlı):**

```powershell
cd "e:\MParts\MParts Guncel"
powershell -ExecutionPolicy Bypass -File .\scripts\make-github-upload.ps1
```

Oluşan `mercen-parts-github-upload.zip` dosyasını açıp içeriği Upload files ekranına sürükleyin.

### C) Sonraki güncellemeler

- En kolay: `npm run github:sync` (yukarıdaki token yolu)
- Veya GitHub’da **Edit** / **Upload files**
- Veya [GitHub Desktop](https://desktop.github.com/)

Her `main` commit’inden sonra **Release & Deploy** işi çalışır. İlk yüklemeden sonra:

**Actions** sekmesinden işin yeşil olduğunu kontrol edin.

Manuel deploy: **Actions** → **Release & Deploy** → **Run workflow**.

---

## 3. Canlı adres

Pages açıldıktan sonra (repo adı `mercen-parts` ise):

`https://KULLANICI.github.io/mercen-parts/`

`vite.config.ts` GitHub Actions’ta `VITE_BASE_PATH=/REPO_ADI/` ile derlenir; repo adını değiştirirseniz path de ona göre olur.

---

## 4. Sürümü elle artırmak (yerelde)

```bash
npm version patch --no-git-tag-version
```

Minor/major için `minor` veya `major` kullanın. Normal akışta bunu CI zaten yapar.

---

## 5. Git kuruluysa (isteğe bağlı)

```powershell
cd "e:\MParts\MParts Guncel"
git init -b main
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/KULLANICI/mercen-parts.git
git push -u origin main
```

Sonrasında her `git push` → sürüm + deploy otomatik.