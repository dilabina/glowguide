import React, { useState, useMemo } from 'react';
import { 
  Heart, 
  Search, 
  ArrowRight
} from 'lucide-react';
import { LOCAL_SKINCARE_PRODUCTS } from '../data/products';
import { Product, ProductCategory } from '../types';
import { ProductCard } from '../components/ProductCard';
import { NavTab } from '../components/Navbar';
import { DisclaimerBanner } from '../components/DisclaimerBanner';

interface Props {
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  onViewProductDetail: (product: Product) => void;
  onNavigate: (tab: NavTab) => void;
  customImages?: Record<string, string>;
  onOpenChangeImage?: (product: Product) => void;
}

export const FavoritesPage: React.FC<Props> = ({
  favoriteIds,
  onToggleFavorite,
  onViewProductDetail,
  onNavigate,
  customImages = {},
  onOpenChangeImage,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'semua'>('semua');

  const favoriteProducts = useMemo(() => {
    return LOCAL_SKINCARE_PRODUCTS.filter(p => favoriteIds.includes(p.id));
  }, [favoriteIds]);

  const filteredFavorites = useMemo(() => {
    if (selectedCategory === 'semua') return favoriteProducts;
    return favoriteProducts.filter(p => p.category === selectedCategory);
  }, [favoriteProducts, selectedCategory]);

  const categories: { id: ProductCategory | 'semua'; label: string }[] = [
    { id: 'semua', label: 'Semua Favorit' },
    { id: 'pembersih', label: 'Pembersih' },
    { id: 'toner', label: 'Toner' },
    { id: 'serum', label: 'Serum' },
    { id: 'pelembap', label: 'Pelembap' },
    { id: 'tabir_surya', label: 'Tabir Surya' },
    { id: 'masker', label: 'Masker' },
  ];

  return (
    <div className="space-y-8 pb-16 max-w-7xl mx-auto">
      
      {/* Title Header */}
      <div className="text-center space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-[#D99AAF]">
          Koleksi Pilihan Pribadi Anda
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#5C3F47]">
          Daftar Produk Skincare Favorit
        </h1>
        <p className="text-xs sm:text-sm text-[#8E6B75] max-w-md mx-auto">
          Simpan dan atur produk skincare lokal favorit Anda per kategori untuk memudahkan perencanaan rutinitas dan pembelian.
        </p>
      </div>

      {/* Safety Notice */}
      <DisclaimerBanner compact />

      {/* Category Tabs */}
      {favoriteProducts.length > 0 && (
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {categories.map((cat) => {
              const count = cat.id === 'semua' 
                ? favoriteProducts.length 
                : favoriteProducts.filter(p => p.category === cat.id).length;

              if (count === 0 && cat.id !== 'semua') return null;

              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-[#75545D] text-white shadow-xs'
                      : 'bg-white text-[#75545D] border border-[#F8DCE8] hover:bg-[#F8DCE8]'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isActive ? 'bg-white/20 text-white' : 'bg-[#F5EBDD] text-[#75545D]'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <span className="text-xs text-[#8E6B75]">
            Total {favoriteProducts.length} Produk Tersimpan
          </span>
        </div>
      )}

      {/* Products Grid or Empty State */}
      {filteredFavorites.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredFavorites.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isFavorite={true}
              onToggleFavorite={onToggleFavorite}
              onViewDetail={onViewProductDetail}
              displayImage={customImages[product.id]}
              onOpenChangeImage={onOpenChangeImage}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-10 sm:p-14 border border-[#F8DCE8] text-center space-y-5 max-w-md mx-auto shadow-xs">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-[#F8DCE8] flex items-center justify-center text-[#75545D]">
            <Heart className="w-8 h-8 text-[#D99AAF]" />
          </div>
          <div className="space-y-1.5">
            <h3 className="font-serif text-2xl font-bold text-[#5C3F47]">
              {favoriteProducts.length === 0 ? 'Belum Ada Produk Favorit' : 'Tidak Ada Produk di Kategori Ini'}
            </h3>
            <p className="text-xs text-[#8E6B75] leading-relaxed">
              {favoriteProducts.length === 0
                ? 'Klik ikon hati pada produk di katalog atau rekomendasi untuk menyimpannya ke daftar favorit Anda.'
                : 'Pilih kategori lain untuk melihat produk favorit yang telah Anda simpan.'}
            </p>
          </div>
          <div className="pt-2">
            <button
              onClick={() => onNavigate('katalog')}
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#75545D] hover:bg-[#5C3F47] text-white text-xs font-semibold mx-auto transition-all shadow-md"
            >
              <Search className="w-4 h-4" />
              <span>Jelajahi Katalog Skincare Lokal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default FavoritesPage;
