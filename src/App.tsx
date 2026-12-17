import React, { useState, useEffect } from 'react';
import { Navbar, NavTab } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { AuthModal } from './components/AuthModal';
import { ChangeImageModal } from './components/ChangeImageModal';

import { LandingPage } from './pages/LandingPage';
import { HomePage } from './pages/HomePage';
import { SkinAnalysisPage } from './pages/SkinAnalysisPage';
import { ConcernsPage } from './pages/ConcernsPage';
import { RecommendationsPage } from './pages/RecommendationsPage';
import { CatalogPage } from './pages/CatalogPage';
import { RoutinePage } from './pages/RoutinePage';
import { FavoritesPage } from './pages/FavoritesPage';
import { ProfilePage } from './pages/ProfilePage';

import { StorageService } from './services/storage';
import { UserProfile, Product, SkinAnalysisResult, SkinConcernId } from './types';

export const App: React.FC = () => {
  // Navigation State
  const [activeTab, setActiveTab] = useState<NavTab | 'landing'>('landing');
  
  // User Profile, Favorites, and Custom Product Images State
  const [userProfile, setUserProfile] = useState<UserProfile>(() => StorageService.getProfile());
  const [favorites, setFavorites] = useState<string[]>(() => StorageService.getFavorites());
  const [authSession, setAuthSession] = useState(() => StorageService.getAuthSession());
  const [customImages, setCustomImages] = useState<Record<string, string>>(() => StorageService.getCustomImages());

  // Modal States
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');

  // Change Image Modal State
  const [imageEditProduct, setImageEditProduct] = useState<Product | null>(null);

  // Load from local storage on mount
  useEffect(() => {
    const profile = StorageService.getProfile();
    setUserProfile(profile);
    setFavorites(profile.favoriteProductIds || []);
    setAuthSession(StorageService.getAuthSession());
    setCustomImages(StorageService.getCustomImages());
  }, []);

  // Handlers
  const handleSelectTab = (tab: NavTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleFavorite = (productId: string) => {
    const res = StorageService.toggleFavorite(productId);
    setFavorites(res.favorites);
    setUserProfile(prev => ({
      ...prev,
      favoriteProductIds: res.favorites,
    }));
  };

  const handleViewProductDetail = (product: Product) => {
    setSelectedProduct(product);
    setIsDetailModalOpen(true);
  };

  const handleOpenChangeImage = (product: Product) => {
    setImageEditProduct(product);
  };

  const handleSaveProductImage = (productId: string, newImageUrl: string) => {
    const updated = StorageService.saveProductImage(productId, newImageUrl);
    setCustomImages({ ...updated });
  };

  const handleResetProductImage = (productId: string) => {
    const updated = StorageService.resetProductImage(productId);
    setCustomImages({ ...updated });
  };

  const handleOpenAuth = (mode: 'login' | 'register') => {
    setAuthModalMode(mode);
    setIsAuthModalOpen(true);
  };

  const handleAuthSuccess = (user: { name: string; email: string }) => {
    setAuthSession({ isLoggedIn: true, ...user });
    setUserProfile(prev => ({
      ...prev,
      name: user.name,
      email: user.email,
    }));
  };

  const handleLogout = () => {
    StorageService.setAuthSession(null);
    setAuthSession({ isLoggedIn: false, name: '', email: '' });
  };

  const handleAnalysisComplete = (result: SkinAnalysisResult) => {
    const updated = StorageService.updateAnalysis(result);
    setUserProfile(updated);
  };

  const handleToggleConcern = (concernId: SkinConcernId) => {
    const current = userProfile.selectedConcerns || [];
    const exists = current.includes(concernId);
    const next = exists ? current.filter(id => id !== concernId) : [...current, concernId];
    const updated = StorageService.updateConcerns(next);
    setUserProfile(updated);
  };

  const handleClearConcerns = () => {
    const updated = StorageService.updateConcerns([]);
    setUserProfile(updated);
  };

  const handleUpdateProfile = (partial: Partial<UserProfile>) => {
    const updated: UserProfile = { ...userProfile, ...partial };
    StorageService.saveProfile(updated);
    setUserProfile(updated);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDFB] text-[#75545D] selection:bg-[#F8DCE8] selection:text-[#75545D]">
      
      {/* Top Navigation Bar */}
      <Navbar
        activeTab={activeTab === 'landing' ? 'beranda' : activeTab}
        onSelectTab={handleSelectTab}
        userProfile={userProfile}
        favoriteCount={favorites.length}
        onOpenAuth={handleOpenAuth}
        isLoggedIn={authSession.isLoggedIn}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {activeTab === 'landing' && (
          <LandingPage
            onStart={() => handleSelectTab('beranda')}
            onOpenAuth={handleOpenAuth}
            onNavigate={handleSelectTab}
          />
        )}

        {activeTab === 'beranda' && (
          <HomePage
            userProfile={userProfile}
            onNavigate={handleSelectTab}
            onRetakeAnalysis={() => handleSelectTab('analisis')}
          />
        )}

        {activeTab === 'analisis' && (
          <SkinAnalysisPage
            onAnalysisComplete={handleAnalysisComplete}
            savedResult={userProfile.latestAnalysis}
            onNavigateToConcerns={() => handleSelectTab('permasalahan')}
            onNavigateToRecommendations={() => handleSelectTab('rekomendasi')}
          />
        )}

        {activeTab === 'permasalahan' && (
          <ConcernsPage
            selectedConcerns={userProfile.selectedConcerns || []}
            onToggleConcern={handleToggleConcern}
            onClearConcerns={handleClearConcerns}
            onNavigateToRecommendations={() => handleSelectTab('rekomendasi')}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onViewProductDetail={handleViewProductDetail}
            customImages={customImages}
            onOpenChangeImage={handleOpenChangeImage}
          />
        )}

        {activeTab === 'rekomendasi' && (
          <RecommendationsPage
            userProfile={userProfile}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onViewProductDetail={handleViewProductDetail}
            onNavigate={handleSelectTab}
            customImages={customImages}
            onOpenChangeImage={handleOpenChangeImage}
          />
        )}

        {activeTab === 'katalog' && (
          <CatalogPage
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onViewProductDetail={handleViewProductDetail}
            customImages={customImages}
            onOpenChangeImage={handleOpenChangeImage}
          />
        )}

        {activeTab === 'rutinitas' && (
          <RoutinePage
            userProfile={userProfile}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onViewProductDetail={handleViewProductDetail}
            onNavigateToAnalysis={() => handleSelectTab('analisis')}
            customImages={customImages}
            onOpenChangeImage={handleOpenChangeImage}
          />
        )}

        {activeTab === 'favorit' && (
          <FavoritesPage
            favoriteIds={favorites}
            onToggleFavorite={handleToggleFavorite}
            onViewProductDetail={handleViewProductDetail}
            onNavigate={handleSelectTab}
            customImages={customImages}
            onOpenChangeImage={handleOpenChangeImage}
          />
        )}

        {activeTab === 'profil' && (
          <ProfilePage
            userProfile={userProfile}
            onUpdateProfile={handleUpdateProfile}
            onNavigate={handleSelectTab}
            onRetakeAnalysis={() => handleSelectTab('analisis')}
            onLogout={handleLogout}
            onViewProductDetail={handleViewProductDetail}
          />
        )}
      </main>

      {/* Global Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        isFavorite={selectedProduct ? favorites.includes(selectedProduct.id) : false}
        onToggleFavorite={handleToggleFavorite}
        displayImage={selectedProduct ? customImages[selectedProduct.id] : undefined}
        onOpenChangeImage={handleOpenChangeImage}
      />

      {/* Global Change Image Modal */}
      <ChangeImageModal
        product={imageEditProduct}
        isOpen={Boolean(imageEditProduct)}
        onClose={() => setImageEditProduct(null)}
        onSaveImage={handleSaveProductImage}
        onResetImage={handleResetProductImage}
        currentDisplayImage={imageEditProduct ? customImages[imageEditProduct.id] : undefined}
      />

      {/* Global Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        initialMode={authModalMode}
        onAuthSuccess={handleAuthSuccess}
      />

      {/* Footer */}
      <Footer onSelectTab={handleSelectTab} />

    </div>
  );
};

export default App;
