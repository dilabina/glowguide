export interface IngredientInfo {
  name: string;
  category: 'hydrator' | 'barrier_repair' | 'exfoliant' | 'brightener' | 'acne_fighter' | 'soother';
  suitableForSkinTypes: string[];
  targetedConcerns: string[];
  benefits: string;
  cautions?: string;
  conflictWith?: string[];
  isGentle: boolean;
}

export const INGREDIENTS_DATABASE: IngredientInfo[] = [
  {
    name: 'Niacinamide (Vitamin B3)',
    category: 'brightener',
    suitableForSkinTypes: ['berminyak', 'kombinasi', 'normal', 'kering'],
    targetedConcerns: ['jerawat', 'bekas_jerawat', 'kulit_kusam', 'minyak_berlebih', 'warna_tidak_merata'],
    benefits: 'Mengatur produksi sebum, menyamarkan noda hitam bekas jerawat, meratakan warna kulit, dan memperkuat skin barrier.',
    cautions: 'Konsentrasi ideal untuk pemula adalah 2%–5%. Konsentrasi 10% ke atas berpotensi menimbulkan sensasi tingling atau kemerahan pada kulit sensitif.',
    isGentle: true
  },
  {
    name: 'Salicylic Acid (BHA)',
    category: 'exfoliant',
    suitableForSkinTypes: ['berminyak', 'kombinasi'],
    targetedConcerns: ['jerawat', 'komedo', 'minyak_berlebih'],
    benefits: 'Asam larut minyak yang mampu menembus jauh ke dalam pori-pori untuk melarutkan sumbatan sebum dan sel kulit mati.',
    cautions: 'Gunakan 2–3 kali seminggu pada awalnya. Jangan digabung bersamaan dengan Retinoid atau scrub fisik dalam satu rutinitas malam.',
    conflictWith: ['Retinoid / Retinol', 'Scrub fisik kasar'],
    isGentle: false
  },
  {
    name: 'Hyaluronic Acid',
    category: 'hydrator',
    suitableForSkinTypes: ['kering', 'normal', 'kombinasi', 'berminyak'],
    targetedConcerns: ['kulit_kering', 'kulit_kusam', 'skin_barrier_rusak'],
    benefits: 'Humektan kuat yang mampu mengikat molekul air hingga 1000 kali beratnya, memberikan kekenyalan dan hidrasi mendalam.',
    cautions: 'Aplikasikan pada kulit yang agak lembap (damp skin), lalu kunci dengan pelembap agar tidak menarik kelembapan keluar.',
    isGentle: true
  },
  {
    name: 'Ceramide',
    category: 'barrier_repair',
    suitableForSkinTypes: ['kering', 'normal', 'kombinasi', 'berminyak'],
    targetedConcerns: ['skin_barrier_rusak', 'kulit_kering', 'kulit_sensitif'],
    benefits: 'Merupakan komponen lipid utama (50%) dari lapisan pelindung kulit alami. Mengunci kelembapan dan menahan iritan luar.',
    cautions: 'Sangat aman dan cocok dipadukan dengan hampir semua jenis bahan aktif.',
    isGentle: true
  },
  {
    name: 'Panthenol (Pro-Vitamin B5)',
    category: 'barrier_repair',
    suitableForSkinTypes: ['kering', 'sensitif', 'normal', 'kombinasi', 'berminyak'],
    targetedConcerns: ['skin_barrier_rusak', 'kulit_sensitif', 'kulit_kering', 'jerawat'],
    benefits: 'Menenangkan kemerahan, mempercepat penyembuhan jaringan kulit, serta menjaga elastisitas dan hidrasi stratum korneum.',
    isGentle: true
  },
  {
    name: 'Glycerin',
    category: 'hydrator',
    suitableForSkinTypes: ['berminyak', 'kering', 'kombinasi', 'normal'],
    targetedConcerns: ['kulit_kering', 'skin_barrier_rusak', 'kulit_kusam'],
    benefits: 'Humektan dasar alami berbobot molekul rendah yang ramah kulit dan menjaga hidrasi tanpa memicu timbulnya komedo.',
    isGentle: true
  },
  {
    name: 'Centella Asiatica (Cica)',
    category: 'soother',
    suitableForSkinTypes: ['berminyak', 'kering', 'kombinasi', 'normal'],
    targetedConcerns: ['jerawat', 'kulit_sensitif', 'skin_barrier_rusak'],
    benefits: 'Antiinflamasi alami kaya Madecassoside yang meredakan jerawat meradang, menenangkan rasa perih, dan regenerasi luka.',
    isGentle: true
  },
  {
    name: 'Retinoid (Retinol / HPR)',
    category: 'exfoliant',
    suitableForSkinTypes: ['normal', 'berminyak', 'kombinasi'],
    targetedConcerns: ['komedo', 'bekas_jerawat', 'kulit_kusam'],
    benefits: 'Merangsang pergantian sel kulit baru, memudarkan garis halus, membersihkan mikro-komedo, dan meratakan tekstur kulit.',
    cautions: 'PERHATIAN KHUSUS: Hanya gunakan pada malam hari, mulai dari konsentrasi terendah 1-2 kali seminggu. Wajib gunakan sunscreen di pagi hari. Hindari jika sedang hamil atau menyusui.',
    conflictWith: ['AHA / BHA / Salicylic Acid', 'Benzoyl Peroxide', 'Vitamin C murni (Ascorbic Acid)'],
    isGentle: false
  },
  {
    name: 'Benzoyl Peroxide',
    category: 'acne_fighter',
    suitableForSkinTypes: ['berminyak', 'kombinasi'],
    targetedConcerns: ['jerawat'],
    benefits: 'Zat antibakteri kuat yang membunuh bakteri penyebab jerawat (C. acnes) dan mengeringkan mata jerawat yang sedang bernanah.',
    cautions: 'BAHAN OBAT JERAWAT: Gunakan hanya sebagai spot treatment totol tipis pada benjolan jerawat yang meradang, bukan untuk dioleskan ke seluruh wajah. Hindari mencampurnya dengan Retinol.',
    conflictWith: ['Retinoid / Retinol', 'Bahan eksfoliasi keras'],
    isGentle: false
  },
  {
    name: 'Vitamin C (Ascorbic Acid / Derivatives)',
    category: 'brightener',
    suitableForSkinTypes: ['normal', 'kombinasi', 'kering'],
    targetedConcerns: ['kulit_kusam', 'bekas_jerawat', 'warna_tidak_merata'],
    benefits: 'Antioksidan kuat yang melawan radikal bebas sinar matahari, memicu produksi kolagen, dan mencerahkan bintik gelap.',
    cautions: 'Gunakan di pagi hari sebelum sunscreen. Bagi kulit sensitif, gunakan turunan stabil (seperti Ethyl Ascorbic Acid) daripada L-Ascorbic murni.',
    conflictWith: ['AHA/BHA konsentrasi tinggi', 'Retinol dalam rutinitas yang sama'],
    isGentle: false
  },
  {
    name: 'Azelaic Acid',
    category: 'brightener',
    suitableForSkinTypes: ['berminyak', 'kombinasi', 'normal', 'kering'],
    targetedConcerns: ['bekas_jerawat', 'jerawat', 'warna_tidak_merata', 'kulit_sensitif'],
    benefits: 'Menghambat pembentukan pigmen gelap, menenangkan kemerahan (eritema / PIE), dan membersihkan pori secara ramah kulit.',
    cautions: 'Bisa menimbulkan rasa gatal ringan sesaat saat awal pemakaian, namun tergolong bahan yang sangat aman untuk kulit sensitif.',
    isGentle: true
  }
];

