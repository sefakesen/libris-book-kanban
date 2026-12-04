# LIBRIS // Kişisel Kütüphane ve Okuma Odası

- **Canlı Uygulama (Netlify):** https://libris-kutuphane.netlify.app
- **GitHub Deposu:** https://github.com/sefakesen/libris-book-kanban

**Web Geliştirme; Yapay Zeka Proje Yönergesi** kapsamında geliştirilmiş; **"Okunacak", "Okunuyor" ve "Bitti"** üç sütunlu Kanban panosu, canlı **Open Library API** kitap arama entegrasyonu, **LocalStorage** kalıcılığı, sayfa ilerleme takibi ve kitaba özel alıntı/not defteri sunan modern bir web uygulamasıdır.

---

## Yönerge Uyumluluk Özeti (Adım 1–7)

| Yönerge Adımı | Uygulanan Çözüm |
| --- | --- |
| **1. Teknoloji Seçimi** | React 19 (Vite 6), LocalStorage kalıcılığı, Open Library API, Netlify yayını |
| **2. Yapay Zeka Aracı** | Antigravity AI asistanı ile planlama, kod üretimi, güvenlik denetimi ve doğrulama |
| **3. Kurulum ve Ortam** | Vite + Tailwind CSS v4, modüler `components/`, `hooks/`, `utils/` klasör yapısı |
| **4. Planlama** | `Book` ve `LibraryState` veri modeli, 3 sütunlu Kanban ve 3 ana görünüm sekmesi |
| **5. Geliştirme** | Custom hook (`useBooks.js`), drag & drop, canlı API arama ve hata ayıklama |
| **6. Fikir & Özellikler** | Okunacak/Okunuyor/Bitti Kanban, kapak alanı, yazar, renkli rozetler, durum butonları |
| **7. Dokümantasyon & Teslim** | Gerçek ekran görüntüleri (`screenshots/`), detaylı `README.md`, public GitHub + Netlify |

---

## Ekran Görüntüleri

### 1. Dark Academia Giriş Sahnesi & Okuma Masası
![LIBRIS Giriş ve Okuma Masası](screenshots/hero-desk.png)

### 2. Üç Sütunlu Kütüphane Kanban Panosu
![LIBRIS Okuma Panosu](screenshots/kanban-board.png)

### 3. Ahşap Kitaplık Rafı (Vitrin Görünümü)
![LIBRIS Ahşap Kitaplık Rafı](screenshots/bookshelf-view.png)

### 4. Sicil, Hedef ve Kütüphane Analizi
![LIBRIS Hedef ve Analiz](screenshots/quotes-analytics.png)

---

## Temel Özellikler

