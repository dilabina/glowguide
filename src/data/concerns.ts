import { SkinConcernDetail } from '../types';

export const SKIN_CONCERNS: SkinConcernDetail[] = [
  {
    id: 'jerawat',
    name: 'Jerawat (Acne)',
    badge: 'Jerawat Aktif & Meradang',
    shortDesc: 'Penyumbatan pori oleh sebum, sel kulit mati, dan perkembangbiakan bakteri C. acnes yang memicu peradangan.',
    explanation: 'Jerawat adalah kondisi inflamasi folikel pilosebasea. Dapat bermanifestasi berupa papul (benjolan merah kecil), pustul (jerawat bernanah), nodul, maupun kista.',
    causes: [
      'Produksi sebum berlebih yang dipicu fluktuasi hormon atau stres.',
      'Penumpukan sel kulit mati (keratinisasi abnormal) yang menyumbat pori.',
      'Kolonisasi bakteri Cutibacterium acnes.',
      'Penggunaan produk komedogenik atau kebersihan layar ponsel/bantal yang kurang higienis.'
    ],
    recommendedIngredients: [
      'Salicylic Acid (BHA 0.5%–2%)',
      'Niacinamide (2%–5%)',
      'Tea Tree Oil / Centella Asiatica',
      'Benzoyl Peroxide (sebagai spot treatment obat jerawat bertarget, bukan untuk seluruh wajah)',
      'Zinc PCA'
    ],
    requiredProductTypes: ['pembersih', 'serum', 'pelembap', 'tabir_surya'],
    usageInstructions: 'Gunakan pembersih ber-pH rendah dengan kandungan Salicylic Acid. Lanjutkan dengan serum penenang (Niacinamide atau Centella Asiatica). Untuk Benzoyl Peroxide atau spot treatment, oleskan secara tipis HANYA pada mata jerawat yang sedang meradang setelah pelembap mengering. Gunakan tabir surya non-comedogenic di pagi hari.',
    cautionNotes: 'Benzoyl Peroxide adalah bahan aktif obat jerawat yang kuat; gunakan hanya sebagai totol jerawat sesuai petunjuk. Hindari memencet jerawat untuk mencegah infeksi sekunder dan bopeng permanen.'
  },
  {
    id: 'komedo',
    name: 'Komedo (Blackhead & Whitehead)',
    badge: 'Pori Tersumbat',
    shortDesc: 'Sumbatan sebum dan keratin di muara pori, baik terbuka dan teroksidasi (komedo hitam) maupun tertutup (komedo putih).',
    explanation: 'Komedo merupakan cikal bakal jerawat. Terjadi ketika sel kulit mati gagal mengelupas secara alami dan menyatu dengan minyak di dalam folikel pori.',
    causes: [
      'Eksfoliasi kulit yang tidak teratur atau tidak tuntas.',
      'Produksi minyak wajah yang tinggi di area T-zone.',
      'Sisa residu makeup, tabir surya waterproof yang tidak dibersihkan dengan double cleansing.',
      'Produk skincare dengan kandungan emolien berat (komedogenik).'
    ],
    recommendedIngredients: [
      'Salicylic Acid (BHA)',
      'Retinoid (Retinol / Gentle Granactive Retinoid)',
      'Clay Mask (Kaolin / Bentonite)',
      'Niacinamide',
      'LHA / PHA (eksfolian lembut)'
    ],
    requiredProductTypes: ['pembersih', 'toner', 'serum', 'masker'],
    usageInstructions: 'Terapkan double cleansing di malam hari terutama jika memakai tabir surya atau riasan. Gunakan toner BHA 2–3 kali seminggu. Gunakan clay mask 1–2 kali seminggu pada zona yang berkomedo. Retinoid dapat dipakai pada malam hari untuk mempercepat peremajaan sel pori.',
    cautionNotes: 'Retinoid membutuhkan adaptasi: mulai dengan konsentrasi rendah (0.1%-0.2%), pakai 2x seminggu, hanya di malam hari, dan wajib mengenakan sunscreen di pagi hari.'
  },
  {
    id: 'bekas_jerawat',
    name: 'Bekas Jerawat (PIH / PIE)',
    badge: 'Noda Hitam & Kemerahan',
    shortDesc: 'Bercak kehitaman akibat penumpukan melanin (PIH) atau kemerahan akibat pelebaran pembuluh kapiler pasca radang (PIE).',
    explanation: 'Setelah jerawat mereda, jaringan kulit mengalami proses penyembuhan. Hiperpigmentasi pasca inflamasi (PIH) menghasilkan noda cokelat/hitam, sementara eritema pasca inflamasi (PIE) meninggalkan jejak merah/keunguan.',
    causes: [
      'Memencet atau mengorek jerawat yang sedang meradang aktif.',
      'Paparan sinar ultraviolet matahari tanpa proteksi tabir surya yang memicu produksi melanin berlebih.',
      'Inflamasi mendalam pada dermis saat jerawat berukuran besar.'
    ],
    recommendedIngredients: [
      'Niacinamide (menghambat transfer melanin)',
      'Azelaic Acid (meredakan kemerahan & menyamarkan noda)',
      'Alpha Arbutin',
      'Vitamin C / Derivatnya',
      'Tranexamic Acid'
    ],
    requiredProductTypes: ['serum', 'pelembap', 'tabir_surya', 'toner'],
    usageInstructions: 'Gunakan serum pencerah yang mengandung Niacinamide atau Alpha Arbutin setiap pagi dan malam. Kunci paling penting adalah disiplin mengaplikasikan tabir surya minimal SPF 35 setiap 2-3 jam saat beraktivitas di siang hari agar noda tidak menggelap.',
    cautionNotes: 'Jangan menggabungkan Vitamin C dosis tinggi bersamaan dengan bahan eksfoliasi kuat pada kulit sensitif untuk menghindari peradangan berulang.'
  },
  {
    id: 'kulit_kusam',
    name: 'Kulit Kusam (Dull Skin)',
    badge: 'Kurang Bercahaya',
    shortDesc: 'Kulit tampak lelah, kehilangan kilau alami (glow), dan memiliki tekstur permukaan yang tidak memantulkan cahaya dengan baik.',
    explanation: 'Kulit kusam terjadi ketika siklus pergantian sel kulit melambat, menyebabkan tumpukan keratin mati menutupi lapisan kulit baru yang sehat di bawahnya.',
    causes: [
      'Penumpukan sel kulit mati karena jarang dieksfoliasi.',
      'Dehidrasi (kurangnya kadar air intraseluler).',
      'Paparan polusi, radikal bebas, dan stres harian.',
      'Kurang tidur dan kurang konsumsi air putih.'
    ],
    recommendedIngredients: [
      'Niacinamide (5%)',
      'Vitamin C (Ethyl Ascorbic Acid / Ascorbyl Glucoside)',
      'AHA (Glycolic Acid / Lactic Acid)',
      'Hyaluronic Acid (hidrasi instan plumpy)',
      'Galactomyces / Ferment Filtrate'
    ],
    requiredProductTypes: ['pembersih', 'toner', 'serum', 'pelembap', 'tabir_surya'],
    usageInstructions: 'Gunakan toner eksfoliasi AHA 1-2 kali seminggu pada malam hari. Setiap pagi, gunakan serum antioksidan Vitamin C yang diikuti oleh pelembap ringan dan tabir surya ber-SPF tinggi untuk melindungi kecerahan kulit dari radikal bebas.',
    cautionNotes: 'Jangan melakukan eksfoliasi setiap hari. Eksfoliasi berlebihan justru menyebabkan kulit dehidrasi kronis dan semakin kusam.'
  },
  {
    id: 'kulit_kering',
    name: 'Kulit Sangat Kering & Dehidrasi',
    badge: 'Dehidrasi & Bersisik',
    shortDesc: 'Kekurangan kadar air dan lipid alami yang membuat kulit terasa ketat, gatal, kasar, dan mudah mengelupas.',
    explanation: 'Kulit kering kronis menandakan fungsi lipid interseluler terganggu sehingga air menguap dengan cepat dari epidermis (Transepidermal Water Loss / TEWL tinggi).',
    causes: [
      'Kelenjar sebasea menghasilkan sedikit minyak pelindung.',
      'Berada terus-menerus di ruangan ber-AC atau iklim dingin.',
      'Mencuci muka dengan sabun berbusa keras (SLS tinggi) atau air bersuhu terlalu panas.',
      'Kurang asupan cairan harian.'
    ],
    recommendedIngredients: [
      'Hyaluronic Acid (Multi-molecular weight)',
      'Ceramide Complex (NP, AP, EOP)',
      'Glycerin',
      'Panthenol (Pro-Vitamin B5)',
      'Squalane / Shea Butter'
    ],
    requiredProductTypes: ['pembersih', 'toner', 'pelembap', 'tabir_surya'],
    usageInstructions: 'Gunakan pembersih berbasis susu atau gel tanpa busa berlebih. Oleskan toner hidrasi berlapis (metode layering) saat wajah masih agak basah. Kunci kelembapan dengan pelembap bertekstur krim oklusif pagi dan malam.',
    cautionNotes: 'Selalu aplikasikan produk pelembap humektan (Hyaluronic Acid/Glycerin) di atas kulit yang lembap, jangan pada kulit yang benar-benar kering kerontang.'
  },
  {
    id: 'warna_tidak_merata',
    name: 'Warna Kulit Tidak Merata (Uneven Tone)',
    badge: 'Sun Spots & Hiperpigmentasi',
    shortDesc: 'Perbedaan pigmentasi pada beberapa area wajah seperti belang akibat paparan sinar matahari, melasma, atau bekas radang.',
    explanation: 'Aktivitas enzim tirosinase yang tidak merata memproduksi pigmen melanin berlebih di area tertentu yang paling sering terpapar sinar matahari langsung.',
    causes: [
      'Paparan radiasi ultraviolet UVA & UVB tanpa proteksi yang cukup.',
      'Fluktuasi hormonal (misalnya melasma).',
      'Gesekan berulang (misal kacamata atau masker wajah).',
      'Polusi udara yang merangsang stres oksidatif melanosit.'
    ],
    recommendedIngredients: [
      'Alpha Arbutin',
      'Niacinamide',
      'Tranexamic Acid',
      'Kojic Acid / Licorice Extract',
      'Broad Spectrum Sunscreen Filters'
    ],
    requiredProductTypes: ['serum', 'pelembap', 'tabir_surya'],
    usageInstructions: 'Aplikasikan serum yang menggabungkan Niacinamide dan Alpha Arbutin atau Tranexamic Acid secara merata ke seluruh wajah dan leher. Selalu akhiri rutinitas pagi dengan tabir surya SPF 50 PA++++ minimal sebanyak 2 jari.',
    cautionNotes: 'Hasil perataan warna kulit membutuhkan waktu 4–8 minggu konsisten. Jangan gunakan produk pencerah ilegal yang mengandung hidrokuinon atau merkuri tanpa resep dokter!'
  },
  {
    id: 'kulit_sensitif',
    name: 'Kulit Sensitif & Mudah Iritasi',
    badge: 'Kemerahan & Reaktif',
    shortDesc: 'Respon hiper-reaktif kulit terhadap lingkungan, kosmetik, atau faktor luar yang ditandai sensasi panas, perih, dan kemerahan.',
    explanation: 'Ujung serabut saraf sensorik di bawah lapisan epidermis menjadi lebih mudah terstimulasi akibat menipisnya lapisan pelindung kulit luar (stratum korneum).',
    causes: [
      'Reaksi alergi atau intoleransi terhadap wewangian (fragrance), pengawet, atau pewarna sintetis.',
      'Perubahan cuaca ekstrem atau polusi tinggi.',
      'Riwayat dermatitis atopik, rosacea, atau eksim.',
      'Terlalu sering mencoba-coba produk baru dalam rentang waktu singkat.'
    ],
    recommendedIngredients: [
      'Centella Asiatica (Cica / Madecassoside)',
      'Panthenol (Pro-Vitamin B5)',
      'Ceramide',
      'Allantoin',
      'Mugwort Extract'
    ],
    requiredProductTypes: ['pembersih', 'toner', 'pelembap', 'tabir_surya'],
    usageInstructions: 'Gunakan produk dengan formula minimalis (fewer ingredients) dan berlabel hypoallergenic & fragrance-free. Hindari menggosok wajah dengan handuk kasar; tepuk-tepuk lembut dengan kain mikrofiber.',
    cautionNotes: 'Wajib melakukan uji tempel (patch test) pada bagian rahang atau belakang telinga selama 24 jam sebelum menggunakan produk ke seluruh wajah.'
  },
  {
    id: 'minyak_berlebih',
    name: 'Kulit Berminyak Berlebih (Excess Sebum)',
    badge: 'Kilap Berlebih & Shine',
    shortDesc: 'Hiperaktivitas kelenjar minyak yang membuat seluruh permukaan wajah basah mengkilap dalam hitungan menit setelah dibersihkan.',
    explanation: 'Kelenjar sebaceous memproduksi trigliserida dan squalene dalam jumlah yang melebihi kebutuhan hidrasi normal kulit, memicu pori tampak lebar dan makeup cepat luntur.',
    causes: [
      'Faktor genetik ukuran kelenjar sebasea.',
      'Pengaruh hormon androgen.',
      'Cuaca tropis yang panas dan lembap.',
      'Penggunaan pembersih wajah yang terlalu mengeringkan (stripping), memicu efek rebound produksi minyak.'
    ],
    recommendedIngredients: [
      'Niacinamide (mengatur produksi kelenjar sebum)',
      'Salicylic Acid (BHA)',
      'Zinc PCA',
      'Green Tea Extract',
      'Silica / Oil-absorber minerals'
    ],
    requiredProductTypes: ['pembersih', 'toner', 'pelembap', 'tabir_surya', 'masker'],
    usageInstructions: 'Cuci muka dengan gel cleanser pH 5.5. Gunakan toner pengontrol minyak berbahan Niacinamide atau Zinc. Pilih pelembap bertekstur gel air (water-gel) yang cepat meresap dan tabir surya ber-finish matte.',
    cautionNotes: 'Jangan mencuci muka lebih dari 2 kali sehari. Cuci muka berlebihan justru merusak kelembapan dasar kulit dan memicu produksi minyak semakin melimpah.'
  },
  {
    id: 'skin_barrier_rusak',
    name: 'Lapisan Pelindung Kulit Terganggu (Damaged Skin Barrier)',
    badge: 'Barrier Rusak & Perih',
    shortDesc: 'Rusaknya lapisan lipid stratum korneum sehingga kulit kehilangan perlindungan alami, terasa perih saat kena air, dan rentan breakout.',
    explanation: 'Skin barrier diibaratkan seperti dinding bata (sel korneosit) dan semen pelindung (lipid: ceramide, kolesterol, asam lemak). Saat lapisan pelindung ini retak, kelembapan menguap keluar dan bakteri serta polutan bebas masuk ke dalam.',
    causes: [
      'Over-eksfoliasi (terlalu sering memakai AHA/BHA atau scrub kasar).',
      'Penggunaan bahan aktif keras tanpa jeda atau mencampur retinol + asam eksfoliasi sekaligus.',
      'Paparan sinar matahari parah (sunburn).',
      'Penggunaan krim racikan abal-abal yang merusak struktur kulit.'
    ],
    recommendedIngredients: [
      'Ceramide (NP, AP, EOP)',
      'Panthenol (Pro-Vitamin B5)',
      'Glycerin',
      'Centella Asiatica',
      'Hyaluronic Acid'
    ],
    requiredProductTypes: ['pembersih', 'pelembap', 'tabir_surya'],
    usageInstructions: 'Hentikan sementara SEMUA bahan aktif eksfoliasi (AHA, BHA, Retinol, Vitamin C dosis tinggi). Kembali ke rutinitas dasar (Basic Skincare): Cleanser lembut non-stripping, pelembap kaya Ceramide & Panthenol, dan Physical Sunscreen saat keluar rumah.',
    cautionNotes: 'Fokuskan pemulihan minimal 2–4 minggu hingga kulit tidak lagi terasa perih atau panas saat terkena produk dasar sebelum kembali memperkenalkan bahan aktif baru.'
  }
];
