import React from 'react';
import { BookOpenCheck, CheckCircle2, MapPin, Landmark, Sparkles } from 'lucide-react';
import { Language, SiteSettings } from '../../types';
import { madrasahHistoryData } from '../../data/historyHeritageData';
import { institutionProfile } from '../../data/institutionalData';
import { getPortalStrings } from '../../i18n/portalStrings';
import { formatNumber } from '../../i18n/translations';

interface AboutHistoryViewProps {
  lang: Language;
  siteSettings: SiteSettings;
}

export const AboutHistoryView: React.FC<AboutHistoryViewProps> = ({ lang, siteSettings }) => {
  const data = madrasahHistoryData[lang];
  const p = getPortalStrings(lang);

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 shadow-xs space-y-8">
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-4 flex items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[#0F5132] dark:text-emerald-400">
            <Landmark className="w-6 h-6 shrink-0" />
            <h2 className="text-xl sm:text-2xl font-bold">{data.pageTitle}</h2>
          </div>
          <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">
            {data.bismillah}
          </p>
        </div>
      </div>

      {/* Campus Hero + Intro Paragraphs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          {data.introParagraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
        <div className="lg:col-span-5 space-y-4">
          <img
            src="./images/campus-hero.jpg"
            alt={lang === 'bn' ? siteSettings.madrasahNameBn : siteSettings.madrasahNameEn}
            referrerPolicy="no-referrer"
            className="w-full h-56 sm:h-64 object-cover rounded-xl border border-slate-200 dark:border-slate-700 shadow-xs"
          />
          <div className="p-4 bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 rounded-xl space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-300">{p.eiinLabel}</span>
              <span className="font-numeric font-bold text-[#0F5132] dark:text-emerald-400">
                {formatNumber(institutionProfile.eiin, lang)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-300">{p.madrasahCodeLabel}</span>
              <span className="font-numeric font-bold text-[#0F5132] dark:text-emerald-400">
                {formatNumber(institutionProfile.madrasahCode, lang)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* History, Educated Community Contribution & Heritage */}
      <div className="space-y-5">
        {data.sections.map((sec) => (
          <section
            key={sec.id}
            className="p-5 bg-slate-50/70 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl space-y-2.5"
          >
            <h3 className="text-base sm:text-lg font-bold text-[#0F5132] dark:text-emerald-400 flex items-center gap-2">
              <BookOpenCheck className="w-4 h-4 shrink-0 text-[#D97706]" />
              <span>{sec.title}</span>
            </h3>
            {sec.paragraphs.map((para, idx) => (
              <p key={idx} className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {para}
              </p>
            ))}
          </section>
        ))}
      </div>

      {/* Goals & Commitment */}
      <section className="p-5 sm:p-6 bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900 rounded-xl space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-[#0F5132] dark:text-emerald-400 flex items-center gap-2">
          <Sparkles className="w-4 h-4 shrink-0 text-[#D97706]" />
          <span>{data.goalsTitle}</span>
        </h3>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
          {data.goals.map((goal, idx) => (
            <li key={idx} className="flex items-start gap-2 leading-relaxed">
              <CheckCircle2 className="w-4 h-4 text-[#0F5132] dark:text-emerald-400 shrink-0 mt-0.5" />
              <span>{goal}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Future Expectations */}
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-[#0F5132] dark:text-emerald-400">
          {data.futureTitle}
        </h3>
        {data.futureParagraphs.map((para, idx) => (
          <p key={idx} className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {para}
          </p>
        ))}
      </section>

      {/* Institution Profile Table */}
      <section className="border-t border-slate-200 dark:border-slate-800 pt-6 space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-[#0F5132] dark:text-emerald-400 flex items-center gap-2">
          <MapPin className="w-4 h-4 text-[#D97706] shrink-0" />
          <span>{data.profileTitle}</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {data.profileRows.map((row) => (
            <div
              key={row.label}
              className="px-4 py-2.5 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-lg flex items-center justify-between gap-3 text-xs"
            >
              <span className="font-semibold text-slate-600 dark:text-slate-400">{row.label}:</span>
              <span className="font-bold text-slate-900 dark:text-slate-100 text-right">{row.value}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
