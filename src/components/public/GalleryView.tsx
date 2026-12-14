import React, { useState, useEffect } from 'react';
import { Images, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Language } from '../../types';
import { galleryPhotos, GalleryCategory } from '../../data/galleryData';
import { formatNumber } from '../../i18n/translations';

interface GalleryViewProps {
  lang: Language;
}

export const GalleryView: React.FC<GalleryViewProps> = ({ lang }) => {
  const [filter, setFilter] = useState<'ALL' | GalleryCategory>('ALL');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered =
    filter === 'ALL'
      ? galleryPhotos
      : galleryPhotos.filter((item) => item.category === filter);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % filtered.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, filtered.length]);

  const filterTabs: { id: 'ALL' | GalleryCategory; labelBn: string; labelEn: string }[] = [
    { id: 'ALL', labelBn: 'সকল ছবি', labelEn: 'All Photos' },
    { id: 'EVENTS', labelBn: 'অনুষ্ঠান ও প্রতিযোগিতা', labelEn: 'Events & Competitions' },
    { id: 'ACADEMICS', labelBn: 'পাঠদান ও হিফজ', labelEn: 'Academics & Hifz' },
    { id: 'CAMPUS', labelBn: 'ক্যাম্পাস ও আবাসিক', labelEn: 'Campus & Residential' }
  ];

  const categoryBadge = (cat: GalleryCategory) => {
    if (cat === 'EVENTS') return lang === 'bn' ? 'অনুষ্ঠান' : 'Event';
    if (cat === 'ACADEMICS') return lang === 'bn' ? 'পাঠদান' : 'Academics';
    return lang === 'bn' ? 'ক্যাম্পাস' : 'Campus';
  };

  const activePhoto = lightboxIdx !== null ? filtered[lightboxIdx] : null;

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-xs space-y-6">
      {/* Header & Filter Tabs */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Images className="w-6 h-6 text-[#0F5132] dark:text-emerald-400 shrink-0" />
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F5132] dark:text-emerald-400">
              {lang === 'bn' ? 'ফটো গ্যালারি ও অনুষ্ঠানমালা' : 'Photo Gallery & Events'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-numeric">
              {lang === 'bn'
                ? `মোট ${formatNumber(filtered.length, 'bn')}টি ছবি — বড় করে দেখতে ছবিতে ক্লিক করুন`
                : `${filtered.length} Photos — Click any image to zoom`}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {filterTabs.map((tab) => {
          const count =
            tab.id === 'ALL'
              ? galleryPhotos.length
              : galleryPhotos.filter((p) => p.category === tab.id).length;
          const isActive = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setFilter(tab.id);
                setLightboxIdx(null);
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#0F5132] text-white border-[#0F5132]'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-emerald-50 dark:hover:bg-slate-700'
              }`}
            >
              {lang === 'bn' ? tab.labelBn : tab.labelEn} ({formatNumber(count, lang)})
            </button>
          );
        })}
      </div>

      {/* 18-Photo Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxIdx(idx)}
            className="text-left border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden bg-slate-50 dark:bg-slate-800/60 hover:border-[#0F5132] dark:hover:border-emerald-500 transition-colors group cursor-pointer flex flex-col"
          >
            <div className="relative w-full h-48 overflow-hidden bg-slate-200 dark:bg-slate-800">
              <img
                src={item.image}
                alt={lang === 'bn' ? item.titleBn : item.titleEn}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute top-2.5 left-2.5 px-2 py-0.5 text-[10px] font-bold bg-[#0F5132]/90 text-amber-300 rounded">
                {categoryBadge(item.category)}
              </span>
            </div>
            <div className="p-4 space-y-1 flex-1">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-[#0F5132] dark:group-hover:text-emerald-400">
                {lang === 'bn' ? item.titleBn : item.titleEn}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {lang === 'bn' ? item.captionBn : item.captionEn}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Interactive Lightbox Modal */}
      {activePhoto && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="w-full max-w-3xl bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 bg-[#0F5132] text-white">
              <span className="text-xs font-numeric font-semibold text-amber-300">
                {formatNumber(lightboxIdx + 1, lang)} / {formatNumber(filtered.length, lang)}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                className="p-1 text-emerald-100 hover:text-white cursor-pointer"
                aria-label={lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative bg-black flex items-center justify-center">
              <img
                src={activePhoto.image}
                alt={lang === 'bn' ? activePhoto.titleBn : activePhoto.titleEn}
                className="w-full max-h-[65vh] object-contain"
              />
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx - 1 + filtered.length) % filtered.length)
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-slate-950/70 hover:bg-slate-950 text-white flex items-center justify-center cursor-pointer"
                aria-label={lang === 'bn' ? 'পূর্ববর্তী ছবি' : 'Previous photo'}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % filtered.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-slate-950/70 hover:bg-slate-950 text-white flex items-center justify-center cursor-pointer"
                aria-label={lang === 'bn' ? 'পরবর্তী ছবি' : 'Next photo'}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 space-y-1">
              <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {lang === 'bn' ? activePhoto.titleBn : activePhoto.titleEn}
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {lang === 'bn' ? activePhoto.captionBn : activePhoto.captionEn}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
