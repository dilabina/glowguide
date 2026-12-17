import React from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  Heart, 
  Search, 
  Layers, 
  CheckCircle,
  LogIn,
  UserPlus
} from 'lucide-react';
import { NavTab } from '../components/Navbar';
import { DisclaimerBanner } from '../components/DisclaimerBanner';

interface Props {
  onStart: () => void;
  onOpenAuth: (mode: 'login' | 'register') => void;
  onNavigate: (tab: NavTab) => void;
}

export const LandingPage: React.FC<Props> = ({
  onStart,
  onOpenAuth,
  onNavigate,
}) => {
  const localBrands = [
    'Wardah', 'Emina', 'Somethinc', 'Azarine', 
    'NPURE', 'Hanasui', 'Whitelab', 'Skintific', 
    'True to Skin', 'Glad2Glow', 'The Originote'
  ];

  return (
    <div className="space-y-16 pb-16">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#FFFDFB] via-[#F8DCE8]/50 to-[#F5EBDD]/60 border border-[#F8DCE8] p-6 sm:p-12 lg:p-16 shadow-glow-soft">
        
        {/* Soft Background Accents */}
        <div className="absolute -top-16 -right-16 w-64 h-64 bg-[#F8DCE8] rounded-full blur-3xl opacity-60 pointer-events-none"></div>
        <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-[#F5EBDD] rounded-full blur-3xl opacity-70 pointer-events-none"></div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Heading, Slogan, CTA */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-[#F8DCE8] shadow-xs text-xs font-semibold text-[#75545D]">
              <Sparkles className="w-4 h-4 text-[#D99AAF]" />
              <span>Panduan Skincare Lokal Indonesia Terlengkap</span>
            </div>

            <div className="space-y-2">
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#5C3F47] leading-tight">
                GLOWGUIDE
              </h1>
              <p className="font-serif italic text-xl sm:text-2xl text-[#8E6B75]">
                &ldquo;Kenali Kulitmu, Temukan Skincare yang Tepat&rdquo;
              </p>
            </div>

            <p className="text-sm sm:text-base text-[#75545D] leading-relaxed max-w-xl mx-auto lg:mx-0">
              Temukan rahasia kulit sehat bersinar Anda melalui analisis jenis kulit ilmiah berbasis aturan, identifikasi permasalahan spesifik, dan rekomendasi produk perawatan terbaik dari 11 merek lokal Indonesia.
            </p>

            {/* Main Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <button
                onClick={onStart}
                className="flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-[#75545D] hover:bg-[#5C3F47] text-white font-semibold text-sm sm:text-base shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <span>Mulai Sekarang</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onOpenAuth('login')}
                className="flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-white hover:bg-[#F8DCE8]/60 text-[#75545D] border border-[#F8DCE8] font-semibold text-sm shadow-xs transition-all"
              >
                <LogIn className="w-4 h-4 text-[#D99AAF]" />
                <span>Masuk</span>
              </button>

              <button
                onClick={() => onOpenAuth('register')}
                className="flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-[#F8DCE8] hover:bg-[#D99AAF] text-[#5C3F47] hover:text-white font-semibold text-sm shadow-xs transition-all"
              >
                <UserPlus className="w-4 h-4" />
                <span>Daftar</span>
              </button>
            </div>

            {/* Quick Guarantees */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[#F8DCE8]/70 text-xs text-[#75545D]">
              <div className="flex items-center gap-1.5 justify-center lg:justify-start">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Rule-Based Akurat</span>
              </div>
              <div className="flex items-center gap-1.5 justify-center lg:justify-start">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>11 Merek Lokal</span>
              </div>
              <div className="flex items-center gap-1.5 justify-center lg:justify-start">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Bebas Rekayasa</span>
              </div>
            </div>

          </div>

          {/* Right Column: Skincare Product Visual Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-sm sm:max-w-md">
              
              {/* Main Visual Card */}
              <div className="rounded-3xl overflow-hidden bg-white p-3 shadow-xl border border-[#F8DCE8]">
                <img
                  src="https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&auto=format&fit=crop&q=80"
                  alt="Ilustrasi Produk Skincare GlowGuide"
                  className="w-full h-80 sm:h-96 object-cover rounded-2xl"
                />
              </div>

              {/* Floating Badge 1: Skin Type */}
              <div className="absolute -bottom-5 -left-4 sm:-left-6 bg-white/95 backdrop-blur-md border border-[#F8DCE8] p-3.5 rounded-2xl shadow-lg flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F8DCE8] flex items-center justify-center text-[#75545D]">
                  <Sparkles className="w-5 h-5 text-[#D99AAF]" />
                </div>
                <div className="text-left">
                  <span className="text-[10px] uppercase font-bold text-[#8E6B75] tracking-wider block">
                    Analisis Kulit
                  </span>
                  <span className="text-xs font-bold text-[#5C3F47]">
                    Kombinasi & Sensitif
                  </span>
                </div>
              </div>

              {/* Floating Badge 2: Local Brands */}
              <div className="absolute -top-4 -right-4 sm:-right-6 bg-white/95 backdrop-blur-md border border-[#F8DCE8] p-3 rounded-2xl shadow-lg flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
                <span className="text-xs font-semibold text-[#5C3F47]">
                  100% Produk Terverifikasi
                </span>
              </div>

            </div>
          </div>

        </div>

      </section>

      {/* Safety Notice */}
      <DisclaimerBanner />

      {/* 3 Core Pillars */}
      <section className="space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D99AAF]">
            Langkah Menuju Kulit Impian
          </span>
          <h2 className="font-serif text-3xl font-bold text-[#5C3F47]">
            Tiga Langkah Mudah Bersama GlowGuide
          </h2>
          <p className="text-xs sm:text-sm text-[#8E6B75] max-w-xl mx-auto">
            Tidak perlu lagi menebak-nebak produk skincare yang cocok dan membuang biaya sia-sia.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div 
            onClick={() => onNavigate('analisis')}
            className="group bg-white rounded-3xl p-6 sm:p-8 border border-[#F8DCE8] shadow-glow-card hover:shadow-xl transition-all duration-300 cursor-pointer space-y-4 hover:-translate-y-1"
          >
            <div className="w-14 h-14 rounded-2xl bg-[#F8DCE8] flex items-center justify-center text-[#75545D] group-hover:scale-110 transition-transform">
              <span className="font-serif text-2xl font-bold text-[#D99AAF]">01</span>
            </div>
            <h3 className="font-serif text-xl font-bold text-[#5C3F47]">
              Analisis Jenis Kulit
            </h3>
            <p className="text-xs text-[#8E6B75] leading-relaxed">
              Jawab 5 pertanyaan kondisi kulit terstandar untuk mengetahui apakah kulit Anda berminyak, kering, kombinasi, atau normal, lengkap dengan indeks sensitivitas terpisah.
            </p>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#D99AAF] group-hover:text-[#5C3F47]">
              <span>Mulai Kuesioner</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>

          <div 
            onClick={() => onNavigate('permasalahan')}
            className="group bg-white rounded-3xl p-6 sm:p-8 border border-[#F8DCE8] shadow-glow-card hover:shadow-xl transition-all duration-300 cursor-pointer space-y-4 hover:-translate-y-1"
          >
            <div className="w-14 h-14 rounded-2xl bg-[#F5EBDD] flex items-center justify-center text-[#75545D] group-hover:scale-110 transition-transform">
              <span className="font-serif text-2xl font-bold text-[#75545D]">02</span>
            </div>
            <h3 className="font-serif text-xl font-bold text-[#5C3F47]">
              Kenali Permasalahan Kulit
            </h3>
            <p className="text-xs text-[#8E6B75] leading-relaxed">
              Pilih dari 9 permasalahan utama (jerawat, komedo, bekas noda, kusam, barrier rusak) untuk mendapatkan wawasan penyebab ilmiah dan zat aktif penanganannya.
            </p>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#75545D] group-hover:text-[#5C3F47]">
              <span>Pilih Permasalahan</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>

          <div 
            onClick={() => onNavigate('rekomendasi')}
            className="group bg-white rounded-3xl p-6 sm:p-8 border border-[#F8DCE8] shadow-glow-card hover:shadow-xl transition-all duration-300 cursor-pointer space-y-4 hover:-translate-y-1"
          >
            <div className="w-14 h-14 rounded-2xl bg-[#F8DCE8] flex items-center justify-center text-[#75545D] group-hover:scale-110 transition-transform">
              <span className="font-serif text-2xl font-bold text-[#D99AAF]">03</span>
            </div>
            <h3 className="font-serif text-xl font-bold text-[#5C3F47]">
              Rekomendasi Skincare Lokal
            </h3>
            <p className="text-xs text-[#8E6B75] leading-relaxed">
              Dapatkan daftar kurasi produk pembersih, toner, serum, pelembap, hingga tabir surya yang cocok beserta penjelasan ilmiah mendalam kenapa produk tersebut tepat untuk Anda.
            </p>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#D99AAF] group-hover:text-[#5C3F47]">
              <span>Lihat Rekomendasi</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>

        </div>
      </section>

      {/* Showcase 11 Indonesian Local Brands */}
      <section className="bg-gradient-to-r from-[#FDF7F9] via-[#F8DCE8]/40 to-[#F5EBDD]/40 rounded-3xl p-8 border border-[#F8DCE8] space-y-6">
        <div className="text-center space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#75545D]">
            Bangga Buatan Indonesia
          </span>
          <h3 className="font-serif text-2xl font-bold text-[#5C3F47]">
            11 Merek Skincare Lokal Terbaik di Katalog GlowGuide
          </h3>
          <p className="text-xs text-[#8E6B75]">
            Formulasi modern berstandar BPOM yang dirancang khusus untuk kondisi iklim tropis dan karakteristik kulit masyarakat Indonesia.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {localBrands.map((b) => (
            <div
              key={b}
              onClick={() => onNavigate('katalog')}
              className="px-4 py-2.5 bg-white rounded-2xl border border-[#F8DCE8] shadow-xs text-xs font-semibold text-[#75545D] hover:bg-[#75545D] hover:text-white hover:border-[#75545D] cursor-pointer transition-all"
            >
              {b}
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
