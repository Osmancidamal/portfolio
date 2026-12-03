# Mühendislik Paftası — kişisel portfolyo

Bütün ana sayfa tek ve büyük bir teknik çizim paftası. Pafta her zaman ekran genişliğine sığar, sayfa sadece aşağı kayar. Bir çizime tıklanınca o projenin paneli açılır: fotoğraf, video, teknik değerler ve mühendislik defteri.

## Açmak

`index.html` dosyasına çift tıkla. Kurulum gerektirmez.

Bir projeye doğrudan link vermek için adresin sonuna proje kimliğini ekle: `index.html#roket`

## Yazıları değiştirmek

Bütün metinler **`js/data.js`** dosyasında:

- `SITE`: adın, okulun, e-postan, "Genel notlar" maddeleri
- `PROJECTS.roket`: roketin özeti, videosu, fotoğrafları, değerleri, rolün ve defter yazıları

`TODO` ile başlayan her şey sitede sarı görünür. Doldurunca `TODO` kelimesini sil.

**Video:** YouTube'a (istersen liste dışı olarak) yükle. Linkteki `v=` kısmından sonraki kimliği `video.youtube` alanına yaz.
**Fotoğraf:** Dosyayı `assets/roket/` klasörüne koy ve `photos` listesine bir satır ekle.

## Başarılar

`js/data.js` → `SITE.achievements`: yarışmalar (`competitions`), takım görevleri (`roles`), sertifika ve kurslar (`certificates`). Her satır `{ year: '2025', title: '...' }`.

## Çizimler

- DRAWING 01: roket (OpenRocket ölçüleriyle çizildi)
- DRAWING 02–04: LAG-3, LAG-4, LAG-X (CAD PDF'lerinin izometrik görünüşünden vektör olarak alındı)
- DRAWING 05: VEX robotu 34100A (fotoğraflardan yan görünüş; üst kol yatık ve kalkık hâliyle, ölçekli değil)
- DRAWING 06: uçuş bilgisayarı kartı (PCB çiziminden üstten görünüş; proje sayfası `aviyonik`)

Bir çizime tıklayınca çizim büyüyerek ekranın üst yarısına uçar ve altında proje sayfası açılır.
Blog yazıları `js/articles.js` içinde. Diğer içerikler `js/data.js` içinde: `roket`, `iha1` (LAG-3), `iha2` (LAG-4), `iha3` (LAG-X), `robot`, `aviyonik`.

**Animasyonlar:** Her bilgisayarda çalışır; Windows'taki "Animasyon efektleri" ayarına bakmaz.
Hareketsiz bir sayfa için adresin sonuna `?motion=0` ekle.

**Robot / aviyonik kart eklemek:** CAD'den PDF çizim çıkar ve klasöre koy; vektör olarak alınıp DRAWING 05/06 kutusuna yerleştirilir.
`data.js` içindeki kaydı doldurup `draft: true` satırını `false` yap.

## Yayınlamak (ücretsiz)

**GitHub Pages:** GitHub'da yeni bir depo aç, bu klasördeki dosyaları yükle, *Settings → Pages → Branch: main* seç. Adresin `kullaniciadin.github.io/depo-adi` olur.

**Netlify Drop:** app.netlify.com/drop adresine klasörü sürükleyip bırakman yeterli.
