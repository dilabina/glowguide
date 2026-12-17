import React, { useState } from 'react';
import { 
  Sparkles, 
  Menu, 
  X, 
  Heart, 
  User, 
  Search, 
  Compass, 
  Layers, 
  CalendarClock, 
  LogIn
} from 'lucide-react';
import { UserProfile } from '../types';

export type NavTab = 
  | 'beranda'
  | 'analisis'
  | 'permasalahan'
  | 'rekomendasi'
  | 'katalog'
  | 'rutinitas'
  | 'favorit'
  | 'profil';

interface Props {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  userProfile: UserProfile;
  favoriteCount: number;
  onOpenAuth: (mode: 'login' | 'register') => void;
  isLoggedIn: boolean;
}

export const Navbar: React.FC<Props> = ({
  activeTab,
  onSelectTab,
  userProfile,
  favoriteCount,
  onOpenAuth,
  isLoggedIn
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { tab: NavTab; label: string; icon: React.ReactNode }[] = [
    { tab: 'beranda', label: 'Beranda', icon: <Sparkles className="w-4 h-4" /> },
    { tab: 'analisis', label: 'Analisis Kulit', icon: <Compass className="w-4 h-4" /> },
    { tab: 'permasalahan', label: 'Permasalahan', icon: <Layers className="w-4 h-4" /> },
    { tab: 'rekomendasi', label: 'Rekomendasi', icon: <Sparkles className="w-4 h-4 text-[#D99AAF]" /> },
    { tab: 'katalog', label: 'Katalog Produk', icon: <Search className="w-4 h-4" /> },
    { tab: 'rutinitas', label: 'Rutinitas', icon: <CalendarClock className="w-4 h-4" /> },
  ];

  const handleNavClick = (tab: NavTab) => {
    onSelectTab(tab);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-[#F8DCE8] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand */}
          <div 
            onClick={() => handleNavClick('beranda')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#F8DCE8] to-[#D99AAF] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-300 border border-white">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-serif text-2xl font-bold tracking-tight text-[#75545D]">
                  GLOWGUIDE
                </span>
                <span className="w-2 h-2 rounded-full bg-[#D99AAF] animate-pulse"></span>
              </div>
              <p className="text-[10px] text-[#8E6B75] tracking-widest uppercase font-medium">
                Skincare Lokal Indonesia
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.tab;
              return (
                <button
                  key={item.tab}
                  onClick={() => handleNavClick(item.tab)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-[#F8DCE8] text-[#5C3F47] shadow-xs font-semibold'
                      : 'text-[#75545D] hover:bg-[#F5EBDD]/60 hover:text-[#5C3F47]'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Action Buttons (Favorites & Profile / Auth) */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* Favorit button */}
            <button
              onClick={() => handleNavClick('favorit')}
              className={`relative p-2.5 rounded-xl transition-all ${
                activeTab === 'favorit'
                  ? 'bg-[#F8DCE8] text-[#75545D]'
                  : 'bg-[#FDF7F9] text-[#75545D] hover:bg-[#F8DCE8]/60 border border-[#F8DCE8]'
              }`}
              title="Daftar Favorit Saya"
            >
              <Heart className={`w-5 h-5 ${favoriteCount > 0 ? 'text-[#D99AAF] fill-[#D99AAF]' : ''}`} />
              {favoriteCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#D99AAF] text-white text-[11px] font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-xs">
                  {favoriteCount}
                </span>
              )}
            </button>

            {/* Profile or Auth button */}
            {isLoggedIn ? (
              <button
                onClick={() => handleNavClick('profil')}
                className={`flex items-center gap-2 pl-2.5 pr-4 py-2 rounded-xl border text-sm font-medium transition-all ${
                  activeTab === 'profil'
                    ? 'bg-[#75545D] text-white border-[#75545D]'
                    : 'bg-[#F5EBDD]/70 text-[#75545D] border-[#F5EBDD] hover:bg-[#F8DCE8]'
                }`}
              >
                <div className="w-6 h-6 rounded-full bg-[#D99AAF] text-white flex items-center justify-center text-xs font-bold">
                  {userProfile.name.charAt(0).toUpperCase()}
                </div>
                <span className="max-w-[110px] truncate">{userProfile.name}</span>
              </button>
            ) : (
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => onOpenAuth('login')}
                  className="px-3.5 py-2 text-xs font-semibold rounded-xl text-[#75545D] hover:bg-[#F5EBDD]/60 transition-colors"
                >
                  Masuk
                </button>
                <button
                  onClick={() => onOpenAuth('register')}
                  className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl bg-[#D99AAF] text-white hover:bg-[#C57E95] transition-all shadow-xs"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Daftar</span>
                </button>
              </div>
            )}
          </div>

          {/* Mobile menu toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => handleNavClick('favorit')}
              className="relative p-2 text-[#75545D] rounded-lg"
            >
              <Heart className={`w-5 h-5 ${favoriteCount > 0 ? 'text-[#D99AAF] fill-[#D99AAF]' : ''}`} />
              {favoriteCount > 0 && (
                <span className="absolute top-0 right-0 bg-[#D99AAF] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {favoriteCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-[#75545D] hover:bg-[#F8DCE8] transition-colors"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#F8DCE8] bg-white px-4 pt-3 pb-6 space-y-2 shadow-xl animate-in slide-in-from-top duration-200">
          <div className="grid grid-cols-2 gap-2 pb-2">
            {navItems.map((item) => {
              const isActive = activeTab === item.tab;
              return (
                <button
                  key={item.tab}
                  onClick={() => handleNavClick(item.tab)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-medium text-left ${
                    isActive
                      ? 'bg-[#F8DCE8] text-[#5C3F47] font-semibold'
                      : 'text-[#75545D] bg-[#FDF7F9] hover:bg-[#F5EBDD]'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-[#F8DCE8]/60 flex items-center justify-between">
            <button
              onClick={() => handleNavClick('profil')}
              className="flex items-center gap-2 text-xs font-semibold text-[#75545D] px-3 py-2 rounded-xl bg-[#F5EBDD]/60"
            >
              <User className="w-4 h-4 text-[#D99AAF]" />
              <span>Profil Saya ({userProfile.name})</span>
            </button>

            {!isLoggedIn && (
              <div className="flex gap-2">
                <button
                  onClick={() => { setMobileMenuOpen(false); onOpenAuth('login'); }}
                  className="px-3 py-1.5 text-xs text-[#75545D] rounded-lg border border-[#F8DCE8]"
                >
                  Masuk
                </button>
                <button
                  onClick={() => { setMobileMenuOpen(false); onOpenAuth('register'); }}
                  className="px-3 py-1.5 text-xs text-white bg-[#D99AAF] rounded-lg"
                >
                  Daftar
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
