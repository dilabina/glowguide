import React, { useState } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  Compass, 
  Layers, 
  Search, 
  CalendarClock, 
  BookOpen, 
  Heart, 
  CheckCircle, 
  Clock, 
  ChevronRight,
  ShieldAlert
} from 'lucide-react';
import { UserProfile, SkinType } from '../types';
import { NavTab } from '../components/Navbar';
import { SKINCARE_ARTICLES, Article } from '../data/articles';
import { DisclaimerBanner } from '../components/DisclaimerBanner';

interface Props {
  userProfile: UserProfile;
  onNavigate: (tab: NavTab) => void;
  onRetakeAnalysis: () => void;
}

export const HomePage: React.FC<Props> = ({
  userProfile,
  onNavigate,
  onRetakeAnalysis,
}) => {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 11) return 'Selamat Pagi';
    if (hour < 15) return 'Selamat Siang';
    if (hour < 18) return 'Selamat Sore';
    return 'Selamat Malam';
  };

  const skinTypeLabels: Record<SkinType, string> = {
    berminyak: 'Kulit Berminyak',
    kering: 'Kulit Kering',
    kombinasi: 'Kulit Kombinasi',
    normal: 'Kulit Normal'
  };

  return (
    <div className="space-y-12 pb-16">
      
      {/* User Welcome Hero Banner */}
      <section className="rounded-3xl bg-gradient-to-r from-[#FFFDFB] via-[#F8DCE8]/60 to-[#F5EBDD]/70 border border-[#F8DCE8] p-6 sm:p-10 shadow-glow-soft relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-4">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-[#F8DCE8] text-xs font-semibold text-[#75545D]">
            <Sparkles className="w-3.5 h-3.5 text-[#D99AAF]" />
            <span>{getGreeting()}, {userProfile.name}!</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#5C3F47] leading-tight">
            Kenali Kulitmu, Temukan Skincare yang Tepat Bersama GlowGuide
          </h1>

          <p className="text-xs sm:text-sm text-[#75545D] leading-relaxed max-w-2xl">
            Selamat datang di <strong>GLOWGUIDE</strong>, sahabat personal Anda dalam memahami kondisi biologis kulit wajah, mendeteksi pemicu permasalahan kulit, dan mendapatkan panduan produk skincare bermutu tinggi dari merek lokal kebanggaan Indonesia.
          </p>

          {/* Quick CTA or Status */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => onNavigate('analisis')}
              className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#75545D] hover:bg-[#5C3F47] text-white text-xs sm:text-sm font-semibold shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
            >
              <Compass className="w-4 h-4 text-[#F8DCE8]" />
              <span>{userProfile.skinType ? 'Ulangi Analisis Kulit' : 'Mulai Analisis Kulit'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {userProfile.skinType && (
              <div className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white border border-[#F8DCE8] text-xs">
                <span className="text-[#8E6B75]">Status Kulit Terdeteksi:</span>
                <span className="font-bold text-[#5C3F47] capitalize">
                  {skinTypeLabels[userProfile.skinType]}
                </span>
                {userProfile.sensitivityLevel && (
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#F8DCE8] text-[#75545D] font-medium">
                    {userProfile.sensitivityLevel === 'sangat_sensitif' ? 'Sangat Sensitif' : userProfile.sensitivityLevel === 'cukup_sensitif' ? 'Cenderung Sensitif' : 'Toleran'}
                  </span>
                )}
              </div>
            )}
          </div>

        </div>
      </section>

      {/* Safety Notice */}
      <DisclaimerBanner compact />

      {/* 5 Quick Navigation Feature Cards (Exact Menu requirement) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#5C3F47]">
              Menu Fitur Utama
            </h2>
            <p className="text-xs text-[#8E6B75]">
              Pilih menu yang ingin Anda eksplorasi hari ini.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          
          {/* Menu 1: Jenis Kulit */}
          <div
            onClick={() => onNavigate('analisis')}
            className="group bg-white rounded-2xl p-5 border border-[#F8DCE8] shadow-xs hover:shadow-md hover:border-[#D99AAF] cursor-pointer transition-all space-y-3"
          >
            <div className="w-11 h-11 rounded-xl bg-[#F8DCE8] flex items-center justify-center text-[#75545D] group-hover:scale-105 transition-transform">
              <Compass className="w-5 h-5 text-[#D99AAF]" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-[#5C3F47] group-hover:text-[#D99AAF] transition-colors">
                Jenis Kulit
              </h3>
              <p className="text-[11px] text-[#8E6B75] mt-1 leading-snug">
                Kuesioner evaluasi jenis kulit berminyak, kering, kombinasi, atau normal.
              </p>
            </div>
          </div>

          {/* Menu 2: Permasalahan Kulit */}
          <div
            onClick={() => onNavigate('permasalahan')}
            className="group bg-white rounded-2xl p-5 border border-[#F8DCE8] shadow-xs hover:shadow-md hover:border-[#D99AAF] cursor-pointer transition-all space-y-3"
          >
            <div className="w-11 h-11 rounded-xl bg-[#F5EBDD] flex items-center justify-center text-[#75545D] group-hover:scale-105 transition-transform">
              <Layers className="w-5 h-5 text-[#75545D]" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-[#5C3F47] group-hover:text-[#D99AAF] transition-colors">
                Permasalahan Kulit
              </h3>
              <p className="text-[11px] text-[#8E6B75] mt-1 leading-snug">
                Pilih dan kenali 9 permasalahan wajah beserta penyebab dan zat aktifnya.
              </p>
            </div>
          </div>

          {/* Menu 3: Rekomendasi Skincare */}
          <div
            onClick={() => onNavigate('rekomendasi')}
            className="group bg-white rounded-2xl p-5 border border-[#F8DCE8] shadow-xs hover:shadow-md hover:border-[#D99AAF] cursor-pointer transition-all space-y-3"
          >
            <div className="w-11 h-11 rounded-xl bg-[#F8DCE8] flex items-center justify-center text-[#75545D] group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5 text-[#D99AAF]" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-[#5C3F47] group-hover:text-[#D99AAF] transition-colors">
                Rekomendasi Skincare
              </h3>
              <p className="text-[11px] text-[#8E6B75] mt-1 leading-snug">
                Rekomendasi otomatis berbasis profil kulit & alasan kecocokan produk.
              </p>
            </div>
          </div>

          {/* Menu 4: Katalog Produk */}
          <div
            onClick={() => onNavigate('katalog')}
            className="group bg-white rounded-2xl p-5 border border-[#F8DCE8] shadow-xs hover:shadow-md hover:border-[#D99AAF] cursor-pointer transition-all space-y-3"
          >
            <div className="w-11 h-11 rounded-xl bg-[#F5EBDD] flex items-center justify-center text-[#75545D] group-hover:scale-105 transition-transform">
              <Search className="w-5 h-5 text-[#75545D]" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-[#5C3F47] group-hover:text-[#D99AAF] transition-colors">
                Katalog Produk
              </h3>
              <p className="text-[11px] text-[#8E6B75] mt-1 leading-snug">
                Jelajahi produk dari 11 merek lokal dengan filter lengkap dan harga IDR.
              </p>
            </div>
          </div>

          {/* Menu 5: Rutinitas Skincare */}
          <div
            onClick={() => onNavigate('rutinitas')}
            className="group bg-white rounded-2xl p-5 border border-[#F8DCE8] shadow-xs hover:shadow-md hover:border-[#D99AAF] cursor-pointer transition-all space-y-3"
          >
            <div className="w-11 h-11 rounded-xl bg-[#F8DCE8] flex items-center justify-center text-[#75545D] group-hover:scale-105 transition-transform">
              <CalendarClock className="w-5 h-5 text-[#D99AAF]" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-[#5C3F47] group-hover:text-[#D99AAF] transition-colors">
                Rutinitas Skincare
              </h3>
              <p className="text-[11px] text-[#8E6B75] mt-1 leading-snug">
                Urutan pemakaian pagi dan malam hari yang disesuaikan dengan kebutuhan kulit.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Skincare Articles & Tips */}
      <section className="space-y-6 pt-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#D99AAF]" />
              <h2 className="font-serif text-2xl font-bold text-[#5C3F47]">
                Artikel & Tips Perawatan Kulit
              </h2>
            </div>
            <p className="text-xs text-[#8E6B75] mt-1">
              Wawasan ilmiah dan tips aplikatif dari tim pakar formulasi GlowGuide.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKINCARE_ARTICLES.map((article) => (
            <div
              key={article.id}
              onClick={() => setSelectedArticle(article)}
              className="group bg-white rounded-3xl border border-[#F8DCE8] overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="h-44 overflow-hidden relative bg-[#FDF7F9]">
                  <img
                    src={article.imageUrl}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs text-[10px] font-bold text-[#75545D] px-2.5 py-0.5 rounded-full border border-[#F8DCE8]">
                    {article.category}
                  </span>
                </div>

                <div className="p-5 space-y-2">
                  <div className="flex items-center gap-2 text-[11px] text-[#8E6B75]">
                    <Clock className="w-3 h-3" />
                    <span>{article.readTime}</span>
                    <span>•</span>
                    <span>{article.date}</span>
                  </div>

                  <h3 className="font-serif font-bold text-sm sm:text-base text-[#5C3F47] group-hover:text-[#D99AAF] transition-colors leading-snug">
                    {article.title}
                  </h3>

                  <p className="text-xs text-[#8E6B75] line-clamp-2 leading-relaxed">
                    {article.summary}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0 flex items-center gap-1.5 text-xs font-semibold text-[#D99AAF] group-hover:text-[#5C3F47] transition-colors">
                <span>Baca Selengkapnya</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Article Detail Reader Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div 
            className="relative bg-white rounded-3xl max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl border border-[#F8DCE8] p-6 sm:p-8 animate-in fade-in zoom-in-95"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#F8DCE8]">
              <span className="text-xs font-bold text-[#D99AAF] uppercase tracking-wider">
                {selectedArticle.category} • {selectedArticle.readTime}
              </span>
              <button
                onClick={() => setSelectedArticle(null)}
                className="p-1.5 rounded-full bg-[#FDF7F9] hover:bg-[#F8DCE8] text-[#75545D] text-xs font-bold px-3 py-1"
              >
                Tutup
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <h2 className="font-serif text-2xl font-bold text-[#5C3F47] leading-snug">
                {selectedArticle.title}
              </h2>

              <div className="rounded-2xl overflow-hidden h-52 bg-stone-100">
                <img
                  src={selectedArticle.imageUrl}
                  alt={selectedArticle.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-[#75545D] leading-relaxed">
                {selectedArticle.content.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div className="bg-[#F8DCE8]/40 border border-[#D99AAF]/40 rounded-2xl p-4 space-y-2 mt-4">
                <h4 className="font-bold text-xs uppercase tracking-wider text-[#5C3F47] flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#D99AAF]" />
                  <span>Tips Kunci Penerapan</span>
                </h4>
                <ul className="space-y-1 text-xs text-[#75545D]">
                  {selectedArticle.tips.map((t, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D99AAF] mt-1.5 shrink-0"></span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
