import React from 'react';
import { 
  X, 
  Heart, 
  Star, 
  CheckCircle2, 
  AlertTriangle, 
  Sparkles, 
  Clock, 
  Droplets,
  Camera
} from 'lucide-react';
import { Product } from '../types';

interface Props {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: (productId: string) => void;
  displayImage?: string;
  onOpenChangeImage?: (product: Product) => void;
}

export const ProductDetailModal: React.FC<Props> = ({
  product,
  isOpen,
  onClose,
  isFavorite,
  onToggleFavorite,
  displayImage,
  onOpenChangeImage,
}) => {
  if (!isOpen || !product) return null;

  const currentImg = displayImage || product.image;

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      
      <div 
        className="relative bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#F8DCE8] p-5 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-[#FDF7F9] hover:bg-[#F8DCE8] text-[#75545D] transition-colors"
          aria-label="Tutup"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          
          {/* Left: Product Image & Quick Meta */}
          <div className="space-y-4">
            <div className="w-full h-64 sm:h-80 rounded-2xl overflow-hidden bg-[#FDF7F9] border border-[#F8DCE8] relative group">
              <img
                src={currentImg}
                alt={product.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&auto=format&fit=crop&q=80';
                }}
              />
              <span className="absolute top-3 left-3 bg-[#75545D] text-white text-[11px] font-semibold px-3 py-1 rounded-full shadow-xs">
                Merek Lokal: {product.brand}
              </span>

              {/* Quick Change Photo on hover / click */}
              {onOpenChangeImage && (
                <button
                  onClick={() => onOpenChangeImage(product)}
                  className="absolute bottom-3 right-3 flex items-center gap-1.5 px-3 py-1.5 bg-white/95 text-[#75545D] hover:text-[#D99AAF] text-xs font-semibold rounded-xl border border-[#F8DCE8] shadow-md transition-all"
                >
                  <Camera className="w-4 h-4" />
                  <span>Ubah Foto</span>
                </button>
              )}
            </div>

            {/* Price & Favorite Action Bar */}
            <div className="p-4 bg-[#F5EBDD]/50 rounded-2xl border border-[#F8DCE8] flex items-center justify-between">
              <div>
                <span className="text-xs text-[#8E6B75] uppercase tracking-wider block">
                  Harga Estimasi
                </span>
                <span className="text-xl sm:text-2xl font-bold text-[#5C3F47]">
                  {formatRupiah(product.price)}
                </span>
                <span className="text-[11px] text-[#8E6B75] block mt-0.5">
                  Isi Bersih: {product.size}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {onOpenChangeImage && (
                  <button
                    onClick={() => onOpenChangeImage(product)}
                    className="p-2.5 rounded-xl bg-white border border-[#F8DCE8] text-[#75545D] hover:bg-[#F8DCE8] transition-colors"
                    title="Ubah foto produk"
                  >
                    <Camera className="w-4 h-4" />
                  </button>
                )}

                <button
                  onClick={() => onToggleFavorite(product.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all shadow-xs ${
                    isFavorite
                      ? 'bg-[#D99AAF] text-white hover:bg-[#C57E95]'
                      : 'bg-white text-[#75545D] border border-[#F8DCE8] hover:bg-[#F8DCE8]'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
                  <span>{isFavorite ? 'Favorit' : 'Simpan'}</span>
                </button>
              </div>
            </div>

            {/* Texture & Rating */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-3 bg-[#FFFDFB] rounded-xl border border-[#F8DCE8]">
                <span className="text-[#8E6B75] block text-[10px] uppercase font-bold">Tekstur Produk</span>
                <span className="font-semibold text-[#5C3F47] mt-0.5 block">{product.texture}</span>
              </div>
              <div className="p-3 bg-[#FFFDFB] rounded-xl border border-[#F8DCE8]">
                <span className="text-[#8E6B75] block text-[10px] uppercase font-bold">Ulasan Pengguna</span>
                <div className="flex items-center gap-1 font-semibold text-amber-500 mt-0.5">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span>{product.rating} / 5.0 (Teruji)</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right: Detailed Information */}
          <div className="space-y-5">
            
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#D99AAF] uppercase tracking-wider">
                <span>Kategori: {product.category.replace('_', ' ')}</span>
                <span>•</span>
                <span>Langkah Rutinitas #{product.stepOrder}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#5C3F47] mt-1 leading-snug">
                {product.name}
              </h2>
            </div>

            {/* Manfaat Produk */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#75545D] mb-2 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#D99AAF]" />
                <span>Manfaat Utama</span>
              </h4>
              <ul className="space-y-1.5">
                {product.benefits.map((b, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#75545D]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Kandungan Utama */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#75545D] mb-2 flex items-center gap-1.5">
                <Droplets className="w-4 h-4 text-[#D99AAF]" />
                <span>Kandungan Kunci (Key Ingredients)</span>
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {product.keyIngredients.map((ing, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 text-xs rounded-lg bg-[#F8DCE8]/70 border border-[#D99AAF]/40 text-[#5C3F47] font-medium"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            {/* Jenis Kulit & Target Masalah */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
              <div className="p-3 bg-[#FDF7F9] rounded-xl border border-[#F8DCE8]">
                <span className="font-bold text-[#5C3F47] block mb-1">Cocok untuk Jenis Kulit:</span>
                <div className="flex flex-wrap gap-1">
                  {product.suitableSkinTypes.map((t, idx) => (
                    <span key={idx} className="capitalize px-2 py-0.5 bg-white rounded border border-[#F8DCE8] text-[#75545D]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-3 bg-[#FDF7F9] rounded-xl border border-[#F8DCE8]">
                <span className="font-bold text-[#5C3F47] block mb-1">Target Permasalahan:</span>
                <div className="flex flex-wrap gap-1">
                  {product.targetConcerns.map((c, idx) => (
                    <span key={idx} className="capitalize px-2 py-0.5 bg-white rounded border border-[#F8DCE8] text-[#75545D]">
                      {c.replace(/_/g, ' ')}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Cara Penggunaan */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#75545D] mb-1.5 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#D99AAF]" />
                <span>Cara Penggunaan</span>
              </h4>
              <p className="text-xs sm:text-sm text-[#75545D] leading-relaxed bg-[#FFFDFB] p-3 rounded-xl border border-[#F8DCE8]">
                {product.usageGuide}
              </p>
            </div>

            {/* Peringatan & Uji Tempel */}
            <div className="bg-[#FFF8F8] border border-red-200 rounded-xl p-3 text-xs text-red-900 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-red-800">
                <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
                <span>Peringatan & Anjuran Uji Tempel</span>
              </div>
              <p className="leading-relaxed">
                {product.warnings}
              </p>
              <p className="text-[11px] text-red-700 italic pt-1">
                *Selalu lakukan uji tempel di area rahang belakang selama 24 jam sebelum pemakaian menyeluruh pada wajah.
              </p>
            </div>

          </div>

        </div>

        {/* Footer close */}
        <div className="mt-8 pt-4 border-t border-[#F8DCE8] flex items-center justify-between">
          {onOpenChangeImage ? (
            <button
              onClick={() => onOpenChangeImage(product)}
              className="flex items-center gap-1.5 text-xs font-semibold text-[#75545D] hover:text-[#D99AAF] transition-colors"
            >
              <Camera className="w-4 h-4" />
              <span>Ganti / Ubah Foto Produk Ini</span>
            </button>
          ) : <div></div>}

          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-[#75545D] text-white hover:bg-[#5C3F47] text-xs sm:text-sm font-semibold transition-colors"
          >
            Tutup Informasi
          </button>
        </div>

      </div>

    </div>
  );
};

export default ProductDetailModal;
