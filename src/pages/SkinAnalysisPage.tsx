import React, { useState } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  RotateCcw, 
  ShieldCheck, 
  Droplets, 
  AlertCircle, 
  Info,
  Layers,
  Heart
} from 'lucide-react';
import { SKIN_ANALYSIS_QUESTIONS, SENSITIVITY_PROFILES } from '../data/skinTypes';
import { calculateSkinAnalysis } from '../services/recommendationEngine';
import { SkinAnalysisResult, SkinType } from '../types';
import { DisclaimerBanner } from '../components/DisclaimerBanner';

interface Props {
  onAnalysisComplete: (result: SkinAnalysisResult) => void;
  savedResult?: SkinAnalysisResult;
  onNavigateToConcerns: () => void;
  onNavigateToRecommendations: () => void;
}

export const SkinAnalysisPage: React.FC<Props> = ({
  onAnalysisComplete,
  savedResult,
  onNavigateToConcerns,
  onNavigateToRecommendations,
}) => {
  // If user already had a saved result, let them view it or start fresh
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [analysisResult, setAnalysisResult] = useState<SkinAnalysisResult | null>(savedResult || null);

  const totalQuestions = SKIN_ANALYSIS_QUESTIONS.length;
  const currentQuestion = SKIN_ANALYSIS_QUESTIONS[currentStep];

  const handleSelectOption = (optionIndex: number) => {
    const nextAnswers = [...answers];
    nextAnswers[currentStep] = optionIndex;
    setAnswers(nextAnswers);

    if (currentStep < totalQuestions - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Selesai: hitung analisis berbasis aturan deterministik
      const result = calculateSkinAnalysis(nextAnswers);
      setAnalysisResult(result);
      onAnalysisComplete(result);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleRestart = () => {
    setAnswers([]);
    setCurrentStep(0);
    setAnalysisResult(null);
  };

  const skinTypeLabels: Record<SkinType, { title: string; subtitle: string; bgBadge: string }> = {
    berminyak: {
      title: 'Kulit Berminyak (Oily Skin)',
      subtitle: 'Produksi sebum berlebih dengan kecenderungan pori tampak lebih besar.',
      bgBadge: 'bg-amber-100 text-amber-900 border-amber-300'
    },
    kering: {
      title: 'Kulit Kering (Dry Skin)',
      subtitle: 'Kekurangan kelembapan alami dan lipid, rentan terasa kencang atau tertarik.',
      bgBadge: 'bg-blue-100 text-blue-900 border-blue-300'
    },
    kombinasi: {
      title: 'Kulit Kombinasi (Combination Skin)',
      subtitle: 'Kelenjar minyak aktif di area T-Zone, sedangkan area pipi cenderung normal atau kering.',
      bgBadge: 'bg-purple-100 text-purple-900 border-purple-300'
    },
    normal: {
      title: 'Kulit Normal (Balanced Skin)',
      subtitle: 'Keseimbangan kelembapan dan sebum optimal dengan tekstur yang elastis dan kenyal.',
      bgBadge: 'bg-emerald-100 text-emerald-900 border-emerald-300'
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      
      {/* Title Header */}
      <div className="text-center space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-[#D99AAF]">
          Sistem Penilaian Berbasis Aturan (Rule-Based)
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#5C3F47]">
          Analisis Karakteristik Jenis Kulit
        </h1>
        <p className="text-xs sm:text-sm text-[#8E6B75] max-w-xl mx-auto">
          Jawab pertanyaan evaluasi klinis berikut untuk mendeteksi profil biologis kulit wajah Anda beserta indeks sensitivitas terpisah.
        </p>
      </div>

      {/* Safety Notice */}
      <DisclaimerBanner compact />

      {/* SECTION A: KUESIONER INTERAKTIF */}
      {!analysisResult ? (
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#F8DCE8] shadow-glow-card space-y-8">
          
          {/* Progress Indicator */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-[#8E6B75]">
              <span className="font-bold text-[#5C3F47]">
                Pertanyaan {currentStep + 1} dari {totalQuestions}
              </span>
              <span>{Math.round(((currentStep + 1) / totalQuestions) * 100)}% Selesai</span>
            </div>
            <div className="w-full bg-[#F5EBDD] h-2.5 rounded-full overflow-hidden">
              <div 
                className="bg-gradient-to-r from-[#F8DCE8] to-[#D99AAF] h-full transition-all duration-300 rounded-full"
                style={{ width: `${((currentStep + 1) / totalQuestions) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Question Text */}
          <div className="space-y-2">
            {currentStep === 4 && (
              <span className="inline-block px-3 py-1 rounded-full bg-[#F8DCE8] text-[#75545D] text-[11px] font-bold">
                Indikator Sensitivitas Terpisah
              </span>
            )}
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#5C3F47] leading-relaxed">
              {currentQuestion.question}
            </h2>
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-1 gap-3.5">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = answers[currentStep] === idx;
              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-200 flex items-center justify-between group ${
                    isSelected
                      ? 'bg-[#F8DCE8] border-[#D99AAF] shadow-xs'
                      : 'bg-[#FFFDFB] border-[#F8DCE8] hover:bg-[#FDF7F9] hover:border-[#D99AAF]'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                      isSelected
                        ? 'bg-[#75545D] text-white'
                        : 'bg-[#F5EBDD] text-[#75545D] group-hover:bg-[#F8DCE8]'
                    }`}>
                      {String.fromCharCode(65 + idx)}
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-[#5C3F47]">
                      {option.text}
                    </span>
                  </div>

                  <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                    isSelected ? 'border-[#75545D] bg-[#75545D]' : 'border-[#D99AAF]'
                  }`}>
                    {isSelected && <CheckCircle2 className="w-4 h-4 text-white" />}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-4 border-t border-[#F8DCE8]">
            <button
              onClick={handlePrevStep}
              disabled={currentStep === 0}
              className={`flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors ${
                currentStep === 0
                  ? 'opacity-40 cursor-not-allowed text-[#8E6B75]'
                  : 'text-[#75545D] hover:bg-[#F5EBDD]'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Sebelumnya</span>
            </button>

            <span className="text-xs text-[#8E6B75] italic">
              Pilih satu jawaban yang paling menggambarkan kulit Anda
            </span>
          </div>

        </div>
      ) : (
        /* SECTION B: HASIL ANALISIS JENIS KULIT */
        <div className="space-y-8 animate-in fade-in duration-300">
          
          {/* Main Result Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#F8DCE8] shadow-glow-soft space-y-8 relative overflow-hidden">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#F8DCE8]">
              <div>
                <span className="text-xs uppercase font-bold tracking-widest text-[#D99AAF] block mb-1">
                  Hasil Analisis Terverifikasi • {analysisResult.analyzedAt}
                </span>
                <h2 className="font-serif text-3xl font-bold text-[#5C3F47]">
                  {skinTypeLabels[analysisResult.skinType].title}
                </h2>
                <p className="text-xs sm:text-sm text-[#8E6B75] mt-1">
                  {skinTypeLabels[analysisResult.skinType].subtitle}
                </p>
              </div>

              {/* Sensitivity Indicator Tag */}
              <div className="text-left sm:text-right">
                <span className="text-[10px] uppercase font-bold text-[#8E6B75] tracking-wider block mb-1">
                  Indikator Sensitivitas
                </span>
                <span className={`inline-block px-3.5 py-1.5 rounded-xl border text-xs font-bold ${
                  SENSITIVITY_PROFILES[analysisResult.sensitivityLevel].badgeColor
                }`}>
                  {SENSITIVITY_PROFILES[analysisResult.sensitivityLevel].label}
                </span>
              </div>
            </div>

            {/* Sensitivity explanation note */}
            <div className="bg-[#FDF7F9] border border-[#F8DCE8] rounded-2xl p-4 text-xs text-[#75545D] space-y-1.5">
              <div className="flex items-center gap-1.5 font-bold text-[#5C3F47]">
                <Info className="w-4 h-4 text-[#D99AAF]" />
                <span>Catatan Sensitivitas Terpisah:</span>
              </div>
              <p className="leading-relaxed">
                {SENSITIVITY_PROFILES[analysisResult.sensitivityLevel].description}
              </p>
              <ul className="space-y-1 pt-1 text-[11px] text-[#8E6B75]">
                {SENSITIVITY_PROFILES[analysisResult.sensitivityLevel].cautions.map((c, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D99AAF] mt-1 shrink-0"></span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 4 Detailed Result Sections */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* 1. Karakteristik Kulit */}
              <div className="bg-[#FFFDFB] rounded-2xl p-5 border border-[#F8DCE8] space-y-3">
                <h3 className="font-serif font-bold text-base text-[#5C3F47] flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-[#F8DCE8] text-[#75545D] flex items-center justify-center text-xs font-bold">1</span>
                  <span>Karakteristik Kulit Anda</span>
                </h3>
                <ul className="space-y-2 text-xs text-[#75545D]">
                  {analysisResult.characteristics.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 2. Kebutuhan Kulit */}
              <div className="bg-[#FFFDFB] rounded-2xl p-5 border border-[#F8DCE8] space-y-3">
                <h3 className="font-serif font-bold text-base text-[#5C3F47] flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-[#F5EBDD] text-[#75545D] flex items-center justify-center text-xs font-bold">2</span>
                  <span>Kebutuhan Perawatan Kulit</span>
                </h3>
                <ul className="space-y-2 text-xs text-[#75545D]">
                  {analysisResult.skinNeeds.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Droplets className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 3. Kandungan yang Dapat Dipertimbangkan */}
              <div className="bg-[#FFFDFB] rounded-2xl p-5 border border-[#F8DCE8] space-y-3">
                <h3 className="font-serif font-bold text-base text-[#5C3F47] flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-[#F8DCE8] text-[#75545D] flex items-center justify-center text-xs font-bold">3</span>
                  <span>Kandungan yang Disarankan</span>
                </h3>
                <div className="space-y-1.5">
                  {analysisResult.recommendedIngredients.map((ing, i) => (
                    <div key={i} className="p-2.5 rounded-xl bg-[#F8DCE8]/40 border border-[#D99AAF]/30 text-xs font-medium text-[#5C3F47]">
                      {ing}
                    </div>
                  ))}
                </div>
              </div>

              {/* 4. Saran Perawatan Kulit */}
              <div className="bg-[#FFFDFB] rounded-2xl p-5 border border-[#F8DCE8] space-y-3">
                <h3 className="font-serif font-bold text-base text-[#5C3F47] flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-[#F5EBDD] text-[#75545D] flex items-center justify-center text-xs font-bold">4</span>
                  <span>Saran Perawatan Sehari-hari</span>
                </h3>
                <ul className="space-y-2 text-xs text-[#75545D]">
                  {analysisResult.careAdvice.map((advice, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Sparkles className="w-4 h-4 text-[#D99AAF] shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{advice}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Next Step Action Buttons */}
            <div className="pt-6 border-t border-[#F8DCE8] flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                onClick={handleRestart}
                className="flex items-center gap-2 text-xs font-semibold text-[#8E6B75] hover:text-[#5C3F47] px-4 py-2.5 rounded-xl hover:bg-[#F5EBDD]"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Ulangi Kuesioner Analisis</span>
              </button>

              <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
                <button
                  onClick={onNavigateToConcerns}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F5EBDD] hover:bg-[#ebdcc9] text-[#75545D] text-xs font-semibold transition-all shadow-xs"
                >
                  <Layers className="w-4 h-4" />
                  <span>Pilih Permasalahan Kulit</span>
                </button>

                <button
                  onClick={onNavigateToRecommendations}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#75545D] hover:bg-[#5C3F47] text-white text-xs font-semibold transition-all shadow-md"
                >
                  <Sparkles className="w-4 h-4 text-[#F8DCE8]" />
                  <span>Lihat Rekomendasi Produk</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

        </div>
      )}

    </div>
  );
};
