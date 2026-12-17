import { 
  SkinType, 
  SensitivityLevel, 
  SkinAnalysisResult, 
  SkinConcernId, 
  Product, 
  RecommendationMatch 
} from '../types';
import { SKIN_TYPE_PROFILES, SKIN_ANALYSIS_QUESTIONS } from '../data/skinTypes';
import { LOCAL_SKINCARE_PRODUCTS } from '../data/products';

/**
 * Rule-Based Analysis Calculation
 * Menghitung skor secara deterministik berdasarkan pilihan jawaban kuesioner.
 */
export function calculateSkinAnalysis(selectedOptionIndexes: number[]): SkinAnalysisResult {
  const scores: Record<SkinType, number> = {
    berminyak: 0,
    kering: 0,
    kombinasi: 0,
    normal: 0
  };

  let totalSensitivityScore = 0;

  selectedOptionIndexes.forEach((optIndex, qIndex) => {
    const question = SKIN_ANALYSIS_QUESTIONS[qIndex];
    if (!question) return;

    const chosenOption = question.options[optIndex];
    if (!chosenOption) return;

    // Tambahkan skor jenis kulit
    if (chosenOption.scores.berminyak) scores.berminyak += chosenOption.scores.berminyak;
    if (chosenOption.scores.kering) scores.kering += chosenOption.scores.kering;
    if (chosenOption.scores.kombinasi) scores.kombinasi += chosenOption.scores.kombinasi;
    if (chosenOption.scores.normal) scores.normal += chosenOption.scores.normal;

    // Tambahkan skor indikator sensitivitas terpisah
    if (typeof chosenOption.sensitivityScore === 'number') {
      totalSensitivityScore += chosenOption.sensitivityScore;
    }
  });

  // Tentukan jenis kulit pemenang dengan skor tertinggi
  let detectedType: SkinType = 'normal';
  let maxScore = -1;

  // Aturan deterministik
  const typeOrder: SkinType[] = ['berminyak', 'kombinasi', 'kering', 'normal'];
  for (const t of typeOrder) {
    if (scores[t] > maxScore) {
      maxScore = scores[t];
      detectedType = t;
    }
  }

  // Tentukan tingkat sensitivitas terpisah
  let detectedSensitivity: SensitivityLevel = 'normal';
  if (totalSensitivityScore >= 3) {
    detectedSensitivity = 'sangat_sensitif';
  } else if (totalSensitivityScore >= 2) {
    detectedSensitivity = 'cukup_sensitif';
  } else {
    detectedSensitivity = 'normal';
  }

  const profile = SKIN_TYPE_PROFILES[detectedType];

  return {
    skinType: detectedType,
    sensitivityLevel: detectedSensitivity,
    characteristics: profile.characteristics,
    skinNeeds: profile.skinNeeds,
    recommendedIngredients: profile.recommendedIngredients,
    careAdvice: profile.careAdvice,
    analyzedAt: new Date().toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  };
}

/**
 * Rekomendasi Otomatis Berbasis Aturan:
 * Menghubungkan profil kulit pengguna (jenis kulit, permasalahan yang dipilih, tingkat sensitivitas)
 * dengan katalog produk dari 11 merek lokal.
 */
export function getPersonalizedRecommendations(
  skinType?: SkinType,
  selectedConcerns: SkinConcernId[] = [],
  sensitivityLevel: SensitivityLevel = 'normal',
  customProducts: Product[] = LOCAL_SKINCARE_PRODUCTS
): RecommendationMatch[] {
  if (!skinType && selectedConcerns.length === 0) {
    return [];
  }

  const matches: RecommendationMatch[] = [];

  for (const product of customProducts) {
    let score = 0;
    const reasons: string[] = [];

    // 1. Evaluasi kesesuaian jenis kulit
    const isSkinTypeMatch = skinType ? product.suitableSkinTypes.includes(skinType) : true;
    if (isSkinTypeMatch && skinType) {
      score += 35;
      const typeLabel = skinType.charAt(0).toUpperCase() + skinType.slice(1);
      reasons.push(`Diformulasikan khusus dengan tekstur ${product.texture} yang selaras untuk jenis kulit ${typeLabel}.`);
    } else if (skinType && !isSkinTypeMatch) {
      // Jika tidak cocok dengan jenis kulit, lewati atau kurangi skor drastis
      continue;
    }

    // 2. Evaluasi kesesuaian permasalahan kulit
    const matchedConcerns = product.targetConcerns.filter(c => selectedConcerns.includes(c));
    if (matchedConcerns.length > 0) {
      score += matchedConcerns.length * 25;
      const concernNames = matchedConcerns.map(c => c.replace(/_/g, ' ')).join(', ');
      reasons.push(`Menargetkan permasalahan aktif Anda: ${concernNames}.`);
    }

    // 3. Evaluasi kesesuaian kandungan utama
    const keyIngsText = product.keyIngredients.join(', ');
    if (selectedConcerns.includes('jerawat') && (keyIngsText.includes('Salicylic') || keyIngsText.includes('Centella') || keyIngsText.includes('Tea Tree'))) {
      score += 15;
      reasons.push(`Mengandung bahan anti-inflamasi dan pembersih pori jerawat yang tepat.`);
    }

    if (selectedConcerns.includes('komedo') && (keyIngsText.includes('Salicylic') || keyIngsText.includes('BHA') || keyIngsText.includes('Clay'))) {
      score += 15;
      reasons.push(`Membantu melarutkan sumbatan sebum dan keratin di muara pori-pori.`);
    }

    if ((selectedConcerns.includes('kulit_kusam') || selectedConcerns.includes('bekas_jerawat') || selectedConcerns.includes('warna_tidak_merata')) && 
        (keyIngsText.includes('Niacinamide') || keyIngsText.includes('Vitamin C') || keyIngsText.includes('Arbutin'))) {
      score += 15;
      reasons.push(`Diperkaya agen pencerah dan antioksidan untuk memudarkan noda dan meratakan warna kulit.`);
    }

    if ((selectedConcerns.includes('skin_barrier_rusak') || selectedConcerns.includes('kulit_kering') || skinType === 'kering') && 
        (keyIngsText.includes('Ceramide') || keyIngsText.includes('Panthenol') || keyIngsText.includes('Hyaluronic'))) {
      score += 15;
      reasons.push(`Mengandung lipid pelindung penting (Ceramide/Panthenol/Hyaluronic) untuk memperkokoh skin barrier.`);
    }

    // 4. Aturan Keamanan Kulit Sensitif
    if (sensitivityLevel === 'sangat_sensitif') {
      if (!product.isSensitiveSafe) {
        // Kurangi skor jika produk mengandung bahan agresif bagi kulit sangat sensitif
        score -= 40;
      } else {
        score += 10;
        reasons.push(`Formula lembut aman untuk kulit dengan sensitivitas tinggi.`);
      }
    }

    // Hanya masukkan produk yang memiliki skor kecocokan valid
    if (score >= 40) {
      matches.push({
        product,
        matchScore: Math.min(score, 100),
        reasons,
        isHighlight: score >= 75
      });
    }
  }

  // Urutkan berdasarkan skor kecocokan tertinggi
  return matches.sort((a, b) => b.matchScore - a.matchScore);
}
