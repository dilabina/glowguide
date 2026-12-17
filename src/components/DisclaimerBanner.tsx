import React from 'react';
import { AlertCircle, ShieldAlert, Sparkles } from 'lucide-react';

interface Props {
  compact?: boolean;
}

export const DisclaimerBanner: React.FC<Props> = ({ compact = false }) => {
  if (compact) {
    return (
      <div className="bg-[#F8DCE8]/40 border border-[#D99AAF]/40 rounded-xl px-4 py-2.5 flex items-center gap-2.5 text-xs text-[#75545D]">
        <ShieldAlert className="w-4 h-4 text-[#D99AAF] shrink-0" />
        <span>
          <strong>Catatan Keamanan:</strong> GlowGuide bukan alat diagnosis medis. Selalu lakukan uji tempel (patch test) sebelum pemakaian rutin.
        </span>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-[#F8DCE8]/60 via-[#F5EBDD]/50 to-[#F8DCE8]/60 border border-[#D99AAF]/40 rounded-2xl p-4 sm:p-5 shadow-sm">
      <div className="flex items-start gap-3 sm:gap-4">
        <div className="p-2.5 bg-white rounded-xl shadow-xs text-[#75545D] shrink-0 border border-[#F8DCE8]">
          <ShieldAlert className="w-5 h-5 text-[#D99AAF]" />
        </div>
        <div className="text-xs sm:text-sm text-[#75545D] space-y-1.5 leading-relaxed">
          <div className="flex items-center gap-2 font-semibold text-sm text-[#5C3F47]">
            <span>Pemberitahuan Kesehatan & Uji Tempel Produk</span>
            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#D99AAF] text-white">
              Wajib Diketahui
            </span>
          </div>
          <p>
            Aplikasi <strong>GLOWGUIDE</strong> dirancang sebagai panduan rekomendasi perawatan kulit mandiri berbasis pengetahuan dermatologi kosmetik, dan <strong>bukan pengganti diagnosis, perawatan medis, atau resep dokter spesialis kulit (Sp.DVE / Sp.KK)</strong>.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-1 font-medium text-xs">
            <div className="flex items-center gap-1.5 text-[#5C3F47]">
              <Sparkles className="w-3.5 h-3.5 text-[#D99AAF]" />
              <span>Selalu lakukan uji tempel (patch test) 24 jam di belakang telinga/rahang.</span>
            </div>
            <div className="flex items-center gap-1.5 text-[#5C3F47]">
              <AlertCircle className="w-3.5 h-3.5 text-[#D99AAF]" />
              <span>Untuk jerawat kistik parah atau peradangan kronis, segera konsultasi ke dokter spesialis.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DisclaimerBanner;
