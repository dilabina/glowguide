import React, { useState } from 'react';
import { 
  User, 
  Sparkles, 
  RotateCcw, 
  Layers, 
  Heart, 
  Clock, 
  CheckCircle2, 
  Edit3, 
  Save, 
  Compass, 
  LogOut,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { UserProfile, SkinType, Product } from '../types';
import { NavTab } from '../components/Navbar';
import { LOCAL_SKINCARE_PRODUCTS } from '../data/products';
import { SENSITIVITY_PROFILES } from '../data/skinTypes';
import { DisclaimerBanner } from '../components/DisclaimerBanner';

interface Props {
  userProfile: UserProfile;
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
  onNavigate: (tab: NavTab) => void;
  onRetakeAnalysis: () => void;
  onLogout: () => void;
  onViewProductDetail: (product: Product) => void;
}

export const ProfilePage: React.FC<Props> = ({
  userProfile,
  onUpdateProfile,
  onNavigate,
  onRetakeAnalysis,
  onLogout,
  onViewProductDetail,
}) => {
  const [isEditingName, setIsEditingName] = useState(false);
  const [editedName, setEditedName] = useState(userProfile.name);

  const handleSaveName = () => {
    if (editedName.trim()) {
      onUpdateProfile({ name: editedName.trim() });
      setIsEditingName(false);
    }
  };

  const favoriteProducts = LOCAL_SKINCARE_PRODUCTS.filter(p => 
    userProfile.favoriteProductIds?.includes(p.id)
  );

  const skinTypeLabels: Record<SkinType, string> = {
    berminyak: 'Kulit Berminyak (Oily)',
    kering: 'Kulit Kering (Dry)',
    kombinasi: 'Kulit Kombinasi (Combination)',
    normal: 'Kulit Normal (Balanced)'
  };

  return (
    <div className="space-y-10 pb-16 max-w-5xl mx-auto">
      
      {/* Title Header */}
      <div className="text-center space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-[#D99AAF]">
          Pusat Akun & Riwayat Perawatan
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#5C3F47]">
          Profil Kulit Saya
        </h1>
        <p className="text-xs sm:text-sm text-[#8E6B75] max-w-md mx-auto">
          Kelola profil personal Anda, tinjau riwayat analisis jenis kulit, dan akses cepat produk favorit yang telah tersimpan.
        </p>
      </div>

      {/* Safety Notice */}
      <DisclaimerBanner compact />

      {/* Profile Card Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#F8DCE8] shadow-glow-card relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#F8DCE8] to-[#D99AAF] flex items-center justify-center text-white text-2xl font-serif font-bold shadow-md">
              {userProfile.name.charAt(0).toUpperCase()}
            </div>
            
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                {isEditingName ? (
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={editedName}
                      onChange={(e) => setEditedName(e.target.value)}
                      className="px-3 py-1 text-sm rounded-lg border border-[#F8DCE8] text-[#5C3F47] font-semibold focus:outline-hidden focus:ring-1 focus:ring-[#D99AAF]"
                    />
                    <button
                      onClick={handleSaveName}
                      className="p-1.5 rounded-lg bg-[#75545D] text-white hover:bg-[#5C3F47]"
                      title="Simpan Nama"
                    >
                      <Save className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <h2 className="font-serif text-2xl font-bold text-[#5C3F47]">
                      {userProfile.name}
                    </h2>
                    <button
                      onClick={() => setIsEditingName(true)}
                      className="text-[#8E6B75] hover:text-[#5C3F47] p-1 rounded-md"
                      title="Edit Nama"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
              <p className="text-xs text-[#8E6B75]">{userProfile.email || 'pengguna@glowguide.id'}</p>
            </div>
          </div>

          {/* Quick Action: Logout or Re-test */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={onRetakeAnalysis}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F8DCE8] hover:bg-[#D99AAF] text-[#5C3F47] hover:text-white text-xs font-semibold transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Ulangi Analisis Kulit</span>
            </button>

            <button
              onClick={onLogout}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FFFDFB] hover:bg-stone-100 text-[#8E6B75] border border-[#F8DCE8] text-xs font-semibold transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Keluar</span>
            </button>
          </div>

        </div>

        {/* Current Skin Badges Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 mt-6 border-t border-[#F8DCE8]">
          <div className="p-3.5 bg-[#FDF7F9] rounded-2xl border border-[#F8DCE8] space-y-1">
            <span className="text-[10px] uppercase font-bold text-[#8E6B75] tracking-wider block">
              Jenis Kulit Teridentifikasi
            </span>
            <span className="text-sm font-bold text-[#5C3F47] block capitalize">
              {userProfile.skinType ? skinTypeLabels[userProfile.skinType] : 'Belum Ditentukan'}
            </span>
          </div>

          <div className="p-3.5 bg-[#FDF7F9] rounded-2xl border border-[#F8DCE8] space-y-1">
            <span className="text-[10px] uppercase font-bold text-[#8E6B75] tracking-wider block">
              Indikator Sensitivitas
            </span>
            <span className="text-sm font-bold text-[#5C3F47] block">
              {userProfile.sensitivityLevel 
                ? SENSITIVITY_PROFILES[userProfile.sensitivityLevel]?.label || 'Toleran'
                : 'Belum Dianalisis'}
            </span>
          </div>

          <div className="p-3.5 bg-[#FDF7F9] rounded-2xl border border-[#F8DCE8] space-y-1">
            <span className="text-[10px] uppercase font-bold text-[#8E6B75] tracking-wider block">
              Permasalahan Kulit Dipilih
            </span>
            <span className="text-sm font-bold text-[#5C3F47] block">
              {userProfile.selectedConcerns.length > 0 
                ? `${userProfile.selectedConcerns.length} Masalah Aktif`
                : 'Belum Ada yang Dipilih'}
            </span>
          </div>
        </div>

      </div>

      {/* LATEST ANALYSIS RESULTS CARD */}
      {userProfile.latestAnalysis && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#F8DCE8] shadow-xs space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#D99AAF]" />
              <h3 className="font-serif font-bold text-xl text-[#5C3F47]">
                Hasil Analisis Kulit Terakhir ({userProfile.latestAnalysis.analyzedAt})
              </h3>
            </div>
            <button
              onClick={() => onNavigate('analisis')}
              className="text-xs font-semibold text-[#D99AAF] hover:text-[#5C3F47] underline"
            >
              Lihat Kuesioner Lengkap
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 bg-[#FFFDFB] rounded-2xl border border-[#F8DCE8] space-y-2">
              <span className="font-bold text-[#5C3F47] uppercase text-[11px] block">Karakteristik Kulit Anda:</span>
              <ul className="space-y-1.5 text-[#75545D]">
                {userProfile.latestAnalysis.characteristics.map((c, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 bg-[#FFFDFB] rounded-2xl border border-[#F8DCE8] space-y-2">
              <span className="font-bold text-[#5C3F47] uppercase text-[11px] block">Kandungan Utama yang Disarankan:</span>
              <div className="flex flex-wrap gap-1.5">
                {userProfile.latestAnalysis.recommendedIngredients.map((ing, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-lg bg-[#F8DCE8]/60 text-[#5C3F47] font-medium border border-[#D99AAF]/30">
                    {ing}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ANALYSIS HISTORY LOG */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#F8DCE8] shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-[#D99AAF]" />
          <h3 className="font-serif font-bold text-xl text-[#5C3F47]">
            Riwayat Analisis Kulit Tersimpan
          </h3>
        </div>

        {userProfile.analysisHistory && userProfile.analysisHistory.length > 0 ? (
          <div className="divide-y divide-[#F8DCE8]">
            {userProfile.analysisHistory.map((hist, idx) => (
              <div key={idx} className="py-3.5 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-[#5C3F47] block capitalize">
                    Kulit {hist.skinType} • Sensitivitas: {hist.sensitivityLevel.replace('_', ' ')}
                  </span>
                  <span className="text-[#8E6B75] text-[11px]">{hist.analyzedAt}</span>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#F5EBDD] text-[#75545D] text-[10px] font-semibold">
                  Rule-Based Valid
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-[#8E6B75] italic py-2">
            Belum ada riwayat analisis kulit yang tersimpan. Ikuti kuesioner analisis untuk menyimpan evaluasi pertama Anda.
          </p>
        )}
      </div>

      {/* QUICK FAVORITES OVERVIEW */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#F8DCE8] shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-[#D99AAF] fill-[#D99AAF]" />
            <h3 className="font-serif font-bold text-xl text-[#5C3F47]">
              Produk Favorit Saya ({favoriteProducts.length})
            </h3>
          </div>
          <button
            onClick={() => onNavigate('favorit')}
            className="flex items-center gap-1 text-xs font-semibold text-[#D99AAF] hover:text-[#5C3F47]"
          >
            <span>Buka Semua Favorit</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {favoriteProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {favoriteProducts.slice(0, 3).map((prod) => (
              <div
                key={prod.id}
                onClick={() => onViewProductDetail(prod)}
                className="p-3 bg-[#FDF7F9] rounded-2xl border border-[#F8DCE8] flex items-center gap-3 hover:bg-[#F8DCE8]/40 cursor-pointer transition-colors"
              >
                <img
                  src={prod.image}
                  alt={prod.name}
                  className="w-12 h-12 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] text-[#8E6B75] block font-semibold">{prod.brand}</span>
                  <h4 className="text-xs font-bold text-[#5C3F47] truncate">{prod.name}</h4>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-[#8E6B75] italic">
            Belum ada produk favorit yang disimpan.
          </p>
        )}
      </div>

    </div>
  );
};
