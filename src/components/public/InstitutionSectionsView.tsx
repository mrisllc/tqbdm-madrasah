import React from 'react';
import {
  MessageSquareQuote,
  ShieldCheck,
  Building2,
  Home,
  Phone,
  MapPin,
  Clock,
  GraduationCap,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { Language, PublicSection, SiteSettings } from '../../types';
import { codeOfConductSections, branchDirectory } from '../../data/portalNavigationData';

interface InstitutionSectionsViewProps {
  lang: Language;
  section: Extract<
    PublicSection,
    'directors_messages' | 'code_of_conduct' | 'branches' | 'residential' | 'boys_branch'
  >;
  siteSettings: SiteSettings;
  onOpenAdmission: () => void;
}

export const InstitutionSectionsView: React.FC<InstitutionSectionsViewProps> = ({
  lang,
  section,
  siteSettings,
  onOpenAdmission
}) => {
  if (section === 'directors_messages') {
    const leaders = [
      {
        id: 'chair',
        name: lang === 'bn' ? siteSettings.chairmanNameBn : siteSettings.chairmanNameEn,
        title: lang === 'bn' ? siteSettings.chairmanTitleBn : siteSettings.chairmanTitleEn,
        image: siteSettings.chairmanImage,
        body: lang === 'bn' ? siteSettings.chairmanFullBn : siteSettings.chairmanFullEn
      },
      {
        id: 'super',
        name: lang === 'bn' ? siteSettings.superNameBn : siteSettings.superNameEn,
        title: lang === 'bn' ? siteSettings.superTitleBn : siteSettings.superTitleEn,
        image: siteSettings.superImage,
        body: lang === 'bn' ? siteSettings.superFullBn : siteSettings.superFullEn
      }
    ];

    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="border-b border-slate-200 dark:border-slate-800 pb-4 flex items-center gap-2.5">
          <MessageSquareQuote className="w-6 h-6 text-[#0F5132] dark:text-emerald-400" />
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F5132] dark:text-emerald-400">
              {lang === 'bn' ? 'পরিচালকগণের বাণী' : "Directors' Messages"}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'bn'
                ? 'প্রতিষ্ঠানের পরিচালনা পর্ষদ ও অধ্যক্ষের দিকনির্দেশনা'
                : 'Guidance from the Managing Committee and Madrasah Administration'}
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {leaders.map((leader) => (
            <article
              key={leader.id}
              className="p-5 bg-slate-50/70 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl flex flex-col sm:flex-row gap-5 items-start"
            >
              <img
                src={leader.image}
                alt={leader.name}
                referrerPolicy="no-referrer"
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl object-cover border border-emerald-200 dark:border-emerald-800 shrink-0"
              />
              <div className="space-y-2">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                    {leader.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#0F5132] dark:text-emerald-400">
                    {leader.title}
                  </p>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                  {leader.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    );
  }

  if (section === 'code_of_conduct') {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="border-b border-slate-200 dark:border-slate-800 pb-4 flex items-center gap-2.5">
          <ShieldCheck className="w-6 h-6 text-[#0F5132] dark:text-emerald-400" />
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F5132] dark:text-emerald-400">
              {lang === 'bn' ? 'সকলের করণীয় ও আচরণবিধি' : 'Code of Conduct & Guidelines'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'bn'
                ? 'শিক্ষার্থী, অভিভাবক ও শিক্ষকমণ্ডলীর জন্য পালনীয় নীতিমালা'
                : 'Essential responsibilities for students, guardians, and faculty members'}
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {codeOfConductSections.map((group) => {
            const list = lang === 'bn' ? group.itemsBn : group.itemsEn;
            return (
              <div
                key={group.id}
                className="p-5 bg-slate-50/70 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl space-y-3"
              >
                <h3 className="text-base font-bold text-[#0F5132] dark:text-emerald-400">
                  {lang === 'bn' ? group.titleBn : group.titleEn}
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  {list.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#0F5132] dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (section === 'branches') {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="border-b border-slate-200 dark:border-slate-800 pb-4 flex items-center gap-2.5">
          <Building2 className="w-6 h-6 text-[#0F5132] dark:text-emerald-400" />
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F5132] dark:text-emerald-400">
              {lang === 'bn' ? 'মাদ্রাসার ব্রাঞ্চ সমূহ' : 'Madrasah Branches & Campuses'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'bn'
                ? 'খুরুশকুল ও কক্সবাজার সদরে পরিচালিত শাখাসমূহ'
                : "Operational campuses across Khurushkul, Cox's Bazar Sadar"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {branchDirectory.map((branch) => (
            <div
              key={branch.id}
              className="p-5 bg-slate-50/70 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl space-y-2.5"
            >
              <span className="inline-block px-2.5 py-0.5 text-[11px] font-bold bg-emerald-100 dark:bg-emerald-900/60 text-[#0F5132] dark:text-emerald-300 rounded">
                {lang === 'bn' ? branch.badgeBn : branch.badgeEn}
              </span>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {lang === 'bn' ? branch.nameBn : branch.nameEn}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-300">
                <p className="flex items-start gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#0F5132] dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>{lang === 'bn' ? branch.addressBn : branch.addressEn}</span>
                </p>
                <p className="flex items-center gap-1.5 font-numeric">
                  <Phone className="w-3.5 h-3.5 text-[#0F5132] dark:text-emerald-400 shrink-0" />
                  <span>{lang === 'bn' ? branch.phoneBn : branch.phoneEn}</span>
                </p>
                <p className="flex items-start gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-[#D97706] shrink-0 mt-0.5" />
                  <span>{lang === 'bn' ? branch.classesBn : branch.classesEn}</span>
                </p>
                <p className="flex items-start gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#0F5132] dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>{lang === 'bn' ? branch.timingBn : branch.timingEn}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (section === 'residential') {
    const features =
      lang === 'bn'
        ? [
            '২৪ ঘণ্টা অভিজ্ঞ মহিলা হাফেজা ও ওয়ার্ডেনের সার্বক্ষণিক নিরাপত্তা ও তত্ত্বাবধান।',
            'তিন বেলা পুষ্টিকর ও স্বাস্থ্যসম্মত হালাল খাবার এবং বিশুদ্ধ পানির ব্যবস্থা।',
            'ফজর থেকে এশা পর্যন্ত পাঁচ ওয়াক্ত জামাতে নামাজ, হিফজ তাজবীদ ও রাতের বিশেষ তদারকি ক্লাস।',
            'সিসিটিভি পর্যবেক্ষণ, অভিভাবক সাক্ষাৎ কার্ড ও প্রাথমিক চিকিৎসা সুবিধা।'
          ]
        : [
            '24/7 female warden supervision and secure gated residential campus for girls.',
            'Nutritious, hygienic halal meals three times daily with filtered drinking water.',
            'Structured daily routine covering 5 daily prayers, Hifz/Tajweed practice, and evening study.',
            'CCTV-monitored entry, verified guardian visitor passes, and first-aid care.'
          ];

    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="border-b border-slate-200 dark:border-slate-800 pb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Home className="w-6 h-6 text-[#0F5132] dark:text-emerald-400" />
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#0F5132] dark:text-emerald-400">
                {lang === 'bn' ? 'আবাসিক (বোর্ডিং) বিভাগ' : 'Residential Boarding Wing'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'bn'
                  ? 'নিরাপদ, সুশৃঙ্খল ও দ্বীনি পরিবেশে আবাসিক ছাত্রীনিবাস'
                  : 'Safe, disciplined, and Islamic residential boarding for female students'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenAdmission}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-[#D97706] hover:bg-amber-600 text-white rounded-lg cursor-pointer"
          >
            <span>{lang === 'bn' ? 'আবাসিক ভর্তির আবেদন' : 'Apply for Residential Seat'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <ul className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
          {features.map((feat, idx) => (
            <li
              key={idx}
              className="p-3.5 bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 rounded-lg flex items-start gap-2.5"
            >
              <CheckCircle2 className="w-4 h-4 text-[#0F5132] dark:text-emerald-400 shrink-0 mt-0.5" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  // boys_branch
  const boysBranch = branchDirectory[2];
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 shadow-xs space-y-6">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-block px-2.5 py-0.5 text-[11px] font-bold bg-amber-100 dark:bg-amber-900/50 text-[#D97706] dark:text-amber-300 rounded mb-1.5">
            {lang === 'bn' ? boysBranch.badgeBn : boysBranch.badgeEn}
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-[#0F5132] dark:text-emerald-400">
            {lang === 'bn' ? boysBranch.nameBn : boysBranch.nameEn}
          </h2>
        </div>
        <button
          type="button"
          onClick={onOpenAdmission}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-[#0F5132] hover:bg-[#14532D] text-white rounded-lg cursor-pointer"
        >
          <span>{lang === 'bn' ? 'বালক শাখায় ভর্তি আবেদন' : "Apply to Boys' Branch"}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        {lang === 'bn'
          ? 'বালিকা শাখা থেকে সম্পূর্ণ পৃথক পরিবেশে ও অভিজ্ঞ আলেম শিক্ষকদের তত্ত্বাবধানে নূরানি শিশু শ্রেণি থেকে ৫ম শ্রেণি এবং পূর্ণাঙ্গ আবাসিক ও অনাবাসিক হিফজুল কুরআন বিভাগ পরিচালিত হয়।'
          : 'Operated in a dedicated campus separate from the girls’ wing under experienced male Islamic scholars, offering Noorani Play to Class 5 alongside residential and day-scholar Hifzul Quran programs.'}
      </p>

      <div className="p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700 dark:text-slate-300">
        <p className="flex items-start gap-2">
          <MapPin className="w-4 h-4 text-[#0F5132] dark:text-emerald-400 shrink-0 mt-0.5" />
          <span>{lang === 'bn' ? boysBranch.addressBn : boysBranch.addressEn}</span>
        </p>
        <p className="flex items-center gap-2 font-numeric">
          <Phone className="w-4 h-4 text-[#0F5132] dark:text-emerald-400 shrink-0" />
          <span>{lang === 'bn' ? boysBranch.phoneBn : boysBranch.phoneEn}</span>
        </p>
        <p className="flex items-start gap-2">
          <GraduationCap className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
          <span>{lang === 'bn' ? boysBranch.classesBn : boysBranch.classesEn}</span>
        </p>
        <p className="flex items-start gap-2">
          <Clock className="w-4 h-4 text-[#0F5132] dark:text-emerald-400 shrink-0 mt-0.5" />
          <span>{lang === 'bn' ? boysBranch.timingBn : boysBranch.timingEn}</span>
        </p>
      </div>
    </div>
  );
};
