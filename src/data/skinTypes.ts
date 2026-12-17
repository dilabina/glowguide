import { Question, SkinAnalysisResult, SkinType, SensitivityLevel } from '../types';

export const SKIN_ANALYSIS_QUESTIONS: Question[] = [
  {
    id: 1,
    question: "Bagaimana kondisi kulit setelah mencuci wajah dan menunggu sekitar 30–60 menit tanpa menggunakan produk?",
    options: [
      {
        text: "Terasa kering dan tertarik.",
        scores: { kering: 3 }
      },
      {
        text: "Terlihat berminyak.",
        scores: { berminyak: 3 }
      },
      {
        text: "Berminyak di bagian dahi, hidung, dan dagu.",
        scores: { kombinasi: 3 }
      },
      {
        text: "Terasa normal dan nyaman.",
        scores: { normal: 3 }
      }
    ]
  },
  {
    id: 2,
    question: "Seberapa sering wajah terlihat berminyak?",
    options: [
      {
        text: "Sangat sering.",
        scores: { berminyak: 3 }
      },
      {
        text: "Kadang-kadang.",
        scores: { normal: 1, kombinasi: 1 }
      },
      {
        text: "Hanya pada bagian tertentu.",
        scores: { kombinasi: 3 }
      },
      {
        text: "Hampir tidak pernah.",
        scores: { kering: 3 }
      }
    ]
  },
  {
    id: 3,
    question: "Bagaimana kondisi pori-pori wajah?",
    options: [
      {
        text: "Terlihat besar.",
        scores: { berminyak: 2 }
      },
      {
        text: "Terlihat kecil.",
        scores: { kering: 2 }
      },
      {
        text: "Terlihat besar di bagian hidung.",
        scores: { kombinasi: 2 }
      },
      {
        text: "Tidak terlalu terlihat.",
        scores: { normal: 2 }
      }
    ]
  },
  {
    id: 4,
    question: "Apakah kulit sering terasa kering atau mengelupas?",
    options: [
      {
        text: "Sering.",
        scores: { kering: 3 }
      },
      {
        text: "Kadang-kadang.",
        scores: { kering: 1, kombinasi: 1 }
      },
      {
        text: "Jarang.",
        scores: { normal: 1 }
      },
      {
        text: "Tidak pernah.",
        scores: { berminyak: 1 }
      }
    ]
  },
  {
    id: 5,
    question: "Apakah kulit mudah mengalami kemerahan atau iritasi?",
    options: [
      {
        text: "Sering.",
        scores: {},
        sensitivityScore: 3
      },
      {
        text: "Kadang-kadang.",
        scores: {},
        sensitivityScore: 2
      },
      {
        text: "Jarang.",
        scores: {},
        sensitivityScore: 1
      },
      {
        text: "Tidak pernah.",
        scores: {},
        sensitivityScore: 0
      }
    ]
  }
];

