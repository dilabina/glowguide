export type SkinType = 'berminyak' | 'kering' | 'kombinasi' | 'normal';

export type SensitivityLevel = 'normal' | 'cukup_sensitif' | 'sangat_sensitif';

export type SkinConcernId = 
  | 'jerawat'
  | 'komedo'
  | 'bekas_jerawat'
  | 'kulit_kusam'
  | 'kulit_kering'
  | 'warna_tidak_merata'
  | 'kulit_sensitif'
  | 'minyak_berlebih'
  | 'skin_barrier_rusak';

export type ProductCategory = 
  | 'pembersih'
  | 'toner'
  | 'serum'
  | 'pelembap'
  | 'tabir_surya'
  | 'masker';

export type LocalBrand = 
  | 'Wardah'
  | 'Emina'
  | 'Somethinc'
  | 'Azarine'
  | 'NPURE'
  | 'Hanasui'
  | 'Whitelab'
  | 'Skintific'
  | 'True to Skin'
  | 'Glad2Glow'
  | 'The Originote';

export interface Product {
  id: string;
  name: string;
  brand: LocalBrand;
  category: ProductCategory;
  price: number; // in IDR
  image: string;
  rating: number;
  size: string;
  texture: string;
  keyIngredients: string[];
  benefits: string[];
  suitableSkinTypes: SkinType[];
  targetConcerns: SkinConcernId[];
  isSensitiveSafe: boolean;
  usageGuide: string;
  routineStep: 'pagi' | 'malam' | 'keduanya';
  stepOrder: number; // 1: Cleanser, 2: Toner, 3: Serum, 4: Pelembap, 5: Sunscreen, 6: Masker
  warnings: string;
  bpomNumber?: string;
}

export interface QuestionOption {
  text: string;
  scores: {
    berminyak?: number;
    kering?: number;
    kombinasi?: number;
    normal?: number;
  };
  sensitivityScore?: number;
}

export interface Question {
  id: number;
  question: string;
  options: QuestionOption[];
}

export interface SkinAnalysisResult {
  skinType: SkinType;
  sensitivityLevel: SensitivityLevel;
  characteristics: string[];
  skinNeeds: string[];
  recommendedIngredients: string[];
  careAdvice: string[];
  analyzedAt: string;
}

export interface SkinConcernDetail {
  id: SkinConcernId;
  name: string;
  badge: string;
  shortDesc: string;
  explanation: string;
  causes: string[];
  recommendedIngredients: string[];
  requiredProductTypes: ProductCategory[];
  usageInstructions: string;
  cautionNotes?: string;
}

export interface RoutineStepInfo {
  step: number;
  title: string;
  category: ProductCategory;
  purpose: string;
  howToUse: string;
  waitTime?: string;
  tips: string;
}

export interface UserProfile {
  name: string;
  email: string;
  skinType?: SkinType;
  sensitivityLevel?: SensitivityLevel;
  selectedConcerns: SkinConcernId[];
  latestAnalysis?: SkinAnalysisResult;
  analysisHistory: SkinAnalysisResult[];
  favoriteProductIds: string[];
}

export interface RecommendationMatch {
  product: Product;
  matchScore: number;
  reasons: string[];
  isHighlight: boolean;
}
