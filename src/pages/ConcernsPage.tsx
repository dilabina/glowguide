import React, { useState } from 'react';
import { 
  Layers, 
  Check, 
  Sparkles, 
  ArrowRight, 
  AlertTriangle
} from 'lucide-react';
import { SKIN_CONCERNS } from '../data/concerns';
import { INGREDIENT_SAFETY_RULES } from '../data/ingredients';
import { LOCAL_SKINCARE_PRODUCTS } from '../data/products';
import { SkinConcernId, Product } from '../types';
import { ProductCard } from '../components/ProductCard';
import { DisclaimerBanner } from '../components/DisclaimerBanner';

interface Props {
  selectedConcerns: SkinConcernId[];
  onToggleConcern: (id: SkinConcernId) => void;
  onClearConcerns: () => void;
  onNavigateToRecommendations: () => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onViewProductDetail: (product: Product) => void;
  customImages?: Record<string, string>;
  onOpenChangeImage?: (product: Product) => void;
}

export const ConcernsPage: React.FC<Props> = ({
  selectedConcerns,
  onToggleConcern,
  onClearConcerns,
  onNavigateToRecommendations,
  favorites,
  onToggleFavorite,
  onViewProductDetail,
  customImages = {},
  onOpenChangeImage,
}) => {
  const [activeConcernDetailId, setActiveConcernDetailId] = useState<SkinConcernId>(
    selectedConcerns[0] || 'jerawat'
  );

  const activeConcern = SKIN_CONCERNS.find(c => c.id === activeConcernDetailId) || SKIN_CONCERNS[0];

  const targetedLocalProducts = LOCAL_SKINCARE_PRODUCTS.filter(p => 
    p.targetConcerns.includes(activeConcern.id)
  ).slice(0, 4);

  return (
    <div className="space-y-12 pb-16 max-w-7xl mx-auto">
      
      {/* Title Header */}
      <div className="text-center space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-[#D99AAF]">
          Identifikasi Masalah & Kandungan Bertarget
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#5C3F47]">
          Analisis Permasalahan Kulit Wajah
        </h1>
        <p className="text-xs sm:text-sm text-[#8E6B75] max-w-2xl mx-auto">
          Pilih satu atau beberapa permasalahan kulit yang sedang Anda alami untuk membedah penyebab biologis, kandungan yang terbukti efektif, serta produk lokal pilihan.
        </p>
      </div>

      {/* Safety Notice */}
      <DisclaimerBanner />

      {/* SECTION 1: MULTI-SELECT CONCERNS GRID */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#D99AAF]" />
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#5C3F47]">
              Pilih Permasalahan Kulit Anda
            </h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#F8DCE8] text-[#75545D] font-bold">
              {selectedConcerns.length} Terpilih
            </span>
          </div>

          {selectedConcerns.length > 0 && (
            <button
              onClick={onClearConcerns}
              className="text-xs font-semibold text-[#8E6B75] hover:text-[#5C3F47] underline"
            >
              Reset Pilihan
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {SKIN_CONCERNS.map((concern) => {
            const isSelected = selectedConcerns.includes(concern.id);
            return (
              <div
                key={concern.id}
                onClick={() => {
                  onToggleConcern(concern.id);
                  setActiveConcernDetailId(concern.id);
                }}
                className={`p-4 sm:p-5 rounded-2xl border transition-all duration-200 cursor-pointer flex items-start justify-between gap-3 ${
                  isSelected
                    ? 'bg-[#F8DCE8] border-[#D99AAF] shadow-xs'
                    : 'bg-white border-[#F8DCE8] hover:bg-[#FDF7F9] hover:border-[#D99AAF]'
                }`}
              >
                <div className="space-y-1.5 flex-1">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                    isSelected ? 'bg-white text-[#5C3F47]' : 'bg-[#F5EBDD] text-[#75545D]'
                  }`}>
                    {concern.badge}
                  </span>
                  <h3 className="font-bold text-sm sm:text-base text-[#5C3F47]">
                    {concern.name}
                  </h3>
                  <p className="text-xs text-[#8E6B75] line-clamp-2 leading-relaxed">
                    {concern.shortDesc}
                  </p>
                </div>

                <div className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                  isSelected
                    ? 'bg-[#75545D] border-[#75545D] text-white'
                    : 'border-[#D99AAF] bg-white'
                }`}>
                  {isSelected && <Check className="w-4 h-4 stroke-[2.5]" />}
                </div>
              </div>
            );
          })}
        </div>

        {selectedConcerns.length > 0 && (
          <div className="pt-2 flex justify-end">
            <button
              onClick={onNavigateToRecommendations}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#75545D] hover:bg-[#5C3F47] text-white text-xs font-semibold transition-all shadow-md"
            >
              <Sparkles className="w-4 h-4 text-[#F8DCE8]" />
              <span>Lanjut ke Rekomendasi Skincare Otomatis ({selectedConcerns.length} Masalah)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </section>

      {/* SECTION 2: DETAILED ANALYSIS VIEW FOR ACTIVE CONCERN */}
      <section className="bg-white rounded-3xl p-6 sm:p-10 border border-[#F8DCE8] shadow-glow-card space-y-8">
        
        {/* Tab selector for selected concerns or all concerns */}
        <div className="border-b border-[#F8DCE8] pb-4">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#8E6B75] block mb-2">
            Pilih Detail Permasalahan untuk Dipelajari:
          </span>
          <div className="flex flex-wrap gap-2">
            {SKIN_CONCERNS.map((c) => {
              const isActive = activeConcernDetailId === c.id;
              const isSelected = selectedConcerns.includes(c.id);
              return (
                <button
                  key={c.id}
                  onClick={() => setActiveConcernDetailId(c.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-[#75545D] text-white shadow-xs'
                      : 'bg-[#FDF7F9] text-[#75545D] border border-[#F8DCE8] hover:bg-[#F8DCE8]'
                  }`}
                >
                  {isSelected && <span className="w-2 h-2 rounded-full bg-[#D99AAF]"></span>}
                  <span>{c.name.split(' (')[0]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Detailed Breakdown Header */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#F8DCE8] text-[#5C3F47] text-xs font-bold">
              {activeConcern.badge}
            </span>
            {selectedConcerns.includes(activeConcern.id) && (
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                ✓ Masuk dalam pilihan Anda
              </span>
            )}
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#5C3F47]">
            {activeConcern.name}
          </h2>
          <p className="text-xs sm:text-sm text-[#75545D] leading-relaxed max-w-3xl">
            {activeConcern.explanation}
          </p>
        </div>

        {/* 4 Information Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Penyebab Umum */}
          <div className="bg-[#FFFDFB] rounded-2xl p-5 border border-[#F8DCE8] space-y-3">
            <h3 className="font-serif font-bold text-sm sm:text-base text-[#5C3F47] flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-[#F8DCE8] text-[#75545D] flex items-center justify-center text-xs font-bold">A</span>
              <span>Penyebab Umum</span>
            </h3>
            <ul className="space-y-2 text-xs text-[#75545D]">
              {activeConcern.causes.map((cause, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D99AAF] mt-1.5 shrink-0"></span>
                  <span className="leading-relaxed">{cause}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Kandungan yang Dapat Dipertimbangkan */}
          <div className="bg-[#FFFDFB] rounded-2xl p-5 border border-[#F8DCE8] space-y-3">
            <h3 className="font-serif font-bold text-sm sm:text-base text-[#5C3F47] flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-[#F5EBDD] text-[#75545D] flex items-center justify-center text-xs font-bold">B</span>
              <span>Kandungan Skincare yang Dianjurkan</span>
            </h3>
            <div className="space-y-1.5">
              {activeConcern.recommendedIngredients.map((ing, idx) => (
                <div key={idx} className="p-2.5 rounded-xl bg-[#F8DCE8]/50 border border-[#D99AAF]/30 text-xs font-semibold text-[#5C3F47]">
                  {ing}
                </div>
              ))}
            </div>
          </div>

          {/* Jenis Produk yang Diperlukan */}
          <div className="bg-[#FFFDFB] rounded-2xl p-5 border border-[#F8DCE8] space-y-3">
            <h3 className="font-serif font-bold text-sm sm:text-base text-[#5C3F47] flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-[#F8DCE8] text-[#75545D] flex items-center justify-center text-xs font-bold">C</span>
              <span>Jenis Produk yang Diperlukan</span>
            </h3>
            <div className="flex flex-wrap gap-2 pt-1">
              {activeConcern.requiredProductTypes.map((cat, idx) => (
                <span key={idx} className="capitalize px-3 py-1.5 rounded-xl bg-[#F5EBDD] text-[#75545D] text-xs font-bold border border-[#F8DCE8]">
                  {cat.replace('_', ' ')}
                </span>
              ))}
            </div>
            <p className="text-[11px] text-[#8E6B75] italic leading-relaxed pt-1">
              Fokuskan rutinitas Anda pada kategori di atas untuk hasil penanganan yang terarah.
            </p>
          </div>

          {/* Cara Penggunaan Produk */}
          <div className="bg-[#FFFDFB] rounded-2xl p-5 border border-[#F8DCE8] space-y-3">
            <h3 className="font-serif font-bold text-sm sm:text-base text-[#5C3F47] flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-[#F5EBDD] text-[#75545D] flex items-center justify-center text-xs font-bold">D</span>
              <span>Cara Penggunaan Produk</span>
            </h3>
            <p className="text-xs text-[#75545D] leading-relaxed bg-[#FDF7F9] p-3.5 rounded-xl border border-[#F8DCE8]">
              {activeConcern.usageInstructions}
            </p>
          </div>

        </div>

        {/* Caution Notice if any */}
        {activeConcern.cautionNotes && (
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl text-xs text-amber-900 space-y-1">
            <div className="flex items-center gap-2 font-bold text-amber-800">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <span>Perhatian Khusus Bahan Aktif</span>
            </div>
            <p className="leading-relaxed">
              {activeConcern.cautionNotes}
            </p>
          </div>
        )}

        {/* Local Product Recommendations for this concern */}
        <div className="space-y-4 pt-4 border-t border-[#F8DCE8]">
          <div className="flex items-center justify-between">
            <h3 className="font-serif font-bold text-lg text-[#5C3F47] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#D99AAF]" />
              <span>Rekomendasi Produk Lokal untuk {activeConcern.name.split(' (')[0]}</span>
            </h3>
            <span className="text-xs text-[#8E6B75]">
              Merek Lokal Terdaftar BPOM
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {targetedLocalProducts.map((prod) => (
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

      </section>

      {/* SECTION 3: ATURAN KESELAMATAN KANDUNGAN & JANGAN DIGABUNG SEKALIGUS */}
      <section className="bg-gradient-to-r from-[#FFFDFB] via-[#F8DCE8]/40 to-[#F5EBDD]/50 rounded-3xl p-6 sm:p-10 border border-[#F8DCE8] space-y-6">
        <div className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D99AAF]">
            Panduan Keselamatan Dermatologi
          </span>
          <h2 className="font-serif text-2xl font-bold text-[#5C3F47]">
            Aturan Kombinasi & Peringatan Bahan Aktif
          </h2>
          <p className="text-xs sm:text-sm text-[#8E6B75] max-w-2xl">
            Jangan menggunakan seluruh bahan aktif secara bersamaan! Kulit membutuhkan adaptasi dan beberapa zat kimiawi saling bertolak belakang jika dilayer sekaligus.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {INGREDIENT_SAFETY_RULES.map((rule, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-5 border border-[#F8DCE8] shadow-xs space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#5C3F47]">
                <AlertTriangle className="w-4 h-4 text-[#D99AAF] shrink-0" />
                <span>{rule.rule}</span>
              </div>
              <p className="text-xs text-[#8E6B75] leading-relaxed">
                {rule.description}
              </p>
              <div className="p-2.5 bg-[#F5EBDD]/60 rounded-xl text-[11px] font-medium text-[#75545D]">
                <strong>Solusi Aman:</strong> {rule.solution}
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default ConcernsPage;