- **Görselli Dark Academia Kütüphane Atmosferi & Varsayılan Gece Modu:** Sayfa arka planı ve giriş hero sahnesinde (`LibraryHero.jsx`) yüksek ceviz raflı, banker lambalı ve gotik pencereli özel dark academia illüstrasyonu (`/images/library-hero.jpg`) yer alır; site varsayılan olarak koyu mum ışığı/maun temasıyla açılır (isteğe bağlı gündüz parşömen modu da mevcuttur) ve tüm kartlar yarı saydam koyu ahşap/deri paneller olarak görünür.
- **Klasik Okuma Odası Detayları:** Ceviz ahşap alınlık ve raf kirişleri, 3B ciltli ve sayfa kalınlıklı kitap kapakları (`.book-3d`), kurdele ayraçlar ve "Masa Lambası" ışıklandırma desteği.
- **Okuma Masası Vitrini & 3 Sütunlu Kanban + Ahşap Raf Modu:** Üstte aktif okunan kitabın açık durduğu *Okuma Masası* ve *Ex Libris Kütüphane Sicili*; altta hem sürükle-bırak destekli 3 sütunlu Kanban (`Okunacak`, `Okunuyor`, `Bitti`) hem de tek tıkla geçilebilen yatay **Ahşap Kitaplık Rafı** görünümü yer alır.
- **Yağmur / Şömine Ambiyansı & Okuma Seansı Sayacı (`utils/ambienceAudio.js`):** Harici ses dosyasına ihtiyaç duymadan tarayıcı Web Audio API ile sakin yağmur ve şömine sesi üreten ambiyans kontrolleri ile okuma seansı kronometresi.
- **İki Sayfalı "Açık Kitap" Detay Defteri (`BookDetailModal.jsx`):** Sol sayfada kitap künyesi, durum geçişleri, yıldız puanı ve sayfa ilerleme kaydırıcısı; sağ sayfada çizgili defter üzerinde sayfa numaralı alıntı ve kenar notu ekleme alanı.
- **Canlı Open Library API Entegrasyonu (`utils/api.js`):** Yeni eser eklerken `https://openlibrary.org/search.json` üzerinden gerçek kitap adı, yazar, yayın yılı, sayfa sayısı ve kitap kapağı otomatik doldurulabilir; kapaksız kitaplar için pirinç çerçeveli 3B tipografik cilt üretilir.
- **LocalStorage Kalıcılığı ve JSON Yedekleme (`utils/storage.js`):** Veriler tarayıcıda kalıcı olarak saklanır, JSON olarak dışa aktarılabilir ve güvenli şema doğrulamasıyla içe aktarılabilir.
- **Gündüz ("Sıcak Parşömen") ve Gece ("Masa Lambası & Maun") Teması:** CSS değişkenleri tabanlı çift tema desteği.

---

## Kullanılan Teknolojiler

- **React 19 (JavaScript / JSX)** — Bileşen tabanlı kullanıcı arayüzü
- **Vite 6** — Hızlı geliştirme sunucusu ve üretim paketleyicisi
- **Tailwind CSS v4 (`@tailwindcss/vite`)** — Modern, duyarlı stil ve tema sistemi
- **Lucide React** — İnce çizgili ikon seti
- **Open Library Search API** — Uzak kitap kataloğu ve kapak görseli kaynağı
- **LocalStorage & JSON Schema Validation** — İstemci taraflı kalıcı veri depolama
- **Netlify / Vercel** — SPA yönlendirme dosyaları (`netlify.toml`, `vercel.json`) ile üretime hazır dağıtım

---

## Proje Klasör Yapısı

```text
libris-book-kanban/
├── public/
│   └── images/
│       └── library-hero.jpg      # Dark Academia kütüphane arka plan ve hero illüstrasyonu
├── screenshots/
│   ├── bookshelf-view.png
│   ├── hero-desk.png
│   ├── kanban-board.png
│   └── quotes-analytics.png
├── src/
│   ├── components/
│   │   ├── AnalyticsView.jsx     # Kategori analizi, yıllık hedef ve JSON yedekleme
│   │   ├── BookCard.jsx          # Katalog fişi kartı, 3B kapak, kurdele ayraç ve durum butonları
│   │   ├── BookCover.jsx         # 3B ciltli gerçek kapak + pirinç çerçeveli tipografik fallback
│   │   ├── BookDetailModal.jsx   # İki sayfalı Açık Kitap defteri (ilerleme + çizgili alıntılar)
│   │   ├── BookFormModal.jsx     # Open Library API arama + manuel eser kayıt fişi
│   │   ├── BookshelfView.jsx     # 3B ceviz ahşap raflar üzerinde kitaplık vitrini
│   │   ├── Header.jsx            # Ceviz alınlık, sekmeler, ambiyans sesi, masa lambası ve sayaç
│   │   ├── KanbanBoard.jsx       # Arama/filtreleme, görünüm geçişi ve 3 sütunlu Kanban
│   │   ├── LibraryHero.jsx       # Görselli Dark Academia giriş hero'su ve Günün Alıntısı
│   │   ├── QuotesView.jsx        # Çizgili okuma defterinde altı çizili satırlar akışı
│   │   └── SummaryCards.jsx      # Okuma Masası vitrini ve Ex Libris kütüphane sicili
│   ├── constants/
│   │   └── bookConstants.js      # Sütun ve kategori tanımları
│   ├── hooks/
│   │   └── useBooks.js           # Custom hook (tüm CRUD, ilerleme, alıntı ve tema state'i)
│   ├── utils/
│   │   ├── ambienceAudio.js      # Web Audio API tabanlı yağmur ve şömine ambiyans üreteci
│   │   ├── api.js                # Open Library API istemcisi (timeout ve sanitizasyon)
│   │   ├── seedData.js           # 9 kitaplık başlangıç kütüphanesi
│   │   └── storage.js            # LocalStorage, XSS/Prototype Pollution korumalı doğrulama
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .gitignore
├── index.html
├── netlify.toml
├── vercel.json
├── vite.config.js
└── package.json
```

