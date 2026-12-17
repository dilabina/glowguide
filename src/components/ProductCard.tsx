import React from 'react';
import { Heart, Star, Sparkles, ChevronRight, Camera } from 'lucide-react';
import { Product } from '../types';

interface Props {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (productId: string) => void;
  onViewDetail: (product: Product) => void;
  customReason?: string;
  matchScore?: number;
  displayImage?: string;
  onOpenChangeImage?: (product: Product) => void;
}

export const ProductCard: React.FC<Props> = ({
  product,
  isFavorite,
  onToggleFavorite,
  onViewDetail,
  customReason,
  matchScore,
  displayImage,
  onOpenChangeImage,
}) => {
  const currentImg = displayImage || product.image;

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const getCategoryBadgeClass = (category: string) => {
    switch (category) {
      case 'pembersih': return 'bg-cyan-50 text-cyan-800 border-cyan-200';
      case 'toner': return 'bg-blue-50 text-blue-800 border-blue-200';
      case 'serum': return 'bg-purple-50 text-purple-800 border-purple-200';
      case 'pelembap': return 'bg-rose-50 text-rose-800 border-rose-200';
      case 'tabir_surya': return 'bg-amber-50 text-amber-800 border-amber-200';
      case 'masker': return 'bg-emerald-50 text-emerald-800 border-emerald-200';
      default: return 'bg-stone-50 text-stone-800 border-stone-200';
    }
  };

  return (
    <div className="group bg-white rounded-2xl border border-[#F8DCE8] overflow-hidden shadow-glow-card hover:shadow-xl transition-all duration-300 flex flex-col h-full relative">
      
      {/* Top badges (Match Score or Category) */}
      <div className="absolute top-3 left-3 z-10 flex flex-wrap gap-1.5 items-center">
        <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border shadow-xs ${getCategoryBadgeClass(product.category)}`}>
          {product.category.replace('_', ' ')}
        </span>

        {typeof matchScore === 'number' && (
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#D99AAF] text-white flex items-center gap-1 shadow-xs">
            <Sparkles className="w-2.5 h-2.5" />
            <span>Kecocokan {matchScore}%</span>
          </span>
        )}
      </div>

      {/* Top Right Action Icons: Favorite & Change Image */}
      <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
        {onOpenChangeImage && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenChangeImage(product);
            }}
            className="p-2 rounded-full bg-white/85 backdrop-blur-md text-[#75545D] hover:bg-white hover:text-[#D99AAF] shadow-sm transition-all duration-200"
            title="Ubah foto produk ini"
          >
            <Camera className="w-4 h-4" />
          </button>
        )}

        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(product.id);
          }}
          className={`p-2 rounded-full transition-all duration-200 shadow-sm ${
            isFavorite
              ? 'bg-[#D99AAF] text-white hover:bg-[#C57E95]'
              : 'bg-white/85 backdrop-blur-md text-[#75545D] hover:bg-white hover:text-[#D99AAF]'
          }`}
          title={isFavorite ? 'Hapus dari favorit' : 'Simpan ke favorit'}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Product Image */}
      <div 
        onClick={() => onViewDetail(product)}
        className="w-full h-48 sm:h-52 overflow-hidden bg-[#FDF7F9] cursor-pointer relative"
      >
        <img
          src={currentImg}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={(e) => {
            // Fallback elegan jika gambar gagal dimuat
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&auto=format&fit=crop&q=80';
          }}
        />
        
        <div className="absolute bottom-2 left-3 bg-white/90 backdrop-blur-xs text-[11px] font-semibold text-[#75545D] px-2.5 py-0.5 rounded-md border border-[#F8DCE8]">
          {product.brand}
        </div>

        {/* Hover Hint to Change Photo */}
        {onOpenChangeImage && (
          <div 
            onClick={(e) => {
              e.stopPropagation();
              onOpenChangeImage(product);
            }}
            className="absolute bottom-2 right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 text-[10px] font-bold text-[#75545D] px-2 py-1 rounded-md border border-[#F8DCE8] shadow-xs flex items-center gap-1 hover:text-[#D99AAF]"
          >
            <Camera className="w-3 h-3" />
            <span>Ganti Foto</span>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between space-y-3">
        
        <div className="space-y-2">
          {/* Rating & Size */}
          <div className="flex items-center justify-between text-xs text-[#8E6B75]">
            <div className="flex items-center gap-1 text-amber-500 font-semibold">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span>{product.rating}</span>
            </div>
            <span>{product.size}</span>
          </div>

          {/* Product Name */}
          <h3 
            onClick={() => onViewDetail(product)}
            className="font-medium text-sm sm:text-base text-[#5C3F47] line-clamp-2 hover:text-[#D99AAF] cursor-pointer transition-colors leading-snug"
          >
            {product.name}
          </h3>

          {/* Key Ingredients snippet */}
          <div className="flex flex-wrap gap-1 pt-0.5">
            {product.keyIngredients.slice(0, 3).map((ing, i) => (
              <span
                key={i}
                className="text-[10px] px-2 py-0.5 bg-[#F5EBDD]/60 text-[#75545D] rounded-md font-medium"
              >
                {ing}
              </span>
            ))}
          </div>

          {/* Custom recommendation reason if passed */}
          {customReason && (
            <div className="bg-[#F8DCE8]/40 border border-[#D99AAF]/30 rounded-xl p-2.5 text-[11px] text-[#5C3F47] leading-relaxed flex items-start gap-1.5 mt-2">
              <Sparkles className="w-3.5 h-3.5 text-[#D99AAF] shrink-0 mt-0.5" />
              <span>{customReason}</span>
            </div>
          )}
        </div>

        {/* Price & Action Button */}
        <div className="pt-3 border-t border-[#F8DCE8]/80 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-[#8E6B75] uppercase tracking-wider block">
              Harga Kisaran
            </span>
            <span className="font-bold text-sm sm:text-base text-[#75545D]">
              {formatRupiah(product.price)}
            </span>
          </div>

          <button
            onClick={() => onViewDetail(product)}
            className="flex items-center gap-1 px-3 py-1.5 bg-[#F8DCE8] hover:bg-[#D99AAF] text-[#5C3F47] hover:text-white rounded-xl text-xs font-semibold transition-all duration-200"
          >
            <span>Detail</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

    </div>
  );
};

export default ProductCard;
