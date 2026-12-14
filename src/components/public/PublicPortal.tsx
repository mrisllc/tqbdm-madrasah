import React, { useState } from 'react';
import {
  Users,
  GraduationCap,
  CalendarClock,
  Award,
  FileDown,
  ArrowRight,
  ArrowLeft,
  Home,
  Images
} from 'lucide-react';
import {
  Language,
  PublicSection,
  Department,
  Notice,
  DonorProject,
  StudentResultRecord,
  ResultPdfSheet,
  SiteSettings,
  AdmissionApplication,
  AdmissionCircular,
  ContactInquiry,
  Student
} from '../../types';
import { getPortalStrings } from '../../i18n/portalStrings';
import { translations, formatNumber } from '../../i18n/translations';
import { galleryPhotos } from '../../data/galleryData';
import { BreakingTicker } from './BreakingTicker';
import { HeroSlider } from './HeroSlider';
import { PublicSidebar } from './PublicSidebar';
import { PublicSubViews } from './PublicSubViews';
import { PublicModals } from './PublicModals';
import { AdmissionPage } from './AdmissionPage';

interface PublicPortalProps {
  lang: Language;
  activeSection: PublicSection;
  onSelectSection: (section: PublicSection) => void;
  departments: Department[];
  notices: Notice[];
  projects: DonorProject[];
  results: StudentResultRecord[];
  resultPdfs: ResultPdfSheet[];
  students: Student[];
  siteSettings: SiteSettings;
  circular: AdmissionCircular;
  admissions: AdmissionApplication[];
  onSaveAdmission: (application: AdmissionApplication) => void;
  onSaveInquiry: (inquiry: ContactInquiry) => void;
}