export const INGREDIENT_SAFETY_RULES = [
  {
    rule: "Pemisahan Retinoid & Asam Eksfoliasi (AHA/BHA)",
    description: "Jangan mencampurkan Retinol/Retinoid bersamaan dengan Salicylic Acid atau Glycolic Acid di malam yang sama untuk menghindari iritasi parah dan pengelupasan berlebih.",
    solution: "Gunakan metode 'Skin Cycling' atau selang-seling hari (misal: Senin BHA, Rabu Retinol, hari lainnya fokus hidrasi barrier)."
  },
  {
    rule: "Aturan Benzoyl Peroxide sebagai Obat Totol",
    description: "Benzoyl Peroxide adalah bahan obat jerawat yang sangat efektif membunuh bakteri, namun berpotensi membuat kulit kering dan mengelupas jika dioleskan ke seluruh wajah.",
    solution: "Aplikasikan hanya setitik pada mata jerawat aktif (spot treatment) setelah pelembap meresap."
  },
  {
    rule: "Prioritas Pemulihan Lapisan Pelindung (Skin Barrier)",
    description: "Ketika skin barrier terganggu (kulit terasa perih atau merah saat kena air), hentikan semua bahan aktif pencerah dan eksfoliasi kuat.",
    solution: "Fokuskan rutinitas hanya pada Cleanser lembut + Pelembap Ceramide & Panthenol + Sunscreen hingga barrier pulih (2-4 minggu)."
  },
  {
    rule: "Uji Tempel (Patch Test) Wajib",
    description: "Sebelum mencoba produk dengan kandungan aktif baru, oleskan sedikit produk di area belakang telinga atau rahang bagian dalam selama 24 jam.",
    solution: "Jika tidak timbul gatal, panas, atau ruam merah dalam 24-48 jam, produk aman digunakan bertahap pada wajah."
  }
];

export default INGREDIENTS_DATABASE;
