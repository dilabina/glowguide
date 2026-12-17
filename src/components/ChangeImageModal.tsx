import React, { useState, useRef } from 'react';
import { 
  X, 
  Upload, 
  Link as LinkIcon, 
  Sparkles, 
  RotateCcw, 
  Check, 
  Image as ImageIcon,
  AlertCircle
} from 'lucide-react';
import { Product } from '../types';

interface Props {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onSaveImage: (productId: string, newImageUrl: string) => void;
  onResetImage: (productId: string) => void;
  currentDisplayImage?: string;
}

export const ChangeImageModal: React.FC<Props> = ({
  product,
  isOpen,
  onClose,
  onSaveImage,
  onResetImage,
  currentDisplayImage,
}) => {
  if (!isOpen || !product) return null;

  const [activeTab, setActiveTab] = useState<'upload' | 'url' | 'presets'>('upload');
  const [urlInput, setUrlInput] = useState('');
  const [previewImage, setPreviewImage] = useState<string>(
    currentDisplayImage || product.image
  );
  const [errorMsg, setErrorMsg] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Kumpulan foto estetik siap pakai sesuai kategori produk
  const presetImages: Record<string, string[]> = {
    pembersih: [
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1608248597359-25f0a825eb6b?w=600&auto=format&fit=crop&q=80',
    ],
    toner: [
      'https://images.unsplash.com/photo-1608248597359-25f0a825eb6b?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&auto=format&fit=crop&q=80',
    ],
    serum: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1608248597359-25f0a825eb6b?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&auto=format&fit=crop&q=80',
    ],
    pelembap: [
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=600&auto=format&fit=crop&q=80',
    ],
    tabir_surya: [
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&auto=format&fit=crop&q=80',
    ],
    masker: [
      'https://images.unsplash.com/photo-1567928815116-24e525287f4c?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&auto=format&fit=crop&q=80',
    ],
  };

  const currentPresets = presetImages[product.category] || presetImages['pelembap'];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMsg('');
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorMsg('Format file harus berupa gambar (JPG, PNG, WEBP, GIF).');
      return;
    }

    // Limit to 4MB for localStorage comfort
    if (file.size > 4 * 1024 * 1024) {
      setErrorMsg('Ukuran file maksimal 4MB agar penyimpanan browser tetap cepat.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (result) {
        setPreviewImage(result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleApplyUrl = () => {
    setErrorMsg('');
    if (!urlInput.trim()) {
      setErrorMsg('Silakan masukkan tautan URL gambar terlebih dahulu.');
      return;
    }

    if (!urlInput.startsWith('http://') && !urlInput.startsWith('https://')) {
      setErrorMsg('Tautan harus diawali dengan http:// atau https://');
      return;
    }

    setPreviewImage(urlInput.trim());
  };

  const handleSave = () => {
    onSaveImage(product.id, previewImage);
    onClose();
  };

  const handleReset = () => {
    onResetImage(product.id);
    setPreviewImage(product.image);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div 
        className="relative bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-[#F8DCE8] p-6 sm:p-8 space-y-6"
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

        {/* Modal Header */}
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-bold text-[#D99AAF] tracking-wider block">
            Sesuaikan Tampilan Katalog
          </span>
          <h3 className="font-serif text-2xl font-bold text-[#5C3F47]">
            Ubah Foto Produk
          </h3>
          <p className="text-xs text-[#8E6B75] line-clamp-1">
            {product.brand} - {product.name}
          </p>
        </div>

        {/* Image Preview Box */}
        <div className="flex items-center gap-4 p-4 bg-[#FDF7F9] rounded-2xl border border-[#F8DCE8]">
          <div className="w-24 h-24 rounded-xl overflow-hidden bg-white border border-[#F8DCE8] shrink-0 relative">
            <img
              src={previewImage}
              alt="Pratinjau Foto Produk"
              className="w-full h-full object-cover"
              onError={(e) => {
                // Fallback jika URL gagal dimuat
                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&auto=format&fit=crop&q=80';
              }}
            />
          </div>
          <div className="space-y-1 text-xs">
            <span className="font-bold text-[#5C3F47] block">Pratinjau Foto Terpilih</span>
            <p className="text-[#8E6B75] leading-relaxed text-[11px]">
              Foto ini akan ditampilkan di kartu produk katalog, detail, rekomendasi, dan rutinitas Anda.
            </p>
            <span className="inline-block text-[10px] text-[#D99AAF] font-medium">
              ✓ Tersimpan otomatis di browser lokal
            </span>
          </div>
        </div>

        {/* Tabs: Upload / URL / Presets */}
        <div className="grid grid-cols-3 p-1 bg-[#F5EBDD]/60 rounded-xl">
          <button
            type="button"
            onClick={() => setActiveTab('upload')}
            className={`py-2 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'upload' ? 'bg-white text-[#5C3F47] shadow-xs' : 'text-[#75545D]'
            }`}
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Unggah</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('url')}
            className={`py-2 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'url' ? 'bg-white text-[#5C3F47] shadow-xs' : 'text-[#75545D]'
            }`}
          >
            <LinkIcon className="w-3.5 h-3.5" />
            <span>Tautan URL</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('presets')}
            className={`py-2 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'presets' ? 'bg-white text-[#5C3F47] shadow-xs' : 'text-[#75545D]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Preset</span>
          </button>
        </div>

        {/* Error Notice */}
        {errorMsg && (
          <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Tab 1: Upload from Device */}
        {activeTab === 'upload' && (
          <div className="space-y-3">
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-[#D99AAF]/50 hover:border-[#D99AAF] bg-[#FFFDFB] rounded-2xl p-6 text-center cursor-pointer transition-all hover:bg-[#F8DCE8]/20 space-y-2"
            >
              <div className="w-10 h-10 mx-auto rounded-full bg-[#F8DCE8] flex items-center justify-center text-[#75545D]">
                <Upload className="w-5 h-5 text-[#D99AAF]" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#5C3F47]">
                  Klik untuk memilih foto dari galeri/laptop Anda
                </p>
                <p className="text-[11px] text-[#8E6B75] mt-0.5">
                  Mendukung format PNG, JPG, JPEG, atau WEBP
                </p>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>
          </div>
        )}

        {/* Tab 2: Image URL */}
        {activeTab === 'url' && (
          <div className="space-y-3">
            <label className="block text-xs font-semibold text-[#75545D]">
              Tempel Tautan Gambar dari Internet
            </label>
            <div className="flex gap-2">
              <input
                type="url"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="https://contoh.com/foto-skincare.jpg"
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#F8DCE8] text-xs text-[#75545D] focus:outline-hidden focus:ring-2 focus:ring-[#D99AAF] bg-[#FFFDFB]"
              />
              <button
                type="button"
                onClick={handleApplyUrl}
                className="px-4 py-2.5 bg-[#F8DCE8] hover:bg-[#D99AAF] text-[#5C3F47] hover:text-white rounded-xl text-xs font-semibold transition-all shrink-0"
              >
                Terapkan
              </button>
            </div>
            <p className="text-[11px] text-[#8E6B75] leading-relaxed">
              Anda dapat menyalin tautan gambar dari toko resmi (Shopee, Tokopedia, website resmi brand, atau Pinterest).
            </p>
          </div>
        )}

        {/* Tab 3: Preset Aesthetic Skincare Images */}
        {activeTab === 'presets' && (
          <div className="space-y-2">
            <span className="text-[11px] text-[#8E6B75] block">
              Pilih foto estetik berkualitas tinggi yang sesuai dengan kategori <strong>{product.category.replace('_', ' ')}</strong>:
            </span>
            <div className="grid grid-cols-3 gap-2.5">
              {currentPresets.map((imgUrl, i) => (
                <div
                  key={i}
                  onClick={() => setPreviewImage(imgUrl)}
                  className={`h-20 rounded-xl overflow-hidden border-2 cursor-pointer transition-all relative ${
                    previewImage === imgUrl ? 'border-[#75545D] ring-2 ring-[#D99AAF]' : 'border-[#F8DCE8] hover:border-[#D99AAF]'
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`Pilihan preset ${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                  {previewImage === imgUrl && (
                    <div className="absolute inset-0 bg-[#75545D]/40 flex items-center justify-center">
                      <Check className="w-5 h-5 text-white stroke-[3]" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="pt-4 border-t border-[#F8DCE8] flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-[#8E6B75] hover:text-[#5C3F47] hover:bg-[#F5EBDD] transition-colors"
            title="Reset ke gambar bawaan katalog"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Bawaan</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-[#F8DCE8] text-xs font-semibold text-[#75545D] hover:bg-[#FDF7F9]"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#75545D] hover:bg-[#5C3F47] text-white text-xs font-bold transition-all shadow-xs"
            >
              <Check className="w-4 h-4" />
              <span>Simpan Foto</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ChangeImageModal;
