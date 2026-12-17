import React, { useState, useMemo } from 'react';
import { 
  Sparkles, 
  Compass, 
  Layers, 
  HelpCircle, 
  CheckCircle2, 
  AlertCircle
} from 'lucide-react';
import { UserProfile, ProductCategory, Product } from '../types';
import { getPersonalizedRecommendations } from '../services/recommendationEngine';
import { ProductCard } from '../components/ProductCard';
import { NavTab } from '../components/Navbar';
import { DisclaimerBanner } from '../components/DisclaimerBanner';

interface Props {
  userProfile: UserProfile;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onViewProductDetail: (product: Product) => void;
  onNavigate: (tab: NavTab) => void;
  customImages?: Record<string, string>;
  onOpenChangeImage?: (product: Product) => void;
}

export const RecommendationsPage: React.FC<Props> = ({
  userProfile,
  favorites,
  onToggleFavorite,
  onViewProductDetail,
  onNavigate,
  customImages = {},
  onOpenChangeImage,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'semua'>('semua');

  // Hitung rekomendasi produk terpersonalisasi
  const recommendations = useMemo(() => {
    return getPersonalizedRecommendations(
      userProfile.skinType,
      userProfile.selectedConcerns,
      userProfile.sensitivityLevel || 'normal'
    );
  }, [userProfile.skinType, userProfile.selectedConcerns, userProfile.sensitivityLevel]);

  // Filter berdasarkan kategori tab
  const filteredRecommendations = useMemo(() => {
    if (selectedCategory === 'semua') return recommendations;
    return recommendations.filter(r => r.product.category === selectedCategory);
  }, [recommendations, selectedCategory]);

  const categoryTabs: { id: ProductCategory | 'semua'; label: string }[] = [
    { id: 'semua', label: 'Semua Rekomendasi' },
    { id: 'pembersih', label: 'Pembersih Wajah' },
    { id: 'toner', label: 'Toner' },
    { id: 'serum', label: 'Serum' },
    { id: 'pelembap', label: 'Pelembap' },
    { id: 'tabir_surya', label: 'Tabir Surya' },
    { id: 'masker', label: 'Masker Wajah' },
  ];

  return (
    <div className="space-y-10 pb-16 max-w-7xl mx-auto">
      
      {/* Title Header */}
      <div className="text-center space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-[#D99AAF]">
          Sistem Rekomendasi Skincare Cerdas
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#5C3F47]">
          Rekomendasi Produk Skincare Khusus untuk Anda
        </h1>
        <p className="text-xs sm:text-sm text-[#8E6B75] max-w-2xl mx-auto">
          Dihitung berdasarkan sinergi jenis kulit, permasalahan yang aktif, serta tekstur formula 11 merek lokal Indonesia tanpa bias sponsor.
        </p>
      </div>

      {/* Safety Notice */}
      <DisclaimerBanner />

      {/* Profile Summary Card / Re-configure Bar */}
      <div className="bg-white rounded-3xl p-5 sm:p-7 border border-[#F8DCE8] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        <div className="space-y-1.5">
          <span className="text-[10px] uppercase font-bold text-[#8E6B75] tracking-wider block">
            Profil Kulit Acuan Rekomendasi
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {userProfile.skinType ? (
              <span className="px-3 py-1 rounded-xl bg-[#F8DCE8] text-[#5C3F47] text-xs font-bold capitalize">
                Jenis: Kulit {userProfile.skinType}
              </span>
            ) : (
              <span className="px-3 py-1 rounded-xl bg-amber-50 text-amber-800 text-xs font-medium border border-amber-200">
                Belum Analisis Jenis Kulit
              </span>
            )}

            {userProfile.sensitivityLevel && (
              <span className="px-3 py-1 rounded-xl bg-[#F5EBDD] text-[#75545D] text-xs font-semibold">
                Sensitivitas: {userProfile.sensitivityLevel.replace('_', ' ')}
              </span>
            )}

            <span className="px-3 py-1 rounded-xl bg-[#FFFDFB] border border-[#F8DCE8] text-[#75545D] text-xs font-medium">
              {userProfile.selectedConcerns.length} Permasalahan Dipilih
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => onNavigate('analisis')}
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl bg-[#FDF7F9] text-[#75545D] hover:bg-[#F8DCE8] transition-colors border border-[#F8DCE8]"
          >
            <Compass className="w-3.5 h-3.5 text-[#D99AAF]" />
            <span>Ubah Jenis Kulit</span>
          </button>
          <button
            onClick={() => onNavigate('permasalahan')}
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl bg-[#FDF7F9] text-[#75545D] hover:bg-[#F8DCE8] transition-colors border border-[#F8DCE8]"
          >
            <Layers className="w-3.5 h-3.5 text-[#D99AAF]" />
            <span>Ubah Masalah</span>
          </button>
        </div>

      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categoryTabs.map((tab) => {
          const isActive = selectedCategory === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setSelectedCategory(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-[#75545D] text-white shadow-xs'
                  : 'bg-white text-[#75545D] border border-[#F8DCE8] hover:bg-[#F8DCE8]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Recommendations List / State */}
      {filteredRecommendations.length > 0 ? (
        <div className="space-y-6">
          <div className="flex items-center justify-between text-xs text-[#8E6B75]">
            <span>Menemukan <strong>{filteredRecommendations.length}</strong> produk lokal yang selaras</span>
            <span className="italic">*Disusun menurut skor kecocokan tertinggi</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredRecommendations.map((match) => (
              <ProductCard
                key={match.product.id}
                product={match.product}
                isFavorite={favorites.includes(match.product.id)}
                onToggleFavorite={onToggleFavorite}
                onViewDetail={onViewProductDetail}
                matchScore={match.matchScore}
                customReason={match.reasons[0]}
                displayImage={customImages[match.product.id]}
                onOpenChangeImage={onOpenChangeImage}
              />
            ))}
          </div>

          {/* Section: Mengapa Produk Ini Cocok untuk Kulitmu? */}
          <div className="bg-gradient-to-r from-[#FFFDFB] via-[#F8DCE8]/40 to-[#F5EBDD]/50 rounded-3xl p-6 sm:p-10 border border-[#F8DCE8] space-y-6 mt-12">
            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-widest text-[#D99AAF] flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4 text-[#D99AAF]" />
                <span>Transparansi Algoritma</span>
              </span>
              <h2 className="font-serif text-2xl font-bold text-[#5C3F47]">
                Mengapa Produk Ini Cocok untuk Kulitmu?
              </h2>
              <p className="text-xs sm:text-sm text-[#8E6B75] max-w-2xl">
                GlowGuide mengevaluasi produk bukan berdasarkan popularitas viral semata, melainkan melalui 5 parameter kompatibilitas dermatologi:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="bg-white rounded-2xl p-4 border border-[#F8DCE8] space-y-1.5">
                <div className="flex items-center gap-2 font-bold text-xs text-[#5C3F47]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Kesesuaian Kandungan Aktif</span>
                </div>
                <p className="text-[11px] text-[#8E6B75] leading-relaxed">
                  Bahan kunci (Niacinamide, BHA, Ceramide, Cica) menargetkan langsung sumber pemicu permasalahan Anda.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-4 border border-[#F8DCE8] space-y-1.5">
                <div className="flex items-center gap-2 font-bold text-xs text-[#5C3F47]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Kompatibilitas Tekstur Kulit</span>
                </div>
                <p className="text-[11px] text-[#8E6B75] leading-relaxed">
                  Formula water-gel untuk kulit berminyak agar pori bernapas, dan krim pelembap kaya lipid untuk kulit kering dehidrasi.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-4 border border-[#F8DCE8] space-y-1.5">
                <div className="flex items-center gap-2 font-bold text-xs text-[#5C3F47]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Pencegahan Risiko Iritasi</span>
                </div>
                <p className="text-[11px] text-[#8E6B75] leading-relaxed">
                  Menyaring bahan-bahan yang terlalu abrasif jika kulit Anda terdeteksi memiliki sensitivitas tinggi.
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Fallback Empty State jika tidak ditemukan kecocokan */
        <div className="bg-white rounded-3xl p-10 sm:p-14 border border-[#F8DCE8] text-center space-y-5 max-w-xl mx-auto shadow-xs">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-[#F8DCE8] flex items-center justify-center text-[#75545D]">
            <AlertCircle className="w-8 h-8 text-[#D99AAF]" />
          </div>
          <div className="space-y-1.5">
            <h3 className="font-serif text-2xl font-bold text-[#5C3F47]">
              Belum Ada Rekomendasi yang Cukup Sesuai
            </h3>
            <p className="text-xs text-[#8E6B75] leading-relaxed">
              Kombinasi filter jenis kulit atau kategori produk yang Anda pilih saat ini belum menghasilkan produk dengan skor kecocokan yang memenuhi standar keamanan kami.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            <button
              onClick={() => setSelectedCategory('semua')}
              className="px-5 py-2.5 rounded-xl bg-[#F8DCE8] hover:bg-[#D99AAF] text-[#5C3F47] hover:text-white text-xs font-semibold transition-colors"
            >
              Tampilkan Semua Kategori
            </button>
            <button
              onClick={() => onNavigate('katalog')}
              className="px-5 py-2.5 rounded-xl bg-[#75545D] hover:bg-[#5C3F47] text-white text-xs font-semibold transition-colors"
            >
              Lihat Seluruh Katalog Produk
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default RecommendationsPage;
