# Melankolia Website (melankolia.com.tr)

Melankolia.com.tr icin revize edilmis, daha guncel ve modern tasarim anlayisiyla hazirlanmis resmi web sitesi projesi.

## Proje Hakkinda

Bu repo, Sagopa Kajmer odakli Melankolia web sitesinin statik (HTML/CSS/JS) surumunu icerir. Proje; performansli, sade ve kolay deploy edilebilir bir yapiyla tasarlanmistir.

## Ozellikler

- Cok sayfali yapi (`Anasayfa`, `Konserler`, `Sagopa Kajmer`, `Haberler`, `Iletisim`)
- Modern, karanlik tema odakli arayuz
- Ana sayfada medya odakli hero alani (YouTube embed)
- Album/icerik kaydirma alani (carousel)
- Sosyal medya baglantilari
- SEO odakli temel meta etiketleri (Open Graph, Twitter Card, canonical)

## Teknoloji Yigini

- HTML5
- CSS3
- Vanilla JavaScript
- Font Awesome (CDN)

## Proje Yapisi

```text
melankolia/
├─ index.html
├─ konserler.html
├─ sagopa-kajmer.html
├─ haberler.html
├─ iletisim.html
├─ styles.css
├─ script.js
└─ img/
   ├─ albums/
   └─ ...
```

## Lokal Calistirma

Bu proje icin build adimi yoktur.

1. Repoyu klonlayin:

   ```bash
   git clone <REPO_URL>
   cd melankolia
   ```

2. `index.html` dosyasini tarayicida acin.

Opsiyonel olarak bir local server ile calistirabilirsiniz:

```bash
# Python
python -m http.server 5500
```

Ardindan `http://localhost:5500` adresini acin.

## GitHub'da Guzel Sergileme Icin Oneriler

- **Acik ve net repo adi:** `melankolia-website` gibi
- **Repo aciklamasi (About):** "melankolia.com.tr icin guncel tasarimli resmi website"
- **Topics:** `html`, `css`, `javascript`, `static-site`, `music-website`
- **Social preview:** Ana sayfadan kaliteli bir ekran goruntusu yukleyin
- **Canli link:** Varsa `https://www.melankolia.com.tr` baglantisini ekleyin

## Yol Haritasi

- [ ] Mobil responsive davranislarin daha da guclendirilmesi
- [ ] Erisilebilirlik (a11y) iyilestirmeleri
- [ ] Performans icin gorsel optimizasyonu
- [ ] Iletisim formu icin backend entegrasyonu

## Lisans

Bu projenin lisans modeli repo sahibi tarafindan belirlenir. Gerekirse `LICENSE` dosyasi eklenebilir.
