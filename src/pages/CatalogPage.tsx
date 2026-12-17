import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  SlidersHorizontal, 
  RotateCcw, 
  Sparkles,
  ArrowUpDown,
  Tag
} from 'lucide-react';
import { LOCAL_SKINCARE_PRODUCTS } from '../data/products';
import { 
  Product, 
  LocalBrand, 
  ProductCategory, 
  SkinType, 
  SkinConcernId 
} from '../types';
import { ProductCard } from '../components/ProductCard';
import { DisclaimerBanner } from '../components/DisclaimerBanner';

interface Props {
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onViewProductDetail: (product: Product) => void;
  customImages?: Record<string, string>;
  onOpenChangeImage?: (product: Product) => void;
}

export const CatalogPage: React.FC<Props> = ({
  favorites,
  onToggleFavorite,
  onViewProductDetail,
  customImages = {},
  onOpenChangeImage,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState<LocalBrand | 'semua'>('semua');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'semua'>('semua');
  const [selectedSkinType, setSelectedSkinType] = useState<SkinType | 'semua'>('semua');
  const [selectedConcern, setSelectedConcern] = useState<SkinConcernId | 'semua'>('semua');
  const [selectedPriceRange, setSelectedPriceRange] = useState<'semua' | 'dibawah_50k' | '50k_100k' | 'diatas_100k'>('semua');
  const [sortBy, setSortBy] = useState<'rekomendasi' | 'harga_asc' | 'harga_desc' | 'nama_asc'>('rekomendasi');

  const localBrands: LocalBrand[] = [
    'Wardah', 'Emina', 'Somethinc', 'Azarine', 
    'NPURE', 'Hanasui', 'Whitelab', 'Skintific', 
    'True to Skin', 'Glad2Glow', 'The Originote'
  ];

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedBrand('semua');
    setSelectedCategory('semua');
    setSelectedSkinType('semua');
    setSelectedConcern('semua');
    setSelectedPriceRange('semua');
    setSortBy('rekomendasi');
  };

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return LOCAL_SKINCARE_PRODUCTS.filter((prod) => {
      // Search query (name, brand, key ingredients)
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = prod.name.toLowerCase().includes(q);
        const matchBrand = prod.brand.toLowerCase().includes(q);
        const matchIng = prod.keyIngredients.some(ing => ing.toLowerCase().includes(q));
        if (!matchName && !matchBrand && !matchIng) return false;
      }

      // Brand filter
      if (selectedBrand !== 'semua' && prod.brand !== selectedBrand) return false;

      // Category filter
      if (selectedCategory !== 'semua' && prod.category !== selectedCategory) return false;

      // Skin Type filter
      if (selectedSkinType !== 'semua' && !prod.suitableSkinTypes.includes(selectedSkinType)) return false;

      // Concern filter
      if (selectedConcern !== 'semua' && !prod.targetConcerns.includes(selectedConcern)) return false;

      // Price range filter
      if (selectedPriceRange === 'dibawah_50k' && prod.price >= 50000) return false;
      if (selectedPriceRange === '50k_100k' && (prod.price < 50000 || prod.price > 100000)) return false;
      if (selectedPriceRange === 'diatas_100k' && prod.price <= 100000) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === 'harga_asc') return a.price - b.price;
      if (sortBy === 'harga_desc') return b.price - a.price;
      if (sortBy === 'nama_asc') return a.name.localeCompare(b.name);
      return b.rating - a.rating;
    });
  }, [
    searchQuery, 
    selectedBrand, 
    selectedCategory, 
    selectedSkinType, 
    selectedConcern, 
    selectedPriceRange, 
    sortBy
  ]);

  return (
    <div className="space-y-8 pb-16 max-w-7xl mx-auto">
      
      {/* Title Header */}
      <div className="text-center space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-[#D99AAF]">
          Katalog Terverifikasi 11 Merek Lokal Indonesia
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#5C3F47]">
          Eksplorasi Seluruh Produk Skincare Lokal
        </h1>
        <p className="text-xs sm:text-sm text-[#8E6B75] max-w-2xl mx-auto">
          Temukan produk perawatan kulit impian Anda dari Wardah, Emina, Somethinc, Azarine, NPURE, Hanasui, Whitelab, Skintific, True to Skin, Glad2Glow, dan The Originote. Anda juga dapat mengubah foto setiap produk sesuai keinginan.
        </p>
      </div>

      {/* Safety Notice */}
      <DisclaimerBanner compact />

      {/* SEARCH & FILTERS BAR */}
      <div className="bg-white rounded-3xl p-5 sm:p-7 border border-[#F8DCE8] shadow-xs space-y-5">
        
        {/* Search Input Row */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-[#8E6B75] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama produk, merek lokal, atau bahan aktif (misal: Niacinamide, Salicylic Acid, Ceramide)..."
              className="w-full pl-11 pr-4 py-3 rounded-2xl border border-[#F8DCE8] text-xs text-[#75545D] focus:outline-hidden focus:ring-2 focus:ring-[#D99AAF] bg-[#FFFDFB]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-[#8E6B75] hover:text-[#5C3F47]"
              >
                Hapus
              </button>
            )}
          </div>

          {/* Sort By Dropdown */}
          <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
            <ArrowUpDown className="w-4 h-4 text-[#8E6B75]" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full sm:w-auto px-4 py-3 rounded-2xl border border-[#F8DCE8] text-xs font-semibold text-[#5C3F47] focus:outline-hidden focus:ring-2 focus:ring-[#D99AAF] bg-white cursor-pointer"
            >
              <option value="rekomendasi">Urutkan: Rating Tertinggi</option>
              <option value="harga_asc">Harga: Termurah ke Termahal</option>
              <option value="harga_desc">Harga: Termahal ke Termurah</option>
              <option value="nama_asc">Nama Produk: A - Z</option>
            </select>
          </div>
        </div>

        {/* Filter Badges Row 1: 11 Brands */}
        <div>
          <span className="text-[10px] uppercase font-bold text-[#8E6B75] tracking-wider block mb-2">
            Filter Merek Lokal (11 Brand):
          </span>
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setSelectedBrand('semua')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedBrand === 'semua'
                  ? 'bg-[#75545D] text-white'
                  : 'bg-[#FDF7F9] text-[#75545D] border border-[#F8DCE8] hover:bg-[#F8DCE8]'
              }`}
            >
              Semua Merek
            </button>
            {localBrands.map((brand) => (
              <button
                key={brand}
                onClick={() => setSelectedBrand(brand)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  selectedBrand === brand
                    ? 'bg-[#75545D] text-white shadow-xs'
                    : 'bg-[#FDF7F9] text-[#75545D] border border-[#F8DCE8] hover:bg-[#F8DCE8]'
                }`}
              >
                {brand}
              </button>
            ))}
          </div>
        </div>

        {/* Filter Dropdowns Grid: Kategori, Jenis Kulit, Masalah, Rentang Harga */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-[#F8DCE8]">
          
          {/* Category */}
          <div>
            <label className="block text-[10px] uppercase font-bold text-[#8E6B75] mb-1">
              Kategori
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as any)}
              className="w-full p-2.5 rounded-xl border border-[#F8DCE8] text-xs text-[#75545D] bg-white"
            >
              <option value="semua">Semua Kategori</option>
              <option value="pembersih">Pembersih Wajah</option>
              <option value="toner">Toner</option>
              <option value="serum">Serum</option>
              <option value="pelembap">Pelembap</option>
              <option value="tabir_surya">Tabir Surya</option>
              <option value="masker">Masker Wajah</option>
            </select>
          </div>

          {/* Skin Type */}
          <div>
            <label className="block text-[10px] uppercase font-bold text-[#8E6B75] mb-1">
              Jenis Kulit
            </label>
            <select
              value={selectedSkinType}
              onChange={(e) => setSelectedSkinType(e.target.value as any)}
              className="w-full p-2.5 rounded-xl border border-[#F8DCE8] text-xs text-[#75545D] bg-white"
            >
              <option value="semua">Semua Jenis Kulit</option>
              <option value="berminyak">Kulit Berminyak</option>
              <option value="kering">Kulit Kering</option>
              <option value="kombinasi">Kulit Kombinasi</option>
              <option value="normal">Kulit Normal</option>
            </select>
          </div>

          {/* Skin Concern */}
          <div>
            <label className="block text-[10px] uppercase font-bold text-[#8E6B75] mb-1">
              Masalah Kulit
            </label>
            <select
              value={selectedConcern}
              onChange={(e) => setSelectedConcern(e.target.value as any)}
              className="w-full p-2.5 rounded-xl border border-[#F8DCE8] text-xs text-[#75545D] bg-white"
            >
              <option value="semua">Semua Masalah</option>
              <option value="jerawat">Jerawat</option>
              <option value="komedo">Komedo</option>
              <option value="bekas_jerawat">Bekas Jerawat</option>
              <option value="kulit_kusam">Kulit Kusam</option>
              <option value="kulit_kering">Kulit Kering</option>
              <option value="warna_tidak_merata">Warna Tidak Merata</option>
              <option value="kulit_sensitif">Kulit Sensitif</option>
              <option value="minyak_berlebih">Minyak Berlebih</option>
              <option value="skin_barrier_rusak">Skin Barrier Rusak</option>
            </select>
          </div>

          {/* Price Range */}
          <div>
            <label className="block text-[10px] uppercase font-bold text-[#8E6B75] mb-1">
              Rentang Harga
            </label>
            <select
              value={selectedPriceRange}
              onChange={(e) => setSelectedPriceRange(e.target.value as any)}
              className="w-full p-2.5 rounded-xl border border-[#F8DCE8] text-xs text-[#75545D] bg-white"
            >
              <option value="semua">Semua Harga</option>
              <option value="dibawah_50k">&lt; Rp 50.000</option>
              <option value="50k_100k">Rp 50.000 - Rp 100.000</option>
              <option value="diatas_100k">&gt; Rp 100.000</option>
            </select>
          </div>

        </div>

        {/* Reset Filter Button */}
        <div className="flex items-center justify-between text-xs pt-1 border-t border-[#F8DCE8]/60">
          <span className="text-[#8E6B75]">
            Menampilkan <strong>{filteredProducts.length}</strong> produk dari total {LOCAL_SKINCARE_PRODUCTS.length} produk katalog.
          </span>
          <button
            onClick={handleResetFilters}
            className="flex items-center gap-1.5 text-xs font-semibold text-[#8E6B75] hover:text-[#5C3F47] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Atur Ulang Semua Filter</span>
          </button>
        </div>

      </div>

      {/* PRODUCT GRID */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isFavorite={favorites.includes(product.id)}
              onToggleFavorite={onToggleFavorite}
              onViewDetail={onViewProductDetail}
              displayImage={customImages[product.id]}
              onOpenChangeImage={onOpenChangeImage}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-10 border border-[#F8DCE8] text-center space-y-4 max-w-md mx-auto">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-[#F8DCE8] flex items-center justify-center text-[#75545D]">
            <Search className="w-6 h-6 text-[#D99AAF]" />
          </div>
          <div className="space-y-1">
            <h3 className="font-serif text-xl font-bold text-[#5C3F47]">
              Produk Tidak Ditemukan
            </h3>
            <p className="text-xs text-[#8E6B75]">
              Coba gunakan kata kunci lain atau ubah pengaturan filter merek dan kategori.
            </p>
          </div>
          <button
            onClick={handleResetFilters}
            className="px-5 py-2.5 rounded-xl bg-[#75545D] text-white text-xs font-semibold hover:bg-[#5C3F47]"
          >
            Reset Semua Filter
          </button>
        </div>
      )}

    </div>
  );
};

export default CatalogPage;
