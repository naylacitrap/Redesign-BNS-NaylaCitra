# TUGAS PERANCANGAN INTERAKSI
## Evaluasi & Perancangan Ulang (Redesign) Website Profile & Landing Page — Batu Night Spectacular (BNS)

---

### 1. Identitas Mahasiswa
- **Nama Lengkap**: `[Isi Nama Lengkap Anda]`
- **NIM**: `[Isi NIM Anda]`
- **Program Studi / Kelas**: `[Isi Prodi / Kelas]`
- **Mata Kuliah**: Perancangan Interaksi
- **Tanggal Pengerjaan**: Desember 2026

---

### 2. Website Original (Website Selection & Initial Observation)
- **Nama Website**: Batu Night Spectacular (BNS) — Jawa Timur Park Group
- **URL Website Asli**: [`https://jtp.id/bns/mobile/index.html`](https://jtp.id/bns/mobile/index.html)
- **Jenis Website**: Organization / Destination Profile & Landing Page Wisata Malam
- **Tujuan & Fungsi Utama Website**:
  1. Memperkenalkan destinasi wisata malam **Batu Night Spectacular (BNS)** yang berlokasi di Kota Batu, Jawa Timur (buka pukul 15.00 – 23.00 WIB setiap hari).
  2. Menyajikan katalog wahana permainan (30+ wahana keluarga & ekstrem), pertunjukan malam (*Air Mancur Menari* & *Multimedia Show 50m*), fasilitas umum, dan berita acara.
  3. Mengonversi pengunjung menjadi pembeli tiket melalui tautan reservasi (`ticket.jtp.id`), peta lokasi, dan layanan WhatsApp resmi Jawa Timur Park Group.
- **Target Pengguna Website**:
  - **Keluarga Muda & Wisatawan Lokal/Luar Kota** (usia 25–45 tahun) yang merencanakan liburan malam bersama anak-anak.
  - **Generasi Muda / Mahasiswa & Pasangan** (usia 17–28 tahun) yang mencari wahana adrenalin (*Aero Test*, *Mega Disco*, *Matterhorn*) serta spot foto malam (*Lampion Garden*).
  - **Koordinator Rombongan Sekolah / Instansi** yang membutuhkan informasi paket tiket terusan, fasilitas parkir bus, dan kontak reservasi cepat.

#### Screenshot Website Original (Before Redesign)
- **Desktop (1440×900 — Above the Fold)**: [`docs/screenshots/before-desktop-fold.png`](screenshots/before-desktop-fold.png)
- **Desktop (Full Page)**: [`docs/screenshots/before-desktop-full.png`](screenshots/before-desktop-full.png)
- **Mobile (390×844 — Above the Fold)**: [`docs/screenshots/before-mobile-fold.png`](screenshots/before-mobile-fold.png)
- **Mobile (Full Page)**: [`docs/screenshots/before-mobile-full.png`](screenshots/before-mobile-full.png)

---

### 3. Analisis Permasalahan UI/UX (Minimal 5 Permasalahan — Ditemukan 8 Permasalahan Nyata)
Berdasarkan inspeksi langsung terhadap struktur HTML/CSS, navigasi, dan tampilan terender di Desktop (`1440px`) maupun Mobile (`390px`), ditemukan permasalahan UI/UX berikut:

1. **Tata Letak Desktop Rusak & Tidak Responsif (Mobile-Only Page di Desktop)**
   - URL yang dituju adalah `/bns/mobile/index.html` berbasis Elementor mobile. Saat dibuka di layar desktop `1440px`, kolom *Popular Rides*, *Our Facilities*, dan *Share Your Funtastic Night With Us* terjepit menyamping hingga teks terpotong per kata (`SHARE / YOUR / FUNTASTIC / NIGHT`), disusul ruang kosong putih ±1500px sebelum footer.
2. **Hero Banner Salah Konteks & Informasi Harga Tidak Terakses (Poster Raster)**
   - Area *above-the-fold* desktop dan mobile menampilkan gambar banner daftar harga *Jawa Timur Park 2* dan *Jawa Timur Park 3* (dengan `alt="Banner Baloga 1/2/3"` — kesalahan salin-tempel dari destinasi lain). Pengunjung tidak langsung melihat identitas, jam buka, maupun harga tiket resmi BNS dalam teks HTML yang terbaca.
3. **Identitas Visual Kontradiktif dengan Karakteristik Wisata Malam**
   - Latar belakang dominan putih terang (`#FFFFFF`) serta bar header biru-teal pudar tidak merepresentasikan atmosfer *night theme park* ("Just Imagine The Fun At Night") dan *Lampion Garden* yang menjadi ciri khas BNS.
4. **Tombol Aksi Utama Menggunakan Gambar PNG Statis**
   - CTA `BUY TICKET NOW` dan `VIEW MAPS` dirender menggunakan file gambar (`Button-Buy-Now.png`, `Button-Maps.png`) alih-alih komponen tombol HTML/CSS. Akibatnya tidak memiliki *hover/focus state*, tidak tajam di layar HiDPI, dan buruk bagi aksesibilitas pembaca layar.
5. **Hierarki Semantik & Tipografi Kacau**
   - Halaman memiliki dua elemen `<h1>` sekaligus (`POPULAR RIDES` dan `OUR FACILITIES`), sementara judul utama hero (`BATU NIGHT SPECTACULAR`) justru memakai `<h2>`. Ukuran dan jarak antar bagian tidak konsisten.
6. **Navigasi Berulang, Tautan Kosong (`#`), dan Halaman Sub-Menu Kosong**
   - Item menu `WAHANA` dan `PROFIL` menggunakan `href="#"`; menu `HOME` mengarah ke `jtp.id` (bukan beranda BNS); footer `PROFIL KAMI` mengarah ke `jtp.id/profilgroup` alih-alih `/bns/profil/`. Bahkan halaman `fasilitas-batu-night-spectacular/index.html` tampil kosong tanpa daftar fasilitas sama sekali.
7. **Inkonsistensi Bahasa (Bilingual Campur Acak) & Konten Usang**
   - Label navigasi dan heading mencampur Bahasa Inggris dan Indonesia tanpa pola jelas (`POPULAR RIDES`, `FOOD COURT`, `MUSHOLA`, `KLINIK P3K`, `PROFIL KAMI`, `BOOK NOW`). Footer masih mencantumkan hak cipta lama `© 2022` dan teks template tak disengaja berupa angka `"613"`.
8. **Floating Widget WhatsApp Mengganggu Konten Mobile**
   - Pada viewport `390×844`, gelembung sapaan WhatsApp (`Halo! Ada yang bisa kami bantu?`) menutupi pemutar video YouTube di layar utama.

---

### 4. Design Direction (Arah & Konsep Desain)
- **Konsep Visual**: **"Nocturnal Carnival Editorial"**
  Mengangkat atmosfer malam sejuk Kota Batu dan gemerlap *Lampion Garden* ke dalam antarmuka modern bertema gelap (*dark-mode* berlatar biru malam pekat `#090D1A`) dengan aksen cahaya lampion (*Lampion Amber* `#F59E0B`, *Night Violet* `#8B5CF6`, dan *Carnival Magenta* `#EC4899`).
- **Solusi Strategis terhadap 5 Aspek Redesign**:
  1. **Struktur Informasi & Hierarki Konten**: Menggunakan satu `<h1>` hero yang kuat, badge status operasional langsung (`15.00 – 23.00 WIB`), statistik ringkas (`Rp 35.000`, `30+ Wahana`, jadwal pertunjukan `19.30 & 21.00`), kartu harga terstruktur (Reguler vs Terusan), serta halaman khusus untuk *Wahana*, *Pertunjukan & Fasilitas*, dan *Tiket & Kunjungan*.
  2. **Navigasi Mudah Dipahami**: Menyederhanakan menu utama menjadi 4 tujuan jelas (*Beranda*, *Wahana & Atraksi*, *Pertunjukan & Fasilitas*, *Tiket & Kunjungan*) ditambah CTA *Pesan Tiket* dan *Mobile Drawer* yang bersih.
  3. **Keterbacaan Teks & Kenyamanan Visual**: Menggunakan kontras tinggi teks `#F8FAFC` di atas `#090D1A` / `#11182B` (rasio kontras > 12:1, melampaui standar WCAG AA) dan pasangan font *Plus Jakarta Sans* + *Inter* dengan *line-height* nyaman.
  4. **Konsistensi Komponen Antarmuka**: Membangun *Design Tokens* (variabel CSS dan Figma) untuk warna, spasi, radius, tombol, input form, badge kategori, dan kartu wahana.
  5. **Daya Tarik & Interaktivitas**: Menambahkan filter kategori wahana, pencarian real-time, modal detail wahana, kalkulator estimasi harga tiket, validasi form interaktif, dan akordion FAQ.

---

### 5. UI Guide & Design System
Seluruh panduan visual disusun di Figma (`01 — UI Guide & Design System`) dan disinkronkan langsung ke `assets/css/tokens.css`:

#### a. Typography
| Peran | Font Family | Weight | Ukuran (Desktop) | Line Height |
|---|---|---|---|---|
| Display / Hero | Plus Jakarta Sans | ExtraBold (800) | 56px | 64px |
| Heading / H1 | Plus Jakarta Sans | Bold (700) | 40px | 48px |
| Heading / H2 | Plus Jakarta Sans | Bold (700) | 32px | 40px |
| Heading / H3 | Plus Jakarta Sans | SemiBold (600) | 22px | 30px |
| Subheading | Plus Jakarta Sans | Medium (500) | 18px | 28px |
| Body / Regular | Inter | Regular (400) | 16px | 26px |
| Body / Small | Inter | Regular (400) | 14px | 22px |
| Label / UI | Plus Jakarta Sans | SemiBold (600) | 14px | 20px |
| Caption / Eyebrow | Inter | Medium (500) | 12px | 16px |

#### b. Color Palette
- **Primary**: `#F59E0B` (*Lampion Amber*), Hover `#FBBF24` (*Warm Glow*)
- **Secondary**: `#8B5CF6` (*Night Violet*)
- **Accent**: `#EC4899` (*Carnival Magenta*)
- **Background & Surface**: Canvas `#090D1A`, Surface `#11182B`, Surface Alt `#18223D`
- **Text & Neutral**: Primary `#F8FAFC`, Secondary `#94A3B8`, Muted `#64748B`, Text on Primary `#090D1A`
- **Border**: Subtle `#263354`, Focus `#F59E0B`
- **Status**: Success `#10B981`, Warning `#F59E0B`, Error `#EF4444`, Info `#38BDF8`

#### c. Button System (4 Variasi × 5 State)
- Variasi: **Primary**, **Secondary**, **Tertiary**, **Text Button** (`radius: 12px`, `padding: 12px 22px`, font `Plus Jakarta Sans SemiBold`).
- State: **Default**, **Hover**, **Active**, **Focus** (`2.5px` ring `#F59E0B`), **Disabled** (`opacity: 0.42`).

#### d. Input Form System (5 Komponen × 5 State)
- Komponen: **Text Field**, **Text Area**, **Dropdown/Select**, **Checkbox**, **Radio Button** (`radius: 10–12px`, bg `#18223D`).
- State: **Default**, **Focus** (amber border + soft glow), **Filled**, **Error** (`#EF4444` border + pesan error), **Disabled**.

#### e. Other Reusable UI Components
- **Navbar Desktop & Mobile Drawer**, **Hero Showcase**, **Wahana Card**, **Facility Card**, **Category Badges**, **Testimonial Card**, **FAQ Accordion**, **CTA Banner**, dan **Footer**.

---

### 6. Hasil Redesign Figma
- **Link File Figma (Drafts)**: [`https://www.figma.com/design/g5trAO5sgEsqLxBLp0npcj`](https://www.figma.com/design/g5trAO5sgEsqLxBLp0npcj)
- **Screenshot UI Guide & Design System Figma**: [`docs/screenshots/figma-ui-guide.png`](screenshots/figma-ui-guide.png)
- **Daftar Halaman & Frame di File Figma (`g5trAO5sgEsqLxBLp0npcj`)**:
  - **UI Guide & Design System (1440px)**: [`?node-id=5-2`](https://www.figma.com/design/g5trAO5sgEsqLxBLp0npcj?node-id=5-2)
  - **Desktop Redesign (1440px)**:
    - Beranda: [`?node-id=1-2`](https://www.figma.com/design/g5trAO5sgEsqLxBLp0npcj?node-id=1-2)
    - Wahana & Atraksi: [`?node-id=2-2`](https://www.figma.com/design/g5trAO5sgEsqLxBLp0npcj?node-id=2-2)
    - Pertunjukan & Fasilitas: [`?node-id=3-2`](https://www.figma.com/design/g5trAO5sgEsqLxBLp0npcj?node-id=3-2)
    - Tiket & Kunjungan: [`?node-id=4-2`](https://www.figma.com/design/g5trAO5sgEsqLxBLp0npcj?node-id=4-2)
  - **Mobile Redesign (390px)**:
    - Beranda Mobile: [`?node-id=6-2`](https://www.figma.com/design/g5trAO5sgEsqLxBLp0npcj?node-id=6-2)
    - Wahana & Atraksi Mobile: [`?node-id=7-2`](https://www.figma.com/design/g5trAO5sgEsqLxBLp0npcj?node-id=7-2)
    - Tiket & Kunjungan Mobile: [`?node-id=8-2`](https://www.figma.com/design/g5trAO5sgEsqLxBLp0npcj?node-id=8-2)

---

### 7. Hasil Implementasi Frontend (Real Website)
Website nyata dibangun menggunakan **HTML5 Semantik, CSS3 (Design Tokens & Flexbox/Grid), dan Vanilla JavaScript** tanpa ketergantungan framework berat agar cepat, ringan, dan mudah di-deploy di Netlify/Vercel/GitHub Pages:
- `index.html` — Halaman Beranda (Hero, Statistik, 6 Wahana Populer, Perbandingan Tiket Reguler vs Terusan, Pertunjukan Air Mancur Menari, Fasilitas, Testimoni, Berita 2026, CTA Banner, Footer)
- `wahana.html` — Halaman Eksplorasi Wahana dengan Filter Kategori (*Semua*, *Ikonik*, *Ekstrem*, *Keluarga*, *Horor & 4D*), Pencarian Real-time, dan Modal Detail Wahana
- `fasilitas.html` — Halaman Pertunjukan Malam (Jadwal Air Mancur Menari & Layar 50m), 6 Fasilitas Lengkap, dan Panduan Rute 4 Zona
- `tiket.html` — Halaman Tiket & Kunjungan berisi Kalkulator Estimasi Harga Otomatis, Formulir Reservasi dengan Validasi State, Info Lokasi, dan FAQ Accordion
- `assets/css/tokens.css` & `assets/css/styles.css` — Token desain & komponen responsif (Desktop `1440px`, Tablet `≤1024px`, Mobile `≤640px`)
- `assets/js/data.js` & `assets/js/app.js` — Data katalog resmi BNS + logika interaktif

#### Screenshot Hasil Implementasi Website (After Redesign)
- **Desktop Homepage (1440×900 — Above the Fold)**: [`docs/screenshots/after-desktop-fold.png`](screenshots/after-desktop-fold.png)
- **Desktop Homepage (Full Page)**: [`docs/screenshots/after-desktop-full.png`](screenshots/after-desktop-full.png)
- **Mobile Homepage (390×844 — Above the Fold)**: [`docs/screenshots/after-mobile-fold.png`](screenshots/after-mobile-fold.png)
- **Mobile Homepage (Full Page)**: [`docs/screenshots/after-mobile-full.png`](screenshots/after-mobile-full.png)
- **Desktop Wahana Explorer**: [`docs/screenshots/after-wahana-desktop.png`](screenshots/after-wahana-desktop.png)
- **Desktop Tiket & Kalkulator**: [`docs/screenshots/after-tiket-desktop.png`](screenshots/after-tiket-desktop.png)

---

### 8. Perbandingan Before & After
| Aspek Evaluasi | Before (`jtp.id/bns/mobile/index.html`) | After (Redesign BNS) |
|---|---|---|
| **Visual & Mood** | Latar putih polos, header biru-teal pudar, tidak mencerminkan wisata malam | Tema *Nocturnal Carnival* gelap elegan (`#090D1A`) dengan aksen lampu lampion (`#F59E0B`, `#8B5CF6`, `#EC4899`) |
| **Above the Fold (Desktop)** | Tertutup poster harga *Jatim Park 3* yang terpotong, tanpa judul H1 atau CTA | Hero terstruktur: status buka live `15.00–23.00`, H1 jelas, 2 CTA, statistik cepat, dan foto *Lampion Garden* |
| **Responsivitas Desktop** | Kolom terjepit sempit + celah putih kosong ±1500px | Grid 3–4 kolom proporsional di `1440px`, 2 kolom di tablet, 1 kolom rapi di mobile `390px` |
| **Informasi Tiket** | Tersimpan dalam gambar JPG resolusi rendah (*Jatim Park 2*) | Kartu harga HTML interaktif (Reguler vs Terusan) + Kalkulator Estimasi Harga |
| **Navigasi & Halaman** | Link `#` rusak, halaman Fasilitas kosong, bilingual campur | 4 halaman terstruktur (*Beranda*, *Wahana*, *Pertunjukan & Fasilitas*, *Tiket & Kunjungan*) + Mobile Drawer |
| **Komponen & Aksesibilitas** | Tombol pakai gambar PNG, dua `<h1>`, widget WA menutupi video | Komponen HTML/CSS semantik, 1 `<h1>` per halaman, kontras WCAG AA, tombol WA ringkas |

---

### 9. Daftar Tautan Deliverable
- **Website Original**: [`https://jtp.id/bns/mobile/index.html`](https://jtp.id/bns/mobile/index.html)
- **Link Figma (UI Guide, Desktop & Mobile Redesign)**: [`https://www.figma.com/design/g5trAO5sgEsqLxBLp0npcj`](https://www.figma.com/design/g5trAO5sgEsqLxBLp0npcj)
- **Source Code Lokal**: `d:\Redesign_NAYLA` (siap di-push ke GitHub)
- **Website Deployment**: `[Isi URL Vercel / Netlify setelah deploy — lihat panduan deploy di bagian akhir]`