---

## Ekran Planı ve Veri Modeli (LocalStorage Şeması)

### Ekran Planı
- **Sabit Kütüphane Alınlığı (`Header.jsx`) & Giriş Sahnesi (`LibraryHero.jsx`):** 3 ana sekme geçişi (`Okuma Odası`, `Altı Çizili Satırlar`, `Sicil & Analiz`), Web Audio API ambiyans seçici (`Sessiz` / `Yağmur` / `Şömine`), okuma seansı sayacı, masa lambası & gündüz/gece tema anahtarı, onaylı `Temizle` / `Örnek Veri` kontrolleri ve "Günün Alıntısı".
- **Okuma Masası & Ex Libris Sicili (`SummaryCards.jsx`):** Şu an okunan kitap için sayfa ilerleme takibi, son alıntı önizlemesi ve 4 kütüphane özet metriği.
- **Okuma Odası Pano Görünümleri:**
  - *Kütüphane Panosu (`KanbanBoard.jsx` + `BookCard.jsx`):* `Okunacak`, `Okunuyor`, `Bitti` üç sütunlu Kanban; her kartta 3B kapak, yazar adı, renkli kategori rozeti, hızlı Düzenle/onaylı Sil ikonları, sürükle-bırak ve diğer iki sütuna tek tıkla durum değiştirme butonları.
  - *Ahşap Kitaplık Rafı (`BookshelfView.jsx`):* 3B ceviz raf tablaları üzerinde yatay kitaplık vitrini.
- **Diğer Sekmeler & Modallar:** `Altı Çizili Satırlar` (`QuotesView.jsx`), `Sicil & Analiz` (`AnalyticsView.jsx`), Open Library aramalı `BookFormModal.jsx` ve iki sayfalı açık kitap düzenindeki `BookDetailModal.jsx`.

### Veri Modeli (`localStorage` Anahtarı: `libris_library_state_v1`)

```json
{
  "version": 1,
  "settings": {
    "yearlyGoal": 20,
    "theme": "dark",
    "isDemoData": true
  },
  "books": [
    {
      "id": "book_pragmatic",
      "title": "The Pragmatic Programmer",
      "author": "David Thomas & Andrew Hunt",
      "category": "software",
      "status": "reading",
      "totalPages": 352,
      "currentPage": 215,
      "coverUrl": "https://covers.openlibrary.org/b/isbn/9780135957059-M.jpg",
      "publishedYear": 2019,
      "rating": 0,
      "quotes": [
        {
          "id": "q_pp_1",
          "page": 118,
          "text": "DRY ilkesi sadece kod kopyalamamak değil...",
          "createdAt": "2026-12-04T09:00:00.000Z"
        }
      ],
      "createdAt": "2026-12-04T09:00:00.000Z",
      "updatedAt": "2026-12-04T09:00:00.000Z"
    }
  ]
}
```

---

## Kurulum ve Yerel Çalıştırma

Ön gereksinim: **Node.js 18+** ve **npm**

