# GLOWGUIDE - Kenali Kulitmu, Temukan Skincare yang Tepat

Aplikasi web modern, minimalis, feminin, dan elegan untuk membantu pengguna menganalisis jenis kulit, mengenali permasalahan kulit, dan mendapatkan rekomendasi produk perawatan kulit terpercaya dari 11 merek lokal Indonesia.

---

## 🌸 Konsep Desain & Palet Warna
- **Merah Muda Pastel:** `#F8DCE8`
- **Putih:** `#FFFFFF`
- **Krem:** `#F5EBDD`
- **Cokelat Lembut:** `#75545D`
- **Dusty Pink:** `#D99AAF`

---

## 🌟 11 Merek Skincare Lokal Indonesia Terverifikasi
1. **Wardah** (Gel Cleanser Heartleaf, Hydra Rose Aqua Gel, UV Shield Essential SPF 35)
2. **Emina** (Bright Stuff Toner, Ms. Pimple Acne Solution Wash, Clay Mask Sebum Control)
3. **Somethinc** (5% Niacinamide Sabi Beet Serum, Ceramic Skin Saviour, AHA BHA Peeling)
4. **Azarine** (Hydrasoothe Sunscreen Gel SPF 45, Mild Purifying Cica Toner, Calm My Acne Sunscreen)
5. **NPURE** (Cica Clear Pad, Centella Asiatica Face Toner, Cica Chintya Clay Mask)
6. **Hanasui** (Power Acne Serum, Power Bright Expert Serum, Collagen Water Sunscreen SPF 30)
7. **Whitelab** (Brightening Facial Wash, Cera-Mugwort Barrier Gel, Mugwort Pore Clarifying Mask)
8. **Skintific** (5X Ceramide Barrier Moisture Gel, Salicylic Acid Cleanser, All Day Sunscreen Mist, Mugwort Stick)
9. **True to Skin** (Matcha Oat Gentle Cleanser, Bakuchiol Anti-Aging & Acne Serum)
10. **Glad2Glow** (Centella Allantoin Soothing Gel, Pomegranate 10% Niacinamide, Blueberry Ceramide Cleanser)
11. **The Originote** (Hyalucera Moisturizer Gel, Cica-B5 Soothing Toner, Ceramella Sunscreen SPF 50, Mugwort B5 Mask)

---

## 🧬 Fitur & Modul Utama
1. **Halaman Pembuka (Landing Page):**
   - Logo GlowGuide & Slogan *"Kenali Kulitmu, Temukan Skincare yang Tepat"*
   - Ilustrasi produk skincare
   - Tombol *Mulai*, *Masuk*, dan *Daftar*
2. **Halaman Beranda:**
   - Sapaan ceria kepada pengguna
   - Menu Cepat: Jenis Kulit, Permasalahan, Rekomendasi, Katalog, Rutinitas
   - 4 Artikel edukasi & tips perawatan kulit
   - Showcase 11 merek lokal
3. **Fitur Analisis Jenis Kulit (Rule-Based System):**
   - 5 Pertanyaan terstandar klinis
   - Penentuan deterministik: Kulit Berminyak, Kering, Kombinasi, Normal
   - **Indikator Sensitivitas Terpisah** (Sangat Sensitif, Cukup Sensitif, Normal/Toleran)
   - Karakteristik, Kebutuhan, Kandungan Rekomendasi, dan Saran Perawatan
4. **Fitur Analisis Permasalahan Kulit:**
   - Multi-select untuk 9 permasalahan: Jerawat, Komedo, Bekas Jerawat, Kulit Kusam, Kulit Kering, Warna Tidak Merata, Kulit Sensitif, Minyak Berlebih, Skin Barrier Terganggu
   - Penjelasan, Penyebab, Kandungan Rekomendasi, Kategori Produk, Rekomendasi Lokal, dan Cara Pakai
5. **Fitur Rekomendasi Kandungan Skincare & Keamanan:**
   - Aturan larangan mencampur Retinol + AHA/BHA tinggi sekaligus
   - Aturan Benzoyl Peroxide sebagai obat totol khusus
   - Prioritas pemulihan skin barrier
   - Kewajiban uji tempel (patch test) dan rujukan medis jika parah
6. **Fitur Rekomendasi Otomatis:**
   - Algoritma pencocokan cerdas berdasarkan jenis kulit + masalah + sensitivitas
   - Bagian *"Mengapa Produk Ini Cocok untuk Kulitmu?"*
   - Filter per kategori produk & fallback jika tidak ada yang cocok
7. **Fitur Rutinitas Skincare (Pagi & Malam):**
   - Pagi: Cleanser ➔ Pelembap ➔ Sunscreen
   - Malam: Cleanser ➔ Serum/Treatment ➔ Pelembap (Masker 1-2x seminggu)
   - Tips dan jeda waktu pemakaian
8. **Fitur Katalog Produk:**
   - Pencarian real-time nama produk, merek, dan kandungan
   - Filter: Merek (11 merek), Kategori (6 kategori), Jenis Kulit, Permasalahan, Rentang Harga
   - Pengurutan: Rating, Harga Termurah/Termahal, Nama A-Z
9. **Modal Detail Produk Lengkap:**
   - Foto resolusi tinggi, harga IDR, BPOM verified, kandungan kunci, manfaat, petunjuk cara pakai, peringatan dan uji tempel, tombol simpan favorit
10. **Fitur Favorit:**
    - Simpan/hapus produk, tab kategori, navigasi cepat
11. **Halaman Profil & Riwayat:**
    - Nama pengguna (dapat diedit), status kulit, log riwayat analisis, ringkasan favorit

---

## 💻 Menjalankan Aplikasi
```bash
# Masuk ke direktori
cd C:\Users\YOGA\.gemini\antigravity\scratch\glowguide

# Menjalankan development server
npm run dev
# Buka http://localhost:3000 di browser

# Menjalankan build produksi
npm run build
npm run preview
```
