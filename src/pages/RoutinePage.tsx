import React, { useState } from 'react';
import { 
  Sun, 
  Moon, 
  Clock, 
  Compass
} from 'lucide-react';
import { UserProfile, Product, RoutineStepInfo } from '../types';
import { LOCAL_SKINCARE_PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { DisclaimerBanner } from '../components/DisclaimerBanner';

interface Props {
  userProfile: UserProfile;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onViewProductDetail: (product: Product) => void;
  onNavigateToAnalysis: () => void;
  customImages?: Record<string, string>;
  onOpenChangeImage?: (product: Product) => void;
}

export const RoutinePage: React.FC<Props> = ({
  userProfile,
  favorites,
  onToggleFavorite,
  onViewProductDetail,
  onNavigateToAnalysis,
  customImages = {},
  onOpenChangeImage,
}) => {
  const [activeRoutine, setActiveRoutine] = useState<'pagi' | 'malam'>('pagi');

  const morningSteps: RoutineStepInfo[] = [
    {
      step: 1,
      title: 'Pembersih Wajah (Gentle Cleanser)',
      category: 'pembersih',
      purpose: 'Membersihkan keringat, sisa sebum semalaman, dan debu bantal tanpa membuat kulit kesat atau kering.',
      howToUse: 'Basahi wajah dengan air biasa, busakan pembersih di telapak tangan, pijat melingkar selama 30–60 detik, lalu bilas bersih.',
      tips: 'Gunakan pembersih ber-pH rendah (5.0 - 5.5) yang tidak merusak skin barrier.'
    },
    {
      step: 2,
      title: 'Pelembap (Moisturizer Gel / Cream)',
      category: 'pelembap',
      purpose: 'Menjaga hidrasi stratum korneum dan mempersiapkan kulit agar tidak dehidrasi di bawah sengatan matahari atau AC.',
      howToUse: 'Ambil pelembap sebesar biji jagung, ratakan ke seluruh wajah dan leher, tunggu 1–2 menit hingga meresap sebelum tabir surya.',
      waitTime: '1-2 menit',
      tips: userProfile.skinType === 'berminyak' 
        ? 'Pilih pelembap bertekstur gel air (water-gel) yang ringan dan oil-free.' 
        : 'Pilih pelembap berkandungan Ceramide dan Hyaluronic Acid untuk mengunci kelembapan.'
    },
    {
      step: 3,
      title: 'Tabir Surya (Sunscreen Minimal SPF 35)',
      category: 'tabir_surya',
      purpose: 'Langkah paling krusial! Melindungi jaringan kolagen dari radiasi UVA & UVB penyebab penuaan dini, flek, dan kanker kulit.',
      howToUse: 'Aplikasikan sebanyak 2 ruas jari secara merata ke seluruh wajah dan leher 15 menit sebelum terpapar sinar matahari.',
      waitTime: 'Wajib setiap pagi',
      tips: 'Aplikasikan ulang (re-apply) setiap 2–3 jam jika beraktivitas di luar ruangan.'
    }
  ];

  const nightSteps: RoutineStepInfo[] = [
    {
      step: 1,
      title: 'Pembersih Wajah (Double Cleansing / Facial Wash)',
      category: 'pembersih',
      purpose: 'Mengangkat sisa tabir surya tahan air, debu polusi jalanan, dan sebum yang menyumbat pori setelah beraktivitas seharian.',
      howToUse: 'Jika memakai tabir surya tebal, dahului dengan micellar water/cleansing oil, lalu cuci dengan facial cleanser secara lembut.',
      tips: 'Hindari menggosok wajah terlalu kasar dengan spons atau scrub abrasif.'
    },
    {
      step: 2,
      title: 'Serum / Perawatan Tambahan (Treatment Step)',
      category: 'serum',
      purpose: 'Memberikan nutrisi konsentrat tinggi (misal Niacinamide, Salicylic Acid, atau Centella Asiatica) saat kulit beristirahat.',
      howToUse: 'Teteskan 2–3 tetes serum, ratakan lembut dengan tepukan jari ke seluruh wajah. Hindari menggesek area bawah mata.',
      waitTime: '1 menit meresap',
      tips: 'Sesuaikan serum dengan target: BHA untuk komedo/jerawat, Niacinamide untuk bekas jerawat, Ceramide untuk barrier rusak.'
    },
    {
      step: 3,
      title: 'Pelembap Malam (Night Barrier Seal)',
      category: 'pelembap',
      purpose: 'Mengunci seluruh lapisan hidrasi serum dan mencegah Transepidermal Water Loss (TEWL) saat Anda tidur semalaman.',
      howToUse: 'Aplikasikan sedikit lebih tebal dari siang hari ke seluruh wajah hingga area leher.',
      tips: 'Malam hari adalah masa regenerasi sel kulit terbaik. Pastikan barrier terkunci rapat.'
    }
  ];

  const currentSteps = activeRoutine === 'pagi' ? morningSteps : nightSteps;

  const getProductsForCategory = (cat: string) => {
    return LOCAL_SKINCARE_PRODUCTS.filter(p => {
      const matchCat = p.category === cat;
      const matchSkin = userProfile.skinType ? p.suitableSkinTypes.includes(userProfile.skinType) : true;
      return matchCat && matchSkin;
    }).slice(0, 2);
  };

  return (
    <div className="space-y-10 pb-16 max-w-5xl mx-auto">
      
      {/* Title Header */}
      <div className="text-center space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-[#D99AAF]">
          Panduan Urutan Penggunaan Harian
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#5C3F47]">
          Rutinitas Skincare Pagi & Malam Hari
        </h1>
        <p className="text-xs sm:text-sm text-[#8E6B75] max-w-xl mx-auto">
          Disiplin urutan pemakaian adalah kunci utama efektivitas skincare. Ikuti panduan langkah demi langkah yang disesuaikan dengan jenis kulit Anda.
        </p>
      </div>

      {/* Safety Notice */}
      <DisclaimerBanner compact />

      {/* Routine Mode Switcher (Pagi vs Malam) */}
      <div className="flex justify-center">
        <div className="bg-[#F5EBDD]/70 p-1.5 rounded-2xl border border-[#F8DCE8] inline-flex gap-2">
          <button
            onClick={() => setActiveRoutine('pagi')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeRoutine === 'pagi'
                ? 'bg-white text-[#5C3F47] shadow-xs'
                : 'text-[#75545D] hover:bg-white/60'
            }`}
          >
            <Sun className="w-4 h-4 text-amber-500 fill-amber-500" />
            <span>Rutinitas Pagi Hari</span>
          </button>

          <button
            onClick={() => setActiveRoutine('malam')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeRoutine === 'malam'
                ? 'bg-[#75545D] text-white shadow-xs'
                : 'text-[#75545D] hover:bg-white/60'
            }`}
          >
            <Moon className="w-4 h-4 text-[#F8DCE8] fill-[#F8DCE8]" />
            <span>Rutinitas Malam Hari</span>
          </button>
        </div>
      </div>

      {/* User Customization Banner */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#F8DCE8] flex items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#F8DCE8] flex items-center justify-center text-[#75545D] shrink-0">
            <Compass className="w-4 h-4 text-[#D99AAF]" />
          </div>
          <div>
            <span className="font-bold text-[#5C3F47] block">
              Rutinitas Disesuaikan untuk: {userProfile.skinType ? `Kulit ${userProfile.skinType.toUpperCase()}` : 'Semua Jenis Kulit'}
            </span>
            <span className="text-[#8E6B75]">
              {userProfile.selectedConcerns.length > 0 
                ? `Fokus Masalah: ${userProfile.selectedConcerns.join(', ').replace(/_/g, ' ')}`
                : 'Belum memilih fokus permasalahan khusus.'}
            </span>
          </div>
        </div>

        <button
          onClick={onNavigateToAnalysis}
          className="text-xs font-semibold text-[#D99AAF] hover:text-[#5C3F47] underline shrink-0"
        >
          Perbarui Profil
        </button>
      </div>

      {/* STEP BY STEP ROUTINE TIMELINE */}
      <div className="space-y-8">
        {currentSteps.map((stepInfo) => {
          const matchingProds = getProductsForCategory(stepInfo.category);
          return (
            <div
              key={stepInfo.step}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-[#F8DCE8] shadow-glow-card relative overflow-hidden"
            >
              {/* Step Badge */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#F8DCE8]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#F8DCE8] to-[#D99AAF] text-white flex items-center justify-center font-serif text-lg font-bold shadow-xs">
                    0{stepInfo.step}
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#D99AAF] tracking-wider block">
                      Langkah #{stepInfo.step} • {stepInfo.category.replace('_', ' ')}
                    </span>
                    <h3 className="font-serif font-bold text-lg sm:text-xl text-[#5C3F47]">
                      {stepInfo.title}
                    </h3>
                  </div>
                </div>

                {stepInfo.waitTime && (
                  <div className="flex items-center gap-1.5 text-xs text-[#8E6B75] bg-[#FDF7F9] px-3 py-1 rounded-full border border-[#F8DCE8] w-fit">
                    <Clock className="w-3.5 h-3.5 text-[#D99AAF]" />
                    <span>Jeda: {stepInfo.waitTime}</span>
                  </div>
                )}
              </div>

              {/* Explanations Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 text-xs text-[#75545D]">
                <div className="space-y-1 bg-[#FFFDFB] p-3.5 rounded-xl border border-[#F8DCE8]">
                  <span className="font-bold text-[#5C3F47] block text-[11px] uppercase">Fungsi Utama:</span>
                  <p className="leading-relaxed text-[#8E6B75]">{stepInfo.purpose}</p>
                </div>

                <div className="space-y-1 bg-[#FFFDFB] p-3.5 rounded-xl border border-[#F8DCE8]">
                  <span className="font-bold text-[#5C3F47] block text-[11px] uppercase">Cara Penggunaan:</span>
                  <p className="leading-relaxed text-[#8E6B75]">{stepInfo.howToUse}</p>
                </div>

                <div className="space-y-1 bg-[#F8DCE8]/40 p-3.5 rounded-xl border border-[#D99AAF]/40">
                  <span className="font-bold text-[#5C3F47] block text-[11px] uppercase flex items-center gap-1">
                    <span>Tips Dermatologi:</span>
                  </span>
                  <p className="leading-relaxed text-[#5C3F47]">{stepInfo.tips}</p>
                </div>
              </div>

              {/* Matching Local Products for this Step */}
              {matchingProds.length > 0 && (
                <div className="mt-6 pt-4 border-t border-[#F8DCE8]/70 space-y-3">
                  <span className="text-[11px] font-bold text-[#5C3F47] uppercase tracking-wider block">
                    Pilihan Produk Lokal untuk Langkah Ini:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {matchingProds.map((prod) => (
                      <ProductCard
                        key={prod.id}
                        product={prod}
                        isFavorite={favorites.includes(prod.id)}
                        onToggleFavorite={onToggleFavorite}
                        onViewDetail={onViewProductDetail}
                        displayImage={customImages[prod.id]}
                        onOpenChangeImage={onOpenChangeImage}
                      />
                    ))}
                  </div>
                </div>
              )}

            </div>
          );
        })}
      </div>

    </div>
  );
};

export default RoutinePage;