```bash
# 1. Depoyu klonlayın ve klasöre girin
git clone https://github.com/sefakesen/libris-book-kanban.git
cd libris-book-kanban

# 2. Bağımlılıkları yükleyin
npm install

# 3. Geliştirme sunucusunu başlatın
npm run dev

# 4. Üretim derlemesi (Production Build) alın
npm run build
```

Uygulama varsayılan olarak `http://localhost:5173` adresinde açılır.

---

## Yapay Zeka Hangi Aşamalarda Nasıl Kullanıldı?

Bu proje, geliştirme yaşam döngüsünün her aşamasında yapay zeka asistanı (**Antigravity AI**) ile birlikte planlanıp doğrulanmıştır:

1. **Fikir ve Veri Modeli Planlama (Adım 4):**
   - Etkileşimli gereksinim analizi (`/grill-me`) ile 3 sütunlu Kanban kurgusu, Open Library API entegrasyonu, alıntı defteri ve `LibraryState` / `Book` / `Quote` veri modeli planlandı.
   - Örnek planlama istemi: *"Okunacak, Okunuyor ve Bitti başlıklı üç sütunlu bir kitap okuma Kanban panosu tasarla. Kartlarda kapak alanı, yazar adı, renkli kategori rozeti ve durum değiştirme butonları olsun; kitaplar Open Library API'den aranabilsin ve LocalStorage'da saklansın."*
2. **Bileşen & Open Library API Geliştirme (Adım 5 & 6):**
   - `useBooks.js` custom hook yapısı, `utils/api.js` (10s zaman aşımı ve kategori çıkarımı), `BookCard.jsx`, `BookshelfView.jsx`, `BookFormModal.jsx` ve iki sayfalı `BookDetailModal.jsx` yapay zeka ile modüler olarak üretildi.
3. **Dark Academia İllüstrasyon & Stil Tasarımı:**
   - Özel kütüphane sahnesi (`public/images/library-hero.jpg`) yapay zeka görsel üretimiyle oluşturuldu; CSS değişkenleri, yarı saydam maun/deri kartlar, 3B ciltli kitap kapakları ve Web Audio API ambiyans motoru tasarlandı.
4. **Hata Ayıklama ve Güvenlik Denetimi (Debugging):**
   - Tailwind v4 `@custom-variant dark` ile açık/koyu işletim sistemi tema çakışmasının çözülmesi, `index.html` senkron tema script'iyle ilk boyama parlamasının (FOUC) önlenmesi, `safeJsonParse` reviver ile Prototype Pollution (`__proto__`) koruması, `http/https` kapak URL doğrulaması, alıntı sayfa sınırı kontrolü (`1..totalPages`), dış kapak görselleri için `BookCover.jsx` katmanlı fallback düzeltmesi ve `Temizle` / `Sil` işlemleri için 2 adımlı onay mekanizması yapay zeka eşliğinde test edilip eklendi.
5. **Dokümantasyon ve Canlı Yayın (Adım 7):**
   - Tarayıcı doğrulama testlerinden alınan 4 ekran görüntüsü `screenshots/` klasörüne eklendi, bu `README.md` dokümanı hazırlandı ve proje GitHub + Netlify üzerinden canlıya alındı.

---

## GitHub'a Yükleme ve Canlı Yayına Alma

### GitHub'a Yükleme
```bash
git init
git add .
git commit -m "feat: LIBRIS kitap okuma kanban uygulamasi"
git branch -M main
git remote add origin https://github.com/sefakesen/libris-book-kanban.git
git push -u origin main
```

### Netlify veya Vercel ile Yayınlama
- **Netlify:** [app.netlify.com](https://app.netlify.com) üzerinden *"Add new site > Import an existing project"* seçin ve GitHub deponuzu bağlayın. `netlify.toml` dosyası `npm run build` komutunu ve `dist` yayın klasörünü otomatik olarak algılar.
- **Vercel:** [vercel.com](https://vercel.com) üzerinden *"Add New Project"* ile deponuzu bağlayın; Vite ayarları ve `vercel.json` yönlendirme kuralları otomatik uygulanır.
