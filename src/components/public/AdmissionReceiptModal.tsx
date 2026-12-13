import React from 'react';
import { Printer, X, CheckCircle2, Clock, XCircle } from 'lucide-react';
import { AdmissionApplication, Language } from '../../types';
import { institutionProfile } from '../../data/institutionalData';
import { getAdmissionStrings } from '../../i18n/admissionStrings';
import { formatNumber } from '../../i18n/translations';

interface AdmissionReceiptModalProps {
  lang: Language;
  application: AdmissionApplication | null;
  onClose: () => void;
}

export const AdmissionReceiptModal: React.FC<AdmissionReceiptModalProps> = ({
  lang,
  application,
  onClose
}) => {
  if (!application) return null;

  const s = getAdmissionStrings(lang);

  const statusBadge =
    application.status === 'Approved' ? (
      <span className="inline-flex items-center gap-1 text-emerald-800 font-bold">
        <CheckCircle2 className="w-4 h-4" />
        {s.statusApproved}
      </span>
    ) : application.status === 'Rejected' ? (
      <span className="inline-flex items-center gap-1 text-rose-700 font-bold">
        <XCircle className="w-4 h-4" />
        {s.statusRejected}
      </span>
    ) : (
      <span className="inline-flex items-center gap-1 text-amber-700 font-bold">
        <Clock className="w-4 h-4" />
        {s.statusPending}
      </span>
    );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-2xl border border-slate-300 overflow-hidden max-h-[92vh] flex flex-col" role="dialog">
        <div className="flex items-center justify-between px-6 py-3 bg-[#0F5132] text-white print:hidden">
          <h3 className="text-sm font-bold">{s.slipTitle}</h3>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-[#D97706] hover:bg-amber-600 text-white rounded cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{s.printAdmitBtn}</span>
            </button>
            <button onClick={onClose} className="p-1 text-emerald-100 hover:text-white cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8 overflow-y-auto space-y-5 bg-white text-slate-900">
          {/* Madrasah Official Letterhead */}
          <div className="text-center border-b-2 border-[#0F5132] pb-4 space-y-1">
            <h2 className="text-xl font-bold text-[#0F5132]">
              {lang === 'bn' ? institutionProfile.nameBn : institutionProfile.nameEn}
            </h2>
            <p className="text-xs text-slate-600">
              {lang === 'bn' ? institutionProfile.addressBn : institutionProfile.addressEn}
            </p>
            <p className="text-xs font-numeric text-slate-500">
              EIIN: {formatNumber(institutionProfile.eiin, lang)} · Code: {formatNumber(institutionProfile.madrasahCode, lang)}
            </p>
            <div className="pt-1 font-bold text-sm text-slate-900">{s.slipTitle}</div>
          </div>

          {/* Tracking ID & Photo Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 bg-slate-50 border border-slate-200 rounded-xl">
            <div className="space-y-1 text-xs">
              <div>
                <span className="text-slate-500">{lang === 'bn' ? 'ট্র্যাকিং আইডি:' : 'Tracking ID:'}</span>{' '}
                <strong className="font-numeric text-base text-[#0F5132]">{application.trackingId}</strong>
              </div>
              <div>
                <span className="text-slate-500">{lang === 'bn' ? 'শিক্ষাবর্ষ:' : 'Academic Year:'}</span>{' '}
                <strong className="font-numeric">{formatNumber(application.academicYear, lang)}</strong>
              </div>
              <div>
                <span className="text-slate-500">{lang === 'bn' ? 'আবেদনের অবস্থা:' : 'Current Status:'}</span>{' '}
                {statusBadge}
              </div>
            </div>

            <img
              src={application.photoDataUrl}
              alt={application.studentNameEn}
              referrerPolicy="no-referrer"
              className="w-24 h-28 object-cover rounded-lg border border-slate-300 bg-white shrink-0"
            />
          </div>

          {/* Applicant Details Table */}
          <table className="w-full text-xs border border-slate-300">
            <tbody className="divide-y divide-slate-200">
              <tr>
                <td className="p-2.5 bg-slate-50 font-semibold w-1/3 border-r border-slate-200">
                  {lang === 'bn' ? 'শিক্ষার্থীর নাম (বাংলা)' : 'Student Name (BN)'}
                </td>
                <td className="p-2.5 font-bold">{application.studentNameBn}</td>
              </tr>
              <tr>
                <td className="p-2.5 bg-slate-50 font-semibold border-r border-slate-200">
                  {lang === 'bn' ? 'শিক্ষার্থীর নাম (ইংরেজি)' : 'Student Name (EN)'}
                </td>
                <td className="p-2.5 font-semibold">{application.studentNameEn}</td>
              </tr>
              <tr>
                <td className="p-2.5 bg-slate-50 font-semibold border-r border-slate-200">
                  {lang === 'bn' ? 'ভর্তিচ্ছু শ্রেণি ও বিভাগ' : 'Target Class & Group'}
                </td>
                <td className="p-2.5 font-numeric">
                  {application.className} ({application.groupName})
                </td>
              </tr>
              <tr>
                <td className="p-2.5 bg-slate-50 font-semibold border-r border-slate-200">
                  {lang === 'bn' ? 'জন্ম তারিখ ও নিবন্ধন নং' : 'DOB & Birth Reg No'}
                </td>
                <td className="p-2.5 font-numeric">
                  {application.dob} · {application.birthRegNo}
                </td>
              </tr>
              <tr>
                <td className="p-2.5 bg-slate-50 font-semibold border-r border-slate-200">
                  {lang === 'bn' ? 'পিতা ও মাতার নাম' : "Father & Mother's Name"}
                </td>
                <td className="p-2.5">
                  {application.fatherName} · {application.motherName}
                </td>
              </tr>
              <tr>
                <td className="p-2.5 bg-slate-50 font-semibold border-r border-slate-200">
                  {lang === 'bn' ? 'মোবাইল ও ঠিকানা' : 'Phone & Address'}
                </td>
                <td className="p-2.5">
                  <span className="font-numeric font-semibold">{application.phone}</span> — {application.address}
                </td>
              </tr>
            </tbody>
          </table>

          {application.adminRemarks && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-900">
              <strong>{lang === 'bn' ? 'অফিস মন্তব্য:' : 'Office Remarks:'}</strong> {application.adminRemarks}
            </div>
          )}

          <div className="pt-8 flex justify-between items-end text-xs text-slate-600">
            <div>
              <div className="w-32 border-b border-slate-400 mb-1" />
              <span>{lang === 'bn' ? 'অভিভাবকের স্বাক্ষর' : 'Guardian Signature'}</span>
            </div>
            <div className="text-right">
              <div className="w-36 border-b border-slate-900 mb-1 ml-auto" />
              <span className="font-semibold text-slate-900">
                {lang === 'bn' ? 'সুপারিনটেনডেন্ট / অধ্যক্ষ' : 'Superintendent / Principal'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
