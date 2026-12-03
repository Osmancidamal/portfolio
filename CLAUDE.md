# Portfolyo — Claude için çalışma kuralları

## Tasarım işleri: OpenDesigner'ı her zaman kullan

Bu sitede görünüşü etkileyen her iş (CSS, düzen, renk, yazı tipi, yeni bölüm, yeni bileşen,
animasyon) OpenDesigner skill'leriyle yapılır. Kullanıcının bunları tek tek çağırması gerekmez;
işe göre doğru olanı sen seç:

Sistem `opendesigner/` klasöründe; özeti kökteki `DESIGN.md`. Tasarım işine başlamadan önce
`DESIGN.md`'yi (en azından Principles, Removed on Purpose ve Decisions bölümlerini) oku.
Motor komutu: `C:/Users/PC/AppData/Local/Programs/Python/Python313/python.exe
~/.claude/skills/opendesigner-extract/scripts/engine.py <komut>` (PATH'teki `python` Store kısayolu, çalışmaz).

| Durum | Skill |
|---|---|
| Var olan görünüşe ekleme/değişiklik (yeni renk, bölüm, bileşen, karanlık mod…) | `opendesigner-extend` |
| Kullanıcı bir site, ekran görüntüsü veya Figma dosyasını referans gösterirse | `opendesigner-extract` |
| Sıfırdan yeni bir sayfa ya da genel bir yeniden tasarım | `opendesigner` |
| Görsel bir değişikliği kullanıcıya "bitti" demeden önce | `opendesigner-review` |

Küçük, tamamen mekanik düzeltmelerde (yazım hatası, `js/data.js` içindeki metin) skill gerekmez.

## Sabit tasarım dili (OpenDesigner kararlarından önce gelir)

- Site tek bir mühendislik çizim paftası: ince çizgiler, cetvelli tablolar (parça listesi, antet).
- Yazı tipleri: Barlow Condensed (teknik yazı) + Barlow (okuma metni).
- Yok: pill/rozet, gradyan, glow, dekoratif ikon kartları, "yapay zeka şablonu" havası.
- Vurgu boyut ve çizgiyle yapılır, süsle değil.
- Bunları OpenDesigner sisteminde kilitli (locked) karar olarak tut; sorulara bunlara göre cevap ver,
  kullanıcıya tekrar sorma.

## OpenDesigner token'ları ile site kodu

- Renklerde doğruluk kaynağı `css/style.css` içindeki `:root` (`--page`, `--paper`, `--line`, `--soft`,
  `--amber`). Motorun ürettiği koyu yüzeyler laciverti tam veremiyor (renk doygunluğu sınırı);
  `--ds-color-surface-*` token'larını paftaya uygulama.
- Paftadaki SVG yazı boyutları (30px, 96px…) pafta milimetresi cinsinden; `engine.py review` bunları
  tip ölçeğine çekmeyi önerse de dokunma. Var olan CSS'i toplu halde `--ds-*` token'larına taşıma;
  yalnızca yeni yazılan HTML/CSS (proje sayfaları, quick view) için token kullan.
- Açık tema yok; site tek koyu tema. Motorun açık tema kontrast uyarıları bu site için geçerli değil.

## Maliyet

- `opendesigner-review` sırasında önce metin tabanlı kontroller (read_page, ölçülen CSS değerleri,
  konsol) kullan; ekran görüntüsünü yalnızca son kanıt için al, ekran görüntüsü döngüsüne girme.
- Önizleme sunucusu: `.claude/launch.json` → "portfolyo" (port 8765).
