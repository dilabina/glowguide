import { UserProfile, SkinAnalysisResult, SkinConcernId } from '../types';

const STORAGE_KEYS = {
  PROFILE: 'glowguide_user_profile',
  FAVORITES: 'glowguide_favorite_products',
  AUTH: 'glowguide_auth_session',
  CUSTOM_IMAGES: 'glowguide_custom_product_images',
};

const DEFAULT_PROFILE: UserProfile = {
  name: 'Sahabat GlowGuide',
  email: 'pengguna@glowguide.id',
  selectedConcerns: [],
  analysisHistory: [],
  favoriteProductIds: ['skintific-5x-ceramide-moisturizer', 'azarine-hydrasoothe-sunscreen'],
};

export const StorageService = {
  getProfile(): UserProfile {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PROFILE);
      if (data) {
        return JSON.parse(data);
      }
    } catch (e) {
      console.warn('Gagal memuat profil dari storage', e);
    }
    return DEFAULT_PROFILE;
  },

  saveProfile(profile: UserProfile): void {
    try {
      localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
    } catch (e) {
      console.warn('Gagal menyimpan profil ke storage', e);
    }
  },

  updateAnalysis(result: SkinAnalysisResult): UserProfile {
    const profile = this.getProfile();
    const updated: UserProfile = {
      ...profile,
      skinType: result.skinType,
      sensitivityLevel: result.sensitivityLevel,
      latestAnalysis: result,
      analysisHistory: [result, ...(profile.analysisHistory || [])].slice(0, 10),
    };
    this.saveProfile(updated);
    return updated;
  },

  updateConcerns(concerns: SkinConcernId[]): UserProfile {
    const profile = this.getProfile();
    const updated: UserProfile = {
      ...profile,
      selectedConcerns: concerns,
    };
    this.saveProfile(updated);
    return updated;
  },

  toggleFavorite(productId: string): { isFavorite: boolean; favorites: string[] } {
    const profile = this.getProfile();
    const currentFavorites = profile.favoriteProductIds || [];
    const exists = currentFavorites.includes(productId);

    const updatedFavorites = exists
      ? currentFavorites.filter(id => id !== productId)
      : [...currentFavorites, productId];

    const updatedProfile: UserProfile = {
      ...profile,
      favoriteProductIds: updatedFavorites,
    };

    this.saveProfile(updatedProfile);
    return {
      isFavorite: !exists,
      favorites: updatedFavorites,
    };
  },

  isFavorite(productId: string): boolean {
    const profile = this.getProfile();
    return (profile.favoriteProductIds || []).includes(productId);
  },

  getFavorites(): string[] {
    return this.getProfile().favoriteProductIds || [];
  },

  // Custom Product Images Storage
  getCustomImages(): Record<string, string> {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CUSTOM_IMAGES);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.warn('Gagal memuat custom images', e);
    }
    return {};
  },

  saveProductImage(productId: string, imageUrl: string): Record<string, string> {
    const images = this.getCustomImages();
    images[productId] = imageUrl;
    try {
      localStorage.setItem(STORAGE_KEYS.CUSTOM_IMAGES, JSON.stringify(images));
    } catch (e) {
      console.warn('Gagal menyimpan custom image', e);
    }
    return images;
  },

  resetProductImage(productId: string): Record<string, string> {
    const images = this.getCustomImages();
    delete images[productId];
    try {
      localStorage.setItem(STORAGE_KEYS.CUSTOM_IMAGES, JSON.stringify(images));
    } catch (e) {
      console.warn('Gagal mereset custom image', e);
    }
    return images;
  },

  // Auth helper
  getAuthSession(): { isLoggedIn: boolean; name: string; email: string } {
    try {
      const auth = localStorage.getItem(STORAGE_KEYS.AUTH);
      if (auth) return JSON.parse(auth);
    } catch (e) {}
    return { isLoggedIn: false, name: '', email: '' };
  },

  setAuthSession(user: { name: string; email: string } | null): void {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify({ isLoggedIn: true, ...user }));
      const profile = this.getProfile();
      this.saveProfile({ ...profile, name: user.name, email: user.email });
    } else {
      localStorage.removeItem(STORAGE_KEYS.AUTH);
    }
  }
};
