import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight, BookOpen } from 'lucide-react';
import { Language } from '../../types';
import { heroSlides } from '../../data/institutionalData';
import { getPortalStrings } from '../../i18n/portalStrings';

interface HeroSliderProps {
  lang: Language;
  onOpenAdmission: () => void;
  onViewResults: () => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({
  lang,
  onOpenAdmission,
  onViewResults
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const p = getPortalStrings(lang);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroSlides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = heroSlides[currentIndex];
  const title = lang === 'bn' ? currentSlide.titleBn : currentSlide.titleEn;
  const subtitle = lang === 'bn' ? currentSlide.subtitleBn : currentSlide.subtitleEn;

  const goPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const goNext = () => {
    setCurrentIndex((prev) => (prev + 1) % heroSlides.length);
  };

  return (
    <section className="relative rounded-xl overflow-hidden shadow-md border border-slate-200 bg-[#0F5132]">
      <div className="relative min-h-[340px] sm:min-h-[400px] lg:min-h-[440px] w-full flex flex-col justify-end">
        {!failedImages[currentSlide.id] ? (
          <img
            src={currentSlide.image}
            alt={title}
            referrerPolicy="no-referrer"
            onError={() =>
              setFailedImages((prev) => ({ ...prev, [currentSlide.id]: true }))
            }
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300"
          />
        ) : (
          <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-[#0F5132] via-[#14532D] to-emerald-950 flex flex-col items-center justify-center p-6 text-emerald-100">
            <BookOpen className="w-12 h-12 text-amber-300 mb-3 opacity-80" />
            <span className="text-sm font-semibold text-center">{title}</span>
          </div>
        )}

        {/* Measured WCAG AA contrast scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/20" />

        {/* Slide Copy & Controls */}
        <div className="relative z-10 w-full p-5 sm:px-14 sm:py-8 lg:px-16 lg:py-10 text-white flex flex-col justify-end gap-4">
          <div className="max-w-3xl space-y-2.5 sm:space-y-3">
            <div className="text-xs sm:text-sm font-semibold text-amber-300 tracking-wide leading-snug">
              {lang === 'bn'
                ? '২০২৭ শিক্ষাবর্ষে ভর্তি চলছে · নূরানি, ইবতেদায়ি ও দাখিল বিভাগ'
                : "Admissions Open for Academic Session 2027 · Noorani, Ibteda'i & Dakhil"}
            </div>
            <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold leading-snug text-white [text-wrap:balance]">
              {title}
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/95 leading-relaxed max-w-2xl">
              {subtitle}
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <button
                onClick={onOpenAdmission}
                className="min-h-[42px] px-4 sm:px-5 py-2 text-xs sm:text-sm font-bold bg-[#D97706] hover:bg-amber-600 text-white rounded-lg shadow-sm transition-colors cursor-pointer inline-flex items-center gap-2"
              >
                <span>{p.onlineApplyBtn}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
              <button
                onClick={onViewResults}
                className="min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold bg-white/15 hover:bg-white/25 text-white border border-white/30 rounded-lg backdrop-blur-xs transition-colors cursor-pointer"
              >
                {p.menuResults}
              </button>
            </div>
          </div>

          {/* Bottom Bar: Mobile Prev/Next + Always Non-Overlapping Dot Indicators */}
          <div className="flex items-center justify-between gap-3 pt-2 border-t border-white/15 sm:border-t-0 sm:pt-0 sm:justify-end">
            <div className="flex items-center gap-2 sm:hidden">
              <button
                onClick={goPrev}
                aria-label="Previous Slide"
                className="w-9 h-9 rounded-full bg-black/45 hover:bg-black/70 border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={goNext}
                aria-label="Next Slide"
                className="w-9 h-9 rounded-full bg-black/45 hover:bg-black/70 border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              {heroSlides.map((slide, idx) => (
                <button
                  key={slide.id}
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === currentIndex ? 'w-6 bg-[#EAB308]' : 'w-2 bg-white/50 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Tablet & Desktop Side Prev / Next Controls (kept clear of px-14/px-16 copy area) */}
        <button
          onClick={goPrev}
          aria-label="Previous Slide"
          className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/45 hover:bg-black/70 text-white items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={goNext}
          aria-label="Next Slide"
          className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/45 hover:bg-black/70 text-white items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
};