export const SKIN_TYPE_PROFILES: Record<SkinType, Omit<SkinAnalysisResult, 'skinType' | 'sensitivityLevel' | 'analyzedAt'>> = {
  berminyak: {
    characteristics: [
      "Produksi sebum berlebih di seluruh area wajah (dahi, hidung, pipi, dagu).",
      "Pori-pori cenderung tampak membesar dan mudah tersumbat.",
      "Wajah tampak mengkilap beberapa saat setelah cuci muka.",
      "Cenderung lebih rentan terhadap komedo dan jerawat."
    ],
    skinNeeds: [
      "Pengendalian sebum tanpa membuat kulit dehidrasi.",
      "Eksfoliasi pori lembut secara berkala (BHA / Salicylic Acid).",
      "Hidrasi berbahan dasar air (water-based) dan bertekstur gel ringan.",
      "Tabir surya bertekstur matte atau ringan non-comedogenic."
    ],
    recommendedIngredients: [
      "Niacinamide (mengontrol sebum & mencerahkan)",
      "Salicylic Acid (BHA, membersihkan pori)",
      "Glycerin (hidrasi ringan tanpa menyumbat pori)",
      "Tea Tree / Centella Asiatica (menenangkan kemerahan)",
      "Zinc PCA (mengatur produksi minyak)"
    ],
    careAdvice: [
      "Gunakan pembersih wajah bertekstur gel dengan surfaktan lembut, hindari cuci muka berlebihan (> 2 kali sehari).",
      "Tetap gunakan pelembap! Melewatkan pelembap justru memicu kelenjar minyak memproduksi lebih banyak sebum.",
      "Pilih produk berlabel 'oil-free' dan 'non-comedogenic'.",
      "Gunakan blotting paper saat siang hari daripada menumpuk bedak tebal."
    ]
  },
  kering: {
    characteristics: [
      "Kelenjar minyak memproduksi sedikit sebum alami.",
      "Kulit terasa kencang, tertarik, atau kasar setelah dibersihkan.",
      "Pori-pori sangat halus dan nyaris tak terlihat.",
      "Rentan terhadap garis halus dini, rasa perih, dan tekstur mengelupas."
    ],
    skinNeeds: [
      "Penguncian kelembapan mendalam (emolien & oklusif).",
      "Penguatan lapisan pelindung kulit (skin barrier).",
      "Pembersih wajah lembut tanpa busa berlebih (creamy cleanser).",
      "Perlindungan dari udara dingin atau ruangan ber-AC."
    ],
    recommendedIngredients: [
      "Hyaluronic Acid (menarik molekul air ke dalam kulit)",
      "Ceramide (memperbaiki dinding skin barrier)",
      "Glycerin (humektan alami penahan air)",
      "Panthenol / Vitamin B5 (menenangkan dan melembapkan)",
      "Shea Butter / Squalane (mengunci kelembapan tahan lama)"
    ],
    careAdvice: [
      "Hindari mencuci wajah dengan air panas karena dapat mengikis lapisan lipid alami kulit.",
      "Aplikasikan toner hidrasi dan pelembap saat kulit masih agak lembap (damp skin).",
      "Gunakan pelembap bertekstur krim kaya (rich cream) terutama di malam hari.",
      "Kurangi frekuensi eksfoliasi fisik (scrub kasar) dan gunakan eksfoliasi kimiawi lembut seperti Lactic Acid / PHA."
    ]
  },
  kombinasi: {
    characteristics: [
      "Zona T (dahi, hidung, dagu) berminyak dan pori-pori lebih terlihat.",
      "Area pipi cenderung normal, kering, atau bahkan sedikit mengelupas.",
      "Kebutuhan perawatan berbeda antara area tengah wajah dan area samping.",
      "Bisa mengalami komedo di hidung namun bersisik di tepi bibir/pipi."
    ],
    skinNeeds: [
      "Keseimbangan antara hidrasi area kering dan kontrol minyak area T-zone.",
      "Tekstur produk serbaguna: lotion ringan atau gel-cream yang seimbang.",
      "Multi-masking atau perawatan terfokus sesuai kebutuhan zona wajah.",
      "Pembersih pH seimbang yang membersihkan tanpa membuat pipi terasa kesat."
    ],
    recommendedIngredients: [
      "Niacinamide (menyeimbangkan minyak sekaligus memperkuat kelembapan)",
      "Glycerin (hidrasi seimbang untuk semua area)",
      "Centella Asiatica (menenangkan ketidakseimbangan)",
      "Hyaluronic Acid (hidrasi ringan tidak berat)",
      "Salicylic Acid (gunakan khusus di T-zone bila berpori besar)"
    ],
    careAdvice: [
      "Gunakan pelembap bertekstur gel-lotion ringan ke seluruh wajah, lalu tambahkan lapisan pelembap ekstra pada area pipi jika terasa kering.",
      "Eksfoliasi fokus pada area T-Zone 1–2 kali seminggu.",
      "Pilih tabir surya dengan hasil akhir velvet atau natural satin finish.",
      "Hindari pembersih wajah yang terlalu abrasif atau terlalu berminyak."
    ]
  },
  normal: {
    characteristics: [
      "Keseimbangan sebum dan kelembapan berada pada tingkat ideal.",
      "Tekstur kulit halus, lembut, dan elastisitas baik.",
      "Pori-pori berukuran wajar dan tidak mudah berjerawat.",
      "Tampilan wajah segar dan memiliki daya tahan yang baik terhadap faktor lingkungan."
    ],
    skinNeeds: [
      "Pemeliharaan fungsi pelindung kulit (skin barrier maintenance).",
      "Perlindungan harian dari radikal bebas dan sinar UV.",
      "Hidrasi konsisten untuk mempertahankan kekenyalan.",
      "Pembersihan rutin untuk mencegah penumpukan kotoran polusi."
    ],
    recommendedIngredients: [
      "Glycerin (menjaga hidrasi seimbang)",
      "Hyaluronic Acid (menjaga kadar air alami)",
      "Vitamin C / Niacinamide (antioksidan harian pencegah kusam)",
      "Ceramide (merawat keutuhan skin barrier)",
      "Peptides (menjaga elastisitas dan kekenyalan)"
    ],
    careAdvice: [
      "Pertahankan rutinitas dasar: Cleanser yang lembut, pelembap harian, dan tabir surya setiap pagi.",
      "Jangan terlalu sering mengganti produk aktif secara drastis.",
      "Lakukan eksfoliasi lembut 1 kali seminggu untuk mengangkat sel kulit mati.",
      "Jaga pola makan seimbang, minum cukup air putih, dan tidur teratur."
    ]
  }
};

