# Mercen Parts

Otomotiv yedek parça araması: **VIN → kategori/şema → OEM**, ardından **Mercen Connect** (`http://127.0.0.1:4545`) ve **Mercen ERP** envanter karşılaştırması.

## Geliştirme

```bash
npm install
cp .env.example .env   # Windows: .env.example dosyasını .env olarak kopyalayın
npm run dev
```

### Windows masaüstü (Electron)

Yerelde pencere olarak çalıştırma:

```bash
npm run electron
```

Electron, **127.0.0.1:4546** (veya `localhost:4546`) üzerinde HTTP köprüsü açar. Başka bilgisayarda:

1. Mercen Parts’ı kurun veya `npm run electron` ile açın (köprü portu otomatik).
2. Chrome → `extension/` klasörünü **Paketlenmemiş öğe yükle** ile ekleyin (sizin PC’nizdeki sabit eklenti ID’si başka makinede geçerli değildir; uygulama ID’yi sayfadan otomatik alır).
3. Chrome açık kalsın; eklenti `alarms` ile köprüye ping atar → **Eklenti: Hazır**.

Web’de (`npm run dev` + Chrome) eklenti `app-bridge.js` üzerinden ID bildirir; `chrome.runtime` yolu kullanılır.

Kurulum dosyası üretmek (geliştirici):

```bash
npm run electron:pack
```

`release/` klasöründe `.exe` oluşur.

**Yayın (sen):** sürümü `package.json`’da artır → `npm run deploy:github` (yerelde derler,  
GitHub **Releases**’e `.exe` + `latest.yml` + `.blockmap` yükler; Actions gerekmez). Kurulu uygulama açılışta güncelleme kontrol eder; yeni sürüm varsa üstte **İndir ve Güncelle** çıkar, indirme bitince **Yeniden Başlat ve Kur**. Mümkünse yalnızca değişen bloklar (`.blockmap`) indirilir.

**İndirme:** https://github.com/slhyvz/mercen-parts/releases

### Supabase (giriş / kayıt / admin onayı)

1. [supabase.com](https://supabase.com) → yeni proje → **Authentication** → Email sağlayıcısı açık olsun.
2. **SQL Editor** → `supabase/schema.sql` içeriğini çalıştırın.
3. **Project Settings → API** → `URL` ve `anon` key’i `.env` içine yazın:

   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`

4. Uygulamadan **Kayıt ol** ile admin e-postanızı oluşturun; ardından SQL Editor’da:

   ```sql
   update public.profiles
   set role = 'admin', approved = true
   where email = 'admin@ornek.com';
   ```

5. İlk admin: Supabase **SQL Editor** → `supabase/fix-admin-bootstrap.sql` (e-postanızı yazın).  
   Table Editor’da admin yapıp **user’a dönüyorsa** bu SQL’i çalıştırın (trigger SQL Editor’ı engelliyordu).
6. Giriş sonrası title bar **Admin** ile kullanıcı onayı.

Git kurmadan GitHub’a yükleme, Actions ile otomatik sürüm + Pages deploy:
[docs/GITHUB.md](docs/GITHUB.md).

## Yığın

- React 18 + Vite + TypeScript
- Tailwind CSS 3.4, `lucide-react`
- Veri adapter'ı: `partsouq_extension` (TecDoc için `adapters/` genişletilecek)

## Chrome eklentisi (PartSouq)

1. `chrome://extensions` → Geliştirici modu → **Paketlenmemiş öğe yükle** → `extension/` klasörü
2. Eklenti kimliğini kopyalayın; uygulama konsolunda:

   ```js
   localStorage.setItem('mercen-parts.extension-id', 'BURAYA_ID')
   ```

3. Eklentiyi güncelledikten sonra `chrome://extensions` üzerinden **Yenile** yapın.

**Otomasyon:** `SEARCH_VIN` PartSouq ana sayfasında `.intro-search-block` formunu doldurup gönderir (doğrudan `?q=` URL’si kullanılmaz), ardından katalog ağacını okur. `LOAD_DIAGRAM` şema URL’sine gidip OEM tablosu DOM’a gelince listeyi döndürür — PartSouq sekmesine manuel tıklamaya gerek kalmaz.

Eklenti hazır değilken arayüz **demo katalog** verisiyle çalışır.

## Mercen Connect API

| Uç | Açıklama |
|----|----------|
| `GET /api/health` | `{ ok: true, app, version, timestamp }` — rozet 10 sn’de bir |
| `POST /api/search` | Gövde `{ "oem": "..." }` → `results[]`, `notices`, `error` |
| ERP | Henüz bağlı değil; arayüzde “yakında” bilgisi gösterilir |

## Tema

`localStorage` anahtarı: `mercen-parts.theme` (`light` \| `dark`). Title bar’daki güneş/ay düğmesiyle de değişir.