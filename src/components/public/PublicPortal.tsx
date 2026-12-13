import React, { useState } from 'react';
import {
  Users,
  GraduationCap,
  CalendarClock,
  Award,
  FileDown,
  Printer,
  CheckCircle2,
  X,
  ArrowRight
} from 'lucide-react';
import {
  Language,
  PublicSection,
  Department,
  Notice,
  DonorProject,
  Student,
  ExamMark,
  AdmissionApplication,
  ContactInquiry
} from '../../types';
import { leadershipMessages } from '../../data/institutionalData';
import { getPortalStrings } from '../../i18n/portalStrings';
import { translations, formatNumber } from '../../i18n/translations';
import { BreakingTicker } from './BreakingTicker';
import { HeroSlider } from './HeroSlider';
import { PublicSidebar } from './PublicSidebar';
import { PublicSubViews } from './PublicSubViews';

interface PublicPortalProps {
  lang: Language;
  activeSection: PublicSection;
  onSelectSection: (section: PublicSection) => void;
  departments: Department[];
  notices: Notice[];
  projects: DonorProject[];
  students: Student[];
  marks: ExamMark[];
  admissionModalOpen: boolean;
  setAdmissionModalOpen: (open: boolean) => void;
  onSaveAdmission: (application: AdmissionApplication) => void;
  onSaveInquiry: (inquiry: ContactInquiry) => void;
}

export const PublicPortal: React.FC<PublicPortalProps> = ({
  lang,
  activeSection,
  onSelectSection,
  departments,
  notices,
  projects,
  students,
  marks,
  admissionModalOpen,
  setAdmissionModalOpen,
  onSaveAdmission,
  onSaveInquiry
}) => {
  const p = getPortalStrings(lang);
  const t = translations[lang];

  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null);
  const [leaderModalRole, setLeaderModalRole] = useState<'chairman' | 'superintendent' | null>(null);

  // Admission form state
  const [applicantName, setApplicantName] = useState('');
  const [guardianName, setGuardianName] = useState('');
  const [guardianPhone, setGuardianPhone] = useState('');
  const [targetDept, setTargetDept] = useState<'NOORANI' | 'IBTEDA_I' | 'SECONDARY'>('NOORANI');
  const [targetClass, setTargetClass] = useState('Class 6');
  const [previousSchool, setPreviousSchool] = useState('');
  const [applicationSuccess, setApplicationSuccess] = useState<string | null>(null);

  const handleAdmissionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName.trim() || !guardianName.trim() || !guardianPhone.trim()) return;

    const trackingId = `TQBM-ADM-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    onSaveAdmission({
      id: `adm_${Date.now()}`,
      trackingId,
      applicantNameBn: applicantName,
      applicantNameEn: applicantName,
      targetDepartment: targetDept,
      targetClass,
      guardianNameBn: guardianName,
      guardianNameEn: guardianName,
      phone: guardianPhone,
      previousInstitute: previousSchool,
      appliedDate: new Date().toISOString().split('T')[0],
      status: 'PENDING'
    });
    setApplicationSuccess(trackingId);
    setApplicantName('');
    setGuardianName('');
    setGuardianPhone('');
    setPreviousSchool('');
  };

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

  const activeLeader = leaderModalRole ? leadershipMessages[leaderModalRole] : null;

  return (
    <div className="space-y-6 pb-10">
      {/* Breaking Notice Ticker right below navbar */}
      <div className="-mx-4 sm:-mx-6 lg:-mx-8 -mt-6">
        <BreakingTicker
          lang={lang}
          notices={notices}
          onSelectNotice={(n) => setSelectedNotice(n)}
        />
      </div>

      {/* Hero Campus Slider on Home */}
      {activeSection === 'home' && (
        <HeroSlider
          lang={lang}
          onOpenAdmission={() => {
            setApplicationSuccess(null);
            setAdmissionModalOpen(true);
          }}
          onViewResults={() => onSelectSection('results')}
        />
      )}

      {/* 2-Column Institutional Layout (70% Main Content / 30% Sidebar) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Main Content (70%) */}
        <div className="lg:col-span-8 space-y-6">
          {activeSection === 'home' ? (
            <>
              {/* 1. Brief Madrasah History */}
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

              {/* 2. Quick Box Cards (Students, Teachers, Routine, Results) */}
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

              {/* 3. Notice Board (Latest 6 Notices with PDF/Print button) */}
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
                  {notices.slice(0, 6).map((notice) => (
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

              {/* 4. Academic Divisions & Donor Highlight */}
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
                      onClick={() => {
                        setTargetDept(dept.code);
                        setApplicationSuccess(null);
                        setAdmissionModalOpen(true);
                      }}
                      className="text-xs font-bold text-[#0F5132] hover:text-[#D97706] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>{p.onlineApplyBtn}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </section>
            </>
          ) : (
            <PublicSubViews
              lang={lang}
              section={activeSection}
              departments={departments}
              notices={notices}
              students={students}
              marks={marks}
              onSelectNotice={(n) => setSelectedNotice(n)}
              onSaveInquiry={onSaveInquiry}
              onOpenAdmission={() => {
                setApplicationSuccess(null);
                setAdmissionModalOpen(true);
              }}
            />
          )}
        </div>

        {/* Right Sidebar (30%) */}
        <div className="lg:col-span-4">
          <PublicSidebar
            lang={lang}
            onReadLeaderMessage={(role) => setLeaderModalRole(role)}
          />
        </div>
      </div>

      {/* Notice Reader & PDF Print Modal */}
      {selectedNotice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="w-full max-w-xl bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden" role="dialog">
            <div className="flex items-center justify-between px-6 py-4 bg-[#0F5132] text-white print:hidden">
              <h3 className="text-sm font-bold">{p.noticeModalTitle}</h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold bg-white text-[#0F5132] rounded cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>{p.downloadPdfBtn}</span>
                </button>
                <button
                  onClick={() => setSelectedNotice(null)}
                  className="p-1 text-emerald-100 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div className="text-xs text-slate-500 font-numeric flex items-center gap-2">
                <span>{selectedNotice.publishedDate}</span>
                <span>·</span>
                <span>{lang === 'bn' ? selectedNotice.authorBn : selectedNotice.authorEn}</span>
              </div>
              <h4 className="text-lg font-bold text-slate-900">
                {lang === 'bn' ? selectedNotice.titleBn : selectedNotice.titleEn}
              </h4>
              <p className="text-sm text-slate-700 leading-relaxed">
                {lang === 'bn' ? selectedNotice.bodyBn : selectedNotice.bodyEn}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Leadership Message Modal */}
      {activeLeader && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="w-full max-w-lg bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden" role="dialog">
            <div className="flex items-center justify-between px-6 py-4 bg-[#0F5132] text-white">
              <h3 className="text-sm font-bold">
                {lang === 'bn' ? activeLeader.titleBn : activeLeader.titleEn}
              </h3>
              <button onClick={() => setLeaderModalRole(null)} className="p-1 text-emerald-100 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-4">
                <img
                  src={activeLeader.image}
                  alt={lang === 'bn' ? activeLeader.nameBn : activeLeader.nameEn}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-xl object-cover border border-slate-200"
                />
                <div>
                  <h4 className="text-base font-bold text-slate-900">
                    {lang === 'bn' ? activeLeader.nameBn : activeLeader.nameEn}
                  </h4>
                  <p className="text-xs text-[#0F5132] font-semibold">
                    {lang === 'bn' ? activeLeader.titleBn : activeLeader.titleEn}
                  </p>
                </div>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                {lang === 'bn' ? activeLeader.fullBn : activeLeader.fullEn}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Online Admission Modal */}
      {admissionModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="w-full max-w-lg bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden" role="dialog">
            <div className="flex items-center justify-between px-6 py-4 bg-[#0F5132] text-white">
              <h3 className="text-base font-bold">{t.admissionModalTitle}</h3>
              <button onClick={() => setAdmissionModalOpen(false)} className="p-1 text-emerald-100 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              {applicationSuccess ? (
                <div className="text-center py-4 space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-[#0F5132] mx-auto" />
                  <p className="text-sm font-bold text-slate-900">{t.applicationSuccessMsg}</p>
                  <p className="text-lg font-numeric font-bold text-[#D97706]">{applicationSuccess}</p>
                  <button
                    onClick={() => setAdmissionModalOpen(false)}
                    className="px-4 py-2 text-xs font-semibold bg-[#0F5132] text-white rounded-lg cursor-pointer"
                  >
                    {t.closeBtn}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleAdmissionSubmit} className="space-y-4">
                  <input
                    type="text"
                    required
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    placeholder={`${t.applicantName} *`}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-[#0F5132]"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <select
                      value={targetDept}
                      onChange={(e) => setTargetDept(e.target.value as typeof targetDept)}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                    >
                      <option value="NOORANI">{t.dept_NOORANI}</option>
                      <option value="IBTEDA_I">{t.dept_IBTEDA_I}</option>
                      <option value="SECONDARY">{t.dept_SECONDARY}</option>
                    </select>
                    <input
                      type="text"
                      value={targetClass}
                      onChange={(e) => setTargetClass(e.target.value)}
                      placeholder={t.targetClass}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      value={guardianName}
                      onChange={(e) => setGuardianName(e.target.value)}
                      placeholder={`${t.guardianName} *`}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                    />
                    <input
                      type="tel"
                      required
                      value={guardianPhone}
                      onChange={(e) => setGuardianPhone(e.target.value)}
                      placeholder={`${t.guardianPhone} *`}
                      className="w-full px-3 py-2 text-xs font-numeric border border-slate-300 rounded-lg"
                    />
                  </div>
                  <input
                    type="text"
                    value={previousSchool}
                    onChange={(e) => setPreviousSchool(e.target.value)}
                    placeholder={t.previousSchool}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setAdmissionModalOpen(false)}
                      className="px-4 py-2 text-xs font-medium bg-slate-100 text-slate-700 rounded-lg cursor-pointer"
                    >
                      {t.closeBtn}
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 text-xs font-bold bg-[#D97706] hover:bg-amber-600 text-white rounded-lg cursor-pointer"
                    >
                      {t.submitApplicationBtn}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
