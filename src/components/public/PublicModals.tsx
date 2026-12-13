import React, { useState } from 'react';
import { Printer, CheckCircle2, X } from 'lucide-react';
import { Language, Notice, AdmissionApplication } from '../../types';
import { leadershipMessages, admissionClassOptions } from '../../data/institutionalData';
import { getPortalStrings } from '../../i18n/portalStrings';
import { translations } from '../../i18n/translations';

interface PublicModalsProps {
  lang: Language;
  selectedNotice: Notice | null;
  onCloseNotice: () => void;
  leaderModalRole: 'chairman' | 'superintendent' | null;
  onCloseLeader: () => void;
  admissionModalOpen: boolean;
  onCloseAdmission: () => void;
  initialDept: 'NOORANI' | 'IBTEDA_I' | 'SECONDARY';
  onSaveAdmission: (application: AdmissionApplication) => void;
}

export const PublicModals: React.FC<PublicModalsProps> = ({
  lang,
  selectedNotice,
  onCloseNotice,
  leaderModalRole,
  onCloseLeader,
  admissionModalOpen,
  onCloseAdmission,
  initialDept,
  onSaveAdmission
}) => {
  const p = getPortalStrings(lang);
  const t = translations[lang];

  const [applicantName, setApplicantName] = useState('');
  const [guardianName, setGuardianName] = useState('');
  const [guardianPhone, setGuardianPhone] = useState('');
  const [targetDept, setTargetDept] = useState<'NOORANI' | 'IBTEDA_I' | 'SECONDARY'>(initialDept);
  const [targetClass, setTargetClass] = useState('Class 6');
  const [previousSchool, setPreviousSchool] = useState('');
  const [applicationSuccess, setApplicationSuccess] = useState<string | null>(null);

  const activeLeader = leaderModalRole ? leadershipMessages[leaderModalRole] : null;

  const handleAdmissionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName.trim() || !guardianName.trim() || !guardianPhone.trim()) return;

    const trackingId = `TQBM-ADM-2027-${Math.floor(1000 + Math.random() * 9000)}`;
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

  return (
    <>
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
                <button onClick={onCloseNotice} className="p-1 text-emerald-100 hover:text-white cursor-pointer">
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

      {activeLeader && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="w-full max-w-lg bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden" role="dialog">
            <div className="flex items-center justify-between px-6 py-4 bg-[#0F5132] text-white">
              <h3 className="text-sm font-bold">{lang === 'bn' ? activeLeader.titleBn : activeLeader.titleEn}</h3>
              <button onClick={onCloseLeader} className="p-1 text-emerald-100 hover:text-white cursor-pointer">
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

      {admissionModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="w-full max-w-lg bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden" role="dialog">
            <div className="flex items-center justify-between px-6 py-4 bg-[#0F5132] text-white">
              <h3 className="text-base font-bold">{t.admissionModalTitle}</h3>
              <button
                onClick={() => {
                  setApplicationSuccess(null);
                  onCloseAdmission();
                }}
                className="p-1 text-emerald-100 hover:text-white cursor-pointer"
              >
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
                    onClick={() => {
                      setApplicationSuccess(null);
                      onCloseAdmission();
                    }}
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
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
                    >
                      <option value="NOORANI">{t.dept_NOORANI}</option>
                      <option value="IBTEDA_I">{t.dept_IBTEDA_I}</option>
                      <option value="SECONDARY">{t.dept_SECONDARY}</option>
                    </select>
                    <select
                      value={targetClass}
                      onChange={(e) => setTargetClass(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
                    >
                      {admissionClassOptions.map((c) => (
                        <option key={c.value} value={c.value}>
                          {lang === 'bn' ? c.labelBn : c.labelEn}
                        </option>
                      ))}
                    </select>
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
                      onClick={onCloseAdmission}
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
    </>
  );
};