export const SENSITIVITY_PROFILES: Record<SensitivityLevel, {
  label: string;
  badgeColor: string;
  description: string;
  cautions: string[];
}> = {
  sangat_sensitif: {
    label: "Sensitivitas Sangat Tinggi",
    badgeColor: "bg-red-100 text-red-800 border-red-200",
    description: "Kulit sangat reaktif, mudah memerah, perih, atau gatal saat terpapar zat tertentu, perubahan cuaca, atau produk baru.",
    cautions: [
      "Wajib lakukan uji tempel (patch test) di area belakang telinga atau rahang minimal 24–48 jam sebelum produk diaplikasikan penuh.",
      "Hindari produk dengan kandungan fragrance sintetis, essential oil pekat, pewarna tambahan, dan alkohol denat berkonsentrasi tinggi.",
      "Hindari menggabungkan beberapa bahan aktif eksfoliasi sekaligus (misal AHA + Retinol).",
      "Fokuskan perawatan pada pemulihan skin barrier dengan Ceramide, Panthenol, dan Centella Asiatica."
    ]
  },
  cukup_sensitif: {
    label: "Cenderung Sensitif",
    badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
    description: "Kulit sesekali menunjukkan tanda kemerahan atau sensasi tingling saat menggunakan bahan aktif konsentrasi tinggi atau saat terpapar sinar matahari terik.",
    cautions: [
      "Selalu perkenalkan bahan aktif baru satu per satu dengan jeda minimal 1-2 minggu.",
      "Gunakan teknik sandwiching (pelembap - bahan aktif - pelembap) saat memakai retinoid.",
      "Lakukan uji tempel sebelum mencoba produk berkadar asam tinggi.",
      "Gunakan tabir surya bertipe physical/hybrid yang nyaman untuk kulit reaktif."
    ]
  },
  normal: {
    label: "Toleran / Normal",
    badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-200",
    description: "Kulit memiliki daya tahan yang baik dan jarang mengalami reaksi kemerahan atau iritasi terhadap bahan skincare standar.",
    cautions: [
      "Meskipun kulit bertoleransi baik, tetap hindari over-eksfoliasi yang dapat merusak pelindung kulit.",
      "Gunakan tabir surya setiap pagi sebagai perlindungan wajib.",
      "Uji tempel tetap dianjurkan terutama saat mencoba formula berkonsentrasi tinggi pertama kali."
    ]
  }
};
