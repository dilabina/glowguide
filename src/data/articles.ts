export interface Article {
  id: string;
  title: string;
  category: string;
  readTime: string;
  author: string;
  date: string;
  summary: string;
  content: string[];
  tips: string[];
  imageUrl: string;
}

export const SKINCARE_ARTICLES: Article[] = [
  {
    id: 'double-cleansing-guide',
    title: 'Panduan Double Cleansing yang Benar untuk Kulit Bersih Bebas Komedo',
    category: 'Edukasi Dasar',
    readTime: '3 menit baca',
    author: 'Tim Editorial GlowGuide',
    date: '24 Nov 2026',
    summary: 'Mengapa sabun cuci muka saja sering kali tidak cukup untuk membersihkan sisa tabir surya tahan air dan polusi perkotaan.',
    content: [
      'Pembersihan ganda atau double cleansing adalah metode membersihkan wajah dengan dua tahap: pembersih berbahan dasar minyak (oil/micellar water/balm) sebagai langkah pertama, diikuti oleh pembersih berbahan dasar air (facial wash berbuih lembut) sebagai langkah kedua.',
      'Tahap pertama bertugas melarutkan sebum membandel, tabir surya waterproof, dan pigmen makeup yang menempel di pori-pori. Karena sifat dasar minyak yang hanya bisa dilarutkan oleh minyak (like dissolves like), air sabun biasa sering menyisakan residu mikro.',
      'Tahap kedua bertugas mengangkat sisa partikel kotoran yang larut air serta keringat, memastikan permukaan wajah benar-benar bersih tanpa merusak lapisan pelindung kelembapan alami kulit.'
    ],
    tips: [
      'Lakukan double cleansing secara konsisten di malam hari saja.',
      'Pijat lembut pembersih tahap pertama selama 45–60 detik, hindari menggosok terlalu kasar.',
      'Emulsikan dengan sedikit air hangat hingga berubah warna menjadi putih susu sebelum dibilas.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'sunscreen-tropis',
    title: 'Pentingnya Tabir Surya di Iklim Tropis Indonesia & Aturan Re-apply 2 Jari',
    category: 'Perlindungan Kulit',
    readTime: '4 menit baca',
    author: 'Tim Edukasi Skincare GlowGuide',
    date: '20 Nov 2026',
    summary: 'Indonesia memiliki indeks UV tinggi sepanjang tahun. Pahami mengapa tabir surya adalah investasi anti-aging nomor satu.',
    content: [
      'Sinar ultraviolet (UV) terbagi menjadi UVA yang menembus kaca dan merusak kolagen elastisitas kulit (penyebab penuaan dini), serta UVB yang menyebabkan luka bakar (sunburn) dan noda kehitaman.',
      'Di iklim tropis yang panas dan lembap, banyak orang enggan memakai tabir surya karena takut lengket atau berjerawat. Namun, saat ini formulasi merek lokal sudah sangat maju: hadir dalam tekstur gel air, seringan embun, dan tanpa meninggalkan noda putih (white cast).',
      'Kunci efektivitas tabir surya adalah takaran pemakaian: aplikasikan sebanyak 2 ruas jari penuh untuk seluruh area wajah dan leher agar nilai SPF tertera benar-benar tercapai di kulit Anda.'
    ],
    tips: [
      'Gunakan tabir surya berlabel Broad Spectrum minimal SPF 35 dan PA+++.',
      'Aplikasikan 15 menit sebelum terpapar matahari langsung.',
      'Gunakan kembali (re-apply) setiap 2–3 jam jika beraktivitas di luar ruangan.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'skin-barrier-recovery',
    title: 'Strategi Pemulihan Skin Barrier yang Rusak dalam 4 Minggu',
    category: 'Kesehatan Kulit',
    readTime: '5 menit baca',
    author: 'Tim Riset GlowGuide',
    date: '18 Nov 2026',
    summary: 'Wajah terasa perih saat cuci muka atau mendadak beruntusan kemerahan? Simak langkah pertolongan pertama untuk memulihkan dinding pelindung kulit Anda.',
    content: [
      'Lapisan terluar kulit (stratum korneum) berfungsi sebagai perisai dari bakteri dan penahan air agar tidak menguap. Ketika Anda terlalu bersemangat menggunakan terlalu banyak serum eksfoliasi atau sabun dengan busa keras, lapisan semen pelindung (ceramide, fatty acids, cholesterol) ini akan tergores.',
      'Gejala skin barrier rusak meliputi rasa perih saat terkena produk lembut sekalipun, kulit bersisik namun mengilap kaku, kemerahan, dan rentan breakout secara mendadak.',
      'Solusi utamanya adalah menerapkan "Skincare Diet": hentikan semua zat aktif asam (AHA, BHA, Retinol, Vitamin C dosis tinggi) dan kembali ke 3 pilar dasar: Gentle Cleanser, Barrier Moisturizer, dan Sunscreen.'
    ],
    tips: [
      'Cari pelembap dengan kandungan 5X Ceramide, Panthenol, dan Hyaluronic Acid.',
      'Hindari penggunaan air panas saat mencuci muka.',
      'Lakukan istirahat eksfoliasi selama 2 sampai 4 minggu hingga rasa perih benar-benar hilang.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'layering-active-ingredients',
    title: 'Aturan Aman Layering Bahan Aktif: Mana yang Boleh dan Dilarang Dicampur',
    category: 'Tips Bahan Aktif',
    readTime: '4 menit baca',
    author: 'Tim Formulator GlowGuide',
    date: '15 Nov 2026',
    summary: 'Jangan buang uang Anda untuk produk yang saling menetralkan atau malah menimbulkan iritasi kulit karena salah kombinasi.',
    content: [
      'Menggabungkan skincare aktif membutuhkan pemahaman sinergi kimiawi dasar. Sebagai contoh, Niacinamide dan Hyaluronic Acid adalah pasangan terbaik yang sangat aman digunakan bersama pelembap apa pun.',
      'Sebaliknya, mencampurkan Retinol bersamaan dengan Salicylic Acid (BHA) atau Glycolic Acid (AHA) dalam satu waktu dapat menyebabkan iritasi parah, pengelupasan berlebih, dan merusak pelindung kulit.',
      'Jika Anda memiliki beberapa produk aktif, gunakan metode pembagian waktu (Skin Cycling): gunakan Vitamin C di pagi hari, asam eksfoliasi di malam pertama, retinoid di malam kedua, dan istirahat dengan fokus hidrasi di malam ketiga dan keempat.'
    ],
    tips: [
      'Kombinasi Ramah: Niacinamide + Ceramide, Hyaluronic Acid + Panthenol, Centella + BHA.',
      'Kombinasi Berisiko: Retinol + AHA/BHA tinggi, Benzoyl Peroxide + Retinol.',
      'Beri jeda waktu 1–2 menit antar lapisan produk agar terserap optimal.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&auto=format&fit=crop&q=80'
  }
];

export default SKINCARE_ARTICLES;
