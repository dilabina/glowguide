// Firebase Configuration & Local Fallback Service for GlowGuide
// Supports Firebase v9+ / v10 modular API with local mock fallback

export interface FirebaseConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
}

// Default placeholder config - can be replaced with user's real Firebase project credentials
export const firebaseConfig: FirebaseConfig = {
  apiKey: "AIzaSyMockGlowGuideKeyForDevelopment12345",
  authDomain: "glowguide-beauty.firebaseapp.com",
  projectId: "glowguide-beauty",
  storageBucket: "glowguide-beauty.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890"
};

// Check if Firebase is actually configured with non-mock credentials
export const isFirebaseConfigured = (): boolean => {
  return (
    firebaseConfig.apiKey !== "" &&
    !firebaseConfig.apiKey.includes("MockGlowGuide") &&
    firebaseConfig.projectId !== "glowguide-beauty"
  );
};

// Local storage key constants
const STORAGE_KEYS = {
  USER_PROFILE: 'glowguide_user_profile',
  FAVORITES: 'glowguide_favorites',
  ANALYSIS_HISTORY: 'glowguide_history'
};

// Fallback Data Service for when Firebase is not active
export const LocalDataService = {
  getUserProfile(): any {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      console.warn("Error reading from localStorage:", e);
      return null;
    }
  },

  saveUserProfile(profile: any): void {
    try {
      localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(profile));
    } catch (e) {
      console.warn("Error saving to localStorage:", e);
    }
  },

  getFavorites(): string[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.FAVORITES);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  },

  toggleFavorite(productId: string): string[] {
    const favorites = this.getFavorites();
    const index = favorites.indexOf(productId);
    let updated: string[];
    if (index >= 0) {
      updated = favorites.filter(id => id !== productId);
    } else {
      updated = [...favorites, productId];
    }
    try {
      localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(updated));
    } catch (e) {}
    return updated;
  },

  addAnalysisHistory(item: any): void {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.ANALYSIS_HISTORY);
      const list = data ? JSON.parse(data) : [];
      list.unshift({ ...item, id: 'hist_' + Date.now(), date: new Date().toLocaleDateString('id-ID') });
      localStorage.setItem(STORAGE_KEYS.ANALYSIS_HISTORY, JSON.stringify(list.slice(0, 20)));
    } catch (e) {}
  },

  getAnalysisHistory(): any[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.ANALYSIS_HISTORY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }
};
