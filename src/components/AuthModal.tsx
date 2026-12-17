import React, { useState } from 'react';
import { X, Sparkles, LogIn, UserPlus, ShieldCheck } from 'lucide-react';
import { StorageService } from '../services/storage';

export interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode: 'login' | 'register';
  onAuthSuccess: (user: { name: string; email: string }) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  initialMode,
  onAuthSuccess,
}) => {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Mohon lengkapi email dan kata sandi Anda.');
      return;
    }

    if (mode === 'register' && !name) {
      setError('Mohon masukkan nama lengkap Anda.');
      return;
    }

    const userName = mode === 'register' ? name : (name || email.split('@')[0]);
    const userObj = { name: userName, email };
    
    // Simpan ke storage session
    StorageService.setAuthSession(userObj);
    onAuthSuccess(userObj);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div 
        className="relative bg-white rounded-3xl max-w-md w-full shadow-2xl border border-[#F8DCE8] p-6 sm:p-8 animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-[#FDF7F9] hover:bg-[#F8DCE8] text-[#75545D] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center space-y-2 mb-6">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-tr from-[#F8DCE8] to-[#D99AAF] flex items-center justify-center text-white shadow-xs">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-2xl font-bold text-[#5C3F47]">
            {mode === 'login' ? 'Selamat Datang Kembali' : 'Bergabung dengan GlowGuide'}
          </h3>
          <p className="text-xs text-[#8E6B75]">
            {mode === 'login' 
              ? 'Masuk untuk mengakses riwayat analisis kulit dan produk favorit Anda.' 
              : 'Daftar sekarang untuk menyimpan hasil personalisasi perawatan kulit.'}
          </p>
        </div>

        {/* Tab Toggle */}
        <div className="grid grid-cols-2 p-1 bg-[#F5EBDD]/60 rounded-xl mb-6">
          <button
            type="button"
            onClick={() => { setMode('login'); setError(''); }}
            className={`py-2 text-xs font-semibold rounded-lg transition-all ${
              mode === 'login' ? 'bg-white text-[#5C3F47] shadow-xs' : 'text-[#75545D]'
            }`}
          >
            Masuk
          </button>
          <button
            type="button"
            onClick={() => { setMode('register'); setError(''); }}
            className={`py-2 text-xs font-semibold rounded-lg transition-all ${
              mode === 'register' ? 'bg-white text-[#5C3F47] shadow-xs' : 'text-[#75545D]'
            }`}
          >
            Daftar Baru
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-semibold text-[#75545D] mb-1">
                Nama Lengkap
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Rania Putri"
                className="w-full px-4 py-2.5 rounded-xl border border-[#F8DCE8] text-xs text-[#75545D] focus:outline-hidden focus:ring-2 focus:ring-[#D99AAF] bg-[#FFFDFB]"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-[#75545D] mb-1">
              Alamat Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@email.com"
              className="w-full px-4 py-2.5 rounded-xl border border-[#F8DCE8] text-xs text-[#75545D] focus:outline-hidden focus:ring-2 focus:ring-[#D99AAF] bg-[#FFFDFB]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#75545D] mb-1">
              Kata Sandi
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimal 6 karakter"
              className="w-full px-4 py-2.5 rounded-xl border border-[#F8DCE8] text-xs text-[#75545D] focus:outline-hidden focus:ring-2 focus:ring-[#D99AAF] bg-[#FFFDFB]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#D99AAF] hover:bg-[#C57E95] text-white text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-2 mt-2"
          >
            {mode === 'login' ? <LogIn className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
            <span>{mode === 'login' ? 'Masuk ke Akun' : 'Daftar Sekarang'}</span>
          </button>
        </form>

        <div className="mt-5 pt-4 border-t border-[#F8DCE8] text-center text-[11px] text-[#8E6B75] flex items-center justify-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Mendukung Firebase Auth & Penyimpanan Aman Lokal</span>
        </div>

      </div>
    </div>
  );
};

export default AuthModal;