export const PublicPortal: React.FC<PublicPortalProps> = ({
  lang,
  activeSection,
  onSelectSection,
  departments,
  notices,
  results,
  resultPdfs,
  students,
  siteSettings,
  circular,
  admissions,
  onSaveAdmission,
  onSaveInquiry
}) => {
  const p = getPortalStrings(lang);
  const t = translations[lang];

  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null);
  const [leaderModalRole, setLeaderModalRole] = useState<'chairman' | 'superintendent' | null>(null);

  const quickBoxes: {
    id: string;
    title: string;
    sub: string;
    targetSection: PublicSection;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'qb_students',
      title: p.quickStudentsTitle,
      sub: p.quickStudentsSub,
      targetSection: 'about',
      icon: <Users className="w-6 h-6 text-[#0F5132]" />
    },
    {
      id: 'qb_teachers',
      title: p.quickTeachersTitle,
      sub: p.quickTeachersSub,
      targetSection: 'administration',
      icon: <GraduationCap className="w-6 h-6 text-[#0F5132]" />
    },
    {
      id: 'qb_routine',
      title: p.quickRoutineTitle,
      sub: p.quickRoutineSub,
      targetSection: 'academic',
      icon: <CalendarClock className="w-6 h-6 text-[#0F5132]" />
    },
    {
      id: 'qb_results',
      title: p.quickResultsTitle,
      sub: p.quickResultsSub,
      targetSection: 'results',
      icon: <Award className="w-6 h-6 text-[#D97706]" />
    }
  ];

  return (
    <div className="space-y-6 pb-10">
      <div className="-mx-4 sm:-mx-6 lg:-mx-8 -mt-6">
        <BreakingTicker
          lang={lang}
          notices={notices}
          onSelectNotice={(n) => setSelectedNotice(n)}
        />
      </div>

      {activeSection === 'home' ? (
        <HeroSlider
          lang={lang}
          onOpenAdmission={() => onSelectSection('admission')}
          onViewResults={() => onSelectSection('results')}
        />
      ) : (
        <div className="flex items-center justify-between gap-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 shadow-xs print:hidden">
          <button
            type="button"
            onClick={() => {
              onSelectSection('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0F5132] dark:text-emerald-400 hover:text-[#D97706] dark:hover:text-amber-300 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <Home className="w-4 h-4 shrink-0" />
            <span>{lang === 'bn' ? 'মূল পেজে ফিরে যান (প্রচ্ছদ)' : 'Back to Main Page (Home)'}</span>
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-6">
          {activeSection === 'home' ? (
            <>
              <section className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-3">
                <div className="border-b border-slate-200 pb-2.5 flex items-center justify-between">
                  <h2 className="text-lg sm:text-xl font-bold text-[#0F5132]">{p.historyTitle}</h2>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">{p.historyBody1}</p>
                <p className="text-sm text-slate-600 leading-relaxed">{p.historyBody2}</p>
                <button
                  onClick={() => onSelectSection('about')}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F5132] hover:text-[#D97706] transition-colors cursor-pointer"
                >
                  <span>{p.readMoreHistoryBtn}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-bold text-[#0F5132]">{p.quickBoxTitle}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {quickBoxes.map((box) => (
                    <button
                      key={box.id}
                      onClick={() => onSelectSection(box.targetSection)}
                      className="p-5 bg-white border border-slate-200 hover:border-[#0F5132] rounded-xl shadow-xs text-left flex items-center gap-4 transition-colors cursor-pointer group"
                    >
                      <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0 group-hover:bg-emerald-100 transition-colors">
                        {box.icon}
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#0F5132]">
                          {box.title}
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5">{box.sub}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </section>

              <section className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
                <div className="bg-[#0F5132] text-white px-5 py-3 flex items-center justify-between">
                  <h2 className="text-base font-bold">{p.noticeBoardHeader}</h2>
                  <button
                    onClick={() => onSelectSection('notices')}
                    className="text-xs font-semibold text-amber-300 hover:text-amber-200 cursor-pointer"
                  >
                    {p.viewAllNoticesBtn} →
                  </button>
                </div>

                <div className="divide-y divide-slate-200">
                  {notices
                    .filter((n) => !n.portalCategory || n.portalCategory === 'Notice')
                    .slice(0, 6)
                    .map((notice) => (
                    <div
                      key={notice.id}
                      className="p-4 hover:bg-slate-50/80 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2 text-xs text-slate-500 font-numeric">
                          <span>{notice.publishedDate}</span>
                          <span aria-hidden="true">·</span>
                          <span>{lang === 'bn' ? notice.authorBn : notice.authorEn}</span>
                          {notice.isEmergency && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-[#D97706] font-bold">{t.emergencyNotice}</span>
                            </>
                          )}
                        </div>
                        <button
                          onClick={() => setSelectedNotice(notice)}
                          className="text-sm font-semibold text-slate-900 hover:text-[#0F5132] text-left cursor-pointer block"
                        >
                          {lang === 'bn' ? notice.titleBn : notice.titleEn}
                        </button>
                      </div>

                      <button
                        onClick={() => setSelectedNotice(notice)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F5132] bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg shrink-0 cursor-pointer self-start sm:self-center whitespace-nowrap"
                      >
                        <FileDown className="w-3.5 h-3.5" />
                        <span>{p.downloadPdfBtn}</span>
                      </button>
                    </div>
                  ))}
                </div>
              </section>

              <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {departments.map((dept) => (
                  <div
                    key={dept.id}
                    className="p-4 bg-white border border-slate-200 rounded-xl shadow-xs flex flex-col justify-between space-y-3"
                  >
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-semibold text-[#D97706] block">
                        {lang === 'bn' ? dept.classRangeBn : dept.classRangeEn}
                      </span>
                      <h3 className="text-sm font-bold text-[#0F5132]">
                        {lang === 'bn' ? dept.nameBn : dept.nameEn}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {lang === 'bn' ? dept.descriptionBn : dept.descriptionEn}
                      </p>
                    </div>
                    <button
                      onClick={() => onSelectSection('admission')}
                      className="text-xs font-bold text-[#0F5132] hover:text-[#D97706] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>{p.onlineApplyBtn}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </section>

              <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-xs space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-2.5">
                  <h2 className="text-base sm:text-lg font-bold text-[#0F5132] dark:text-emerald-400 flex items-center gap-2">
                    <Images className="w-5 h-5 text-[#D97706] shrink-0" />
                    <span>{lang === 'bn' ? 'অনুষ্ঠান ও ছবি গ্যালারি' : 'Events & Photo Gallery'}</span>
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectSection('gallery');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-xs font-bold text-[#0F5132] dark:text-emerald-400 hover:text-[#D97706] cursor-pointer"
                  >
                    {lang === 'bn'
                      ? `সকল ${formatNumber(galleryPhotos.length, 'bn')}টি ছবি দেখুন →`
                      : `View All ${galleryPhotos.length} Photos →`}
                  </button>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {galleryPhotos.slice(0, 6).map((photo) => (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => {
                        onSelectSection('gallery');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="text-left rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 hover:border-[#0F5132] transition-colors group cursor-pointer"
                    >
                      <div className="h-28 sm:h-32 overflow-hidden">
                        <img
                          src={photo.image}
                          alt={lang === 'bn' ? photo.titleBn : photo.titleEn}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <p className="p-2 text-[11px] font-semibold text-slate-800 dark:text-slate-200 line-clamp-1">
                        {lang === 'bn' ? photo.titleBn : photo.titleEn}
                      </p>
                    </button>
                  ))}
                </div>
              </section>
            </>
          ) : activeSection === 'admission' ? (
            <AdmissionPage
              lang={lang}
              circular={circular}
              applications={admissions}
              onSubmitApplication={onSaveAdmission}
            />
          ) : (
            <PublicSubViews
              lang={lang}
              section={activeSection}
              departments={departments}
              notices={notices}
              results={results}
              resultPdfs={resultPdfs}
              students={students}
              siteSettings={siteSettings}
              onSelectNotice={(n) => setSelectedNotice(n)}
              onSaveInquiry={onSaveInquiry}
              onOpenAdmission={() => onSelectSection('admission')}
            />
          )}
        </div>

        <div className="lg:col-span-4">
          <PublicSidebar
            lang={lang}
            siteSettings={siteSettings}
            onReadLeaderMessage={(role) => setLeaderModalRole(role)}
          />
        </div>
      </div>

      <PublicModals
        lang={lang}
        siteSettings={siteSettings}
        selectedNotice={selectedNotice}
        onCloseNotice={() => setSelectedNotice(null)}
        leaderModalRole={leaderModalRole}
        onCloseLeader={() => setLeaderModalRole(null)}
      />
    </div>
  );
};
