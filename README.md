# SBTÜ Roket ve İtki Topluluğu – Web Sitesi

Statik site (HTML + CSS + JS). Sunucu, veritabanı veya derleme gerekmez.

## 1. GitHub Pages'te yayınlama
1. GitHub'da yeni bir depo açın (örn. `sbtu-roket`). Mümkünse kulübe ait bir hesap veya organizasyon altında.
2. Bu klasörün **içindekileri** (index.html, assets/, blog/, img/) depoya yükleyin: *Add file → Upload files*.
3. *Settings → Pages → Branch: main / (root) → Save*.
4. 1–2 dakika sonra site `https://KULLANICI.github.io/sbtu-roket/` adresinde yayında.

## 2. Sayaçlar (GoatCounter)
Görüntülenme, okunma ve belge açılma sayıları GoatCounter'dan gelir (hesap: sbturoket.goatcounter.com).
- `goat.js`: alttaki "toplam görüntülenme" ve yazılardaki "okunma" sayıları.
- `site.js`: kaynak kartlarındaki "açılma" sayıları. "Aç" butonuna her tıklama `acilis-<anahtar>` olayı olarak sayılır.
- GoatCounter ayarlarında "Allow adding visitor counts on your website" açık olmalı.

## 3. İçerik düzenleme
- **Metinler:** `index.html` içinde. İngilizce karşılıkları aynı satırdaki `data-en="..."` içinde.
- **Fotoğraflar:** `img/FOTOGRAFLAR.md` dosyasındaki adlarla `img/` klasörüne koyun.
- **Yeni blog yazısı:** mevcut bir yazı dosyasını kopyalayıp düzenleyin, `blog.html`e ve ana sayfadaki `id="blog"` bölümüne kartını ekleyin.
- **Duyuru şeridi:** `index.html` en üstteki `class="duyuru"` satırı (şu an eğitim yazısı duyurusu).

## Dosyalar
Bütün dosyalar tek klasörde (alt klasör yok): sayfalar (`index.html`, `blog.html`, yazılar), `style.css`, `site.js` (dil + açılma sayacı), `motion.js` (animasyonlar), `goat.js` (görüntülenme sayacı), logolar ve fotoğraflar.
