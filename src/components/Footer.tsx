import React from 'react';
import { Sparkles, Heart, ShieldCheck, Award } from 'lucide-react';
import { NavTab } from './Navbar';

interface Props {
  onSelectTab: (tab: NavTab) => void;
}

export const Footer: React.FC<Props> = ({ onSelectTab }) => {
  const localBrands = [
    'Wardah', 'Emina', 'Somethinc', 'Azarine', 
    'NPURE', 'Hanasui', 'Whitelab', 'Skintific', 
    'True to Skin', 'Glad2Glow', 'The Originote'
  ];

  return (
    <footer className="bg-gradient-to-b from-[#FFFDFB] via-[#FDF7F9] to-[#F8DCE8]/30 border-t border-[#F8DCE8] mt-20 pt-14 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Brand Highlights Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-[#F8DCE8]">
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-[#D99AAF] flex items-center justify-center text-white">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="font-serif text-xl font-bold tracking-tight text-[#75545D]">
                GLOWGUIDE
              </span>
            </div>
            <p className="text-xs text-[#8E6B75] leading-relaxed">
              Panduan cerdas dan terpercaya untuk mengenali karakteristik kulit wajah, menganalisis permasalahan, dan menemukan produk skincare merek lokal Indonesia terbaik.
            </p>
            <div className="flex items-center gap-2 text-xs font-medium text-[#75545D]">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>100% Produk Terverifikasi & Merek Lokal</span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#75545D] mb-3">
              Navigasi Cepat
            </h4>
            <ul className="space-y-2 text-xs text-[#8E6B75]">
              <li>
                <button onClick={() => onSelectTab('beranda')} className="hover:text-[#5C3F47] transition-colors">
                  Beranda
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('analisis')} className="hover:text-[#5C3F47] transition-colors">
                  Analisis Jenis Kulit
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('permasalahan')} className="hover:text-[#5C3F47] transition-colors">
                  Analisis Permasalahan Kulit
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('rekomendasi')} className="hover:text-[#5C3F47] transition-colors">
                  Rekomendasi Skincare
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('katalog')} className="hover:text-[#5C3F47] transition-colors">
                  Katalog Produk Lengkap
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('rutinitas')} className="hover:text-[#5C3F47] transition-colors">
                  Panduan Rutinitas Pagi & Malam
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#75545D] mb-3">
              11 Merek Lokal Unggulan
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {localBrands.map((brand) => (
                <span 
                  key={brand}
                  className="px-2.5 py-1 text-[11px] rounded-lg bg-white border border-[#F8DCE8] text-[#75545D] font-medium"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#75545D] mb-3">
              Jaminan & Keamanan
            </h4>
            <ul className="space-y-2 text-xs text-[#8E6B75] leading-relaxed">
              <li className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-[#D99AAF] shrink-0 mt-0.5" />
                <span>Rekomendasi didasarkan pada kecocokan kandungan ilmiah, bukan endorsement sponsor.</span>
              </li>
              <li className="flex items-start gap-2">
                <Award className="w-4 h-4 text-[#D99AAF] shrink-0 mt-0.5" />
                <span>Mendukung penuh industri produk kecantikan dan formulasi asli Indonesia.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-[#8E6B75]">
          <p className="text-center md:text-left max-w-2xl">
            <strong>Penafian Medis:</strong> Seluruh materi pada GLOWGUIDE ditujukan semata-mata untuk tujuan edukasi dan rekomendasi gaya hidup perawatan kulit. Tidak digunakan untuk diagnosis kondisi medis kelainan kulit. Konsultasikan dengan dokter spesialis kulit untuk keluhan parah.
          </p>
          <div className="flex items-center gap-1">
            <span>Dibuat dengan</span>
            <Heart className="w-3.5 h-3.5 text-[#D99AAF] fill-[#D99AAF]" />
            <span>untuk kulit sehat Indonesia &copy; {new Date().getFullYear()} GLOWGUIDE</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
