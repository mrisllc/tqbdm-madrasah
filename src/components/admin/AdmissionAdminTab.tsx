import React, { useState } from 'react';
import { CheckCircle2, XCircle, Search, Printer, Save } from 'lucide-react';
import {
  AdmissionApplication,
  AdmissionCircular,
  AdmissionStatus,
  Language
} from '../../types';
import { admissionClassOptions } from '../../data/institutionalData';
import { getAdmissionStrings } from '../../i18n/admissionStrings';
import { AdmissionReceiptModal } from '../public/AdmissionReceiptModal';

interface AdmissionAdminTabProps {
  lang: Language;
  circular: AdmissionCircular;
  admissions: AdmissionApplication[];
  onUpdateCircular: (circular: AdmissionCircular) => void;
  onUpdateStatus: (id: string, status: AdmissionStatus, remarks?: string) => void;
}

export const AdmissionAdminTab: React.FC<AdmissionAdminTabProps> = ({
  lang,
  circular,
  admissions,
  onUpdateCircular,
  onUpdateStatus
}) => {
  const s = getAdmissionStrings(lang);

  const [draftCircular, setDraftCircular] = useState<AdmissionCircular>(circular);
  const [savedNotice, setSavedNotice] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | AdmissionStatus>('ALL');
  const [remarksMap, setRemarksMap] = useState<Record<string, string>>({});
  const [previewApp, setPreviewApp] = useState<AdmissionApplication | null>(null);

  const toggleClass = (clsValue: string) => {
    setDraftCircular((prev) => {
      const exists = prev.allowedClasses.includes(clsValue);
      return {
        ...prev,
        allowedClasses: exists
          ? prev.allowedClasses.filter((c) => c !== clsValue)
          : [...prev.allowedClasses, clsValue]
      };
    });
  };

  const handleSaveCircular = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateCircular(draftCircular);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const filteredApps = admissions.filter((app) => {
    const matchesStatus = statusFilter === 'ALL' || app.status === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      app.trackingId.toLowerCase().includes(q) ||
      app.studentNameBn.toLowerCase().includes(q) ||
      app.studentNameEn.toLowerCase().includes(q) ||
      app.birthRegNo.includes(q);
    return matchesStatus && matchesQuery;
  });

  const statusBadge = (status: AdmissionStatus) => {
    if (status === 'Approved') {
      return (
        <span className="px-2.5 py-0.5 text-[11px] font-bold bg-emerald-100 text-emerald-800 rounded">
          {s.statusApproved}
        </span>
      );
    }
    if (status === 'Rejected') {
      return (
        <span className="px-2.5 py-0.5 text-[11px] font-bold bg-rose-100 text-rose-800 rounded">
          {s.statusRejected}
        </span>
      );
    }
    return (
      <span className="px-2.5 py-0.5 text-[11px] font-bold bg-amber-100 text-amber-800 rounded">
        {s.statusPending}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Step 1: Circular Control Panel */}
      <form
        onSubmit={handleSaveCircular}
        className="p-5 bg-white border border-slate-200 rounded-xl shadow-xs space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <h3 className="text-sm font-bold text-[#0F5132]">{s.circularConfigTitle}</h3>
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800 cursor-pointer">
            <input
              type="checkbox"
              checked={draftCircular.isActive}
              onChange={(e) => setDraftCircular({ ...draftCircular, isActive: e.target.checked })}
              className="rounded accent-[#0F5132]"
            />
            <span>{s.circularActiveLabel}</span>
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              {lang === 'bn' ? 'শিক্ষাবর্ষ' : 'Academic Year'}
            </label>
            <input
              type="text"
              value={draftCircular.academicYear}
              onChange={(e) => setDraftCircular({ ...draftCircular, academicYear: e.target.value })}
              className="w-full px-3 py-2 text-xs font-numeric border border-slate-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">{s.startDateLabel}</label>
            <input
              type="date"
              value={draftCircular.startDate}
              onChange={(e) => setDraftCircular({ ...draftCircular, startDate: e.target.value })}
              className="w-full px-3 py-2 text-xs font-numeric border border-slate-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">{s.endDateLabel}</label>
            <input
              type="date"
              value={draftCircular.endDate}
              onChange={(e) => setDraftCircular({ ...draftCircular, endDate: e.target.value })}
              className="w-full px-3 py-2 text-xs font-numeric border border-slate-300 rounded-lg"
            />
          </div>
        </div>

        <div className="space-y-2">
          <span className="block text-[11px] font-semibold text-slate-600">
            {lang === 'bn' ? 'ভর্তির জন্য অনুমোদিত শ্রেণিসমূহ:' : 'Open Classes for Admission:'}
          </span>
          <div className="flex flex-wrap gap-2">
            {admissionClassOptions.map((cls) => {
              const checked = draftCircular.allowedClasses.includes(cls.value);
              return (
                <label
                  key={cls.value}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs rounded-lg border cursor-pointer ${
                    checked
                      ? 'bg-emerald-50 border-[#0F5132] text-[#0F5132] font-semibold'
                      : 'bg-slate-50 border-slate-200 text-slate-600'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleClass(cls.value)}
                    className="accent-[#0F5132]"
                  />
                  <span>{lang === 'bn' ? cls.labelBn : cls.labelEn}</span>
                </label>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-3 pt-1">
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-[#0F5132] hover:bg-[#14532D] text-white rounded-lg cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{s.saveCircularBtn}</span>
          </button>
          {savedNotice && (
            <span className="text-xs font-semibold text-emerald-700">
              {lang === 'bn' ? 'সার্কুলার সফলভাবে হালনাগাদ হয়েছে।' : 'Circular settings saved.'}
            </span>
          )}
        </div>
      </form>

      {/* Step 4: Applications Approval Queue */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === 'bn' ? 'ট্র্যাকিং আইডি, নাম বা জন্ম নিবন্ধন দিয়ে খুঁজুন...' : 'Search by Tracking ID, Name, or Birth Reg...'}
              className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
            />
          </div>
          <div className="flex items-center gap-2">
            {(['ALL', 'Pending', 'Approved', 'Rejected'] as const).map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer ${
                  statusFilter === st
                    ? 'bg-[#0F5132] text-white border-[#0F5132]'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {st === 'ALL'
                  ? lang === 'bn'
                    ? 'সকল'
                    : 'All'
                  : st === 'Pending'
                  ? s.statusPending
                  : st === 'Approved'
                  ? s.statusApproved
                  : s.statusRejected}
              </button>
            ))}
          </div>
        </div>

        {filteredApps.length === 0 ? (
          <div className="p-6 bg-white border border-slate-200 rounded-xl text-center text-xs text-slate-500">
            {s.notFoundMsg}
          </div>
        ) : (
          <div className="space-y-3">
            {filteredApps.map((app) => {
              const remarks = remarksMap[app.id] ?? app.adminRemarks ?? '';
              return (
                <div
                  key={app.id}
                  className="p-4 bg-white border border-slate-200 rounded-xl shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={app.photoDataUrl || './images/campus-hero.jpg'}
                      alt={app.studentNameEn}
                      className="w-14 h-16 object-cover rounded-lg border border-slate-200 shrink-0"
                    />
                    <div className="space-y-1 text-xs">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-numeric font-bold text-[#0F5132] bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                          {app.trackingId}
                        </span>
                        {statusBadge(app.status)}
                      </div>
                      <h4 className="text-sm font-bold text-slate-900">
                        {lang === 'bn' ? app.studentNameBn : app.studentNameEn}
                      </h4>
                      <p className="text-slate-600 font-numeric">
                        {app.className} ({app.groupName}) · {lang === 'bn' ? 'জন্ম নিবন্ধন:' : 'Birth Reg:'} {app.birthRegNo}
                      </p>
                      <p className="text-slate-500">
                        {lang === 'bn' ? `অভিভাবক: ${app.fatherName} · ${app.phone}` : `Father: ${app.fatherName} · ${app.phone}`}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                    <input
                      type="text"
                      value={remarks}
                      onChange={(e) => setRemarksMap({ ...remarksMap, [app.id]: e.target.value })}
                      placeholder={lang === 'bn' ? 'অফিস মন্তব্য লিখুন...' : 'Admin remarks...'}
                      className="w-full sm:w-auto sm:min-w-[190px] px-3 py-1.5 text-xs border border-slate-300 rounded-lg"
                    />
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onUpdateStatus(app.id, 'Approved', remarks)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold bg-[#0F5132] hover:bg-[#14532D] text-white rounded-lg cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{s.approveBtn}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onUpdateStatus(app.id, 'Rejected', remarks)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white rounded-lg cursor-pointer"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        <span>{s.rejectBtn}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPreviewApp(app)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg cursor-pointer"
                        title={s.printAdmitBtn}
                      >
                        <Printer className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <AdmissionReceiptModal
        lang={lang}
        application={previewApp}
        onClose={() => setPreviewApp(null)}
      />
    </div>
  );
};
