import React, { useState } from 'react';
import { Search, CheckCircle2, Clock, XCircle, Printer } from 'lucide-react';
import { AdmissionApplication, Language } from '../../types';
import { getAdmissionStrings } from '../../i18n/admissionStrings';

interface AdmissionStatusTabProps {
  lang: Language;
  applications: AdmissionApplication[];
  initialTrackingId?: string;
  onOpenReceipt: (app: AdmissionApplication) => void;
}

export const AdmissionStatusTab: React.FC<AdmissionStatusTabProps> = ({
  lang,
  applications,
  initialTrackingId = 'ADM-2027-001',
  onOpenReceipt
}) => {
  const s = getAdmissionStrings(lang);
  const [query, setQuery] = useState(initialTrackingId);
  const [searchedQuery, setSearchedQuery] = useState(initialTrackingId);

  const normalized = searchedQuery.trim().toLowerCase();
  const matched = applications.find(
    (a) =>
      a.trackingId.toLowerCase() === normalized ||
      a.birthRegNo.toLowerCase() === normalized
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchedQuery(query);
  };

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-base font-bold text-[#0F5132]">{s.statusLookupTitle}</h3>
        <p className="text-xs text-slate-500 mt-0.5">{s.statusLookupHint}</p>
      </div>

      <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={s.trackingPlaceholder}
            className="w-full pl-9 pr-3 py-2 text-xs font-numeric border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-[#0F5132]"
          />
        </div>
        <button
          type="submit"
          className="px-5 py-2 text-xs font-bold bg-[#0F5132] hover:bg-[#14532D] text-white rounded-lg cursor-pointer whitespace-nowrap"
        >
          {s.searchBtn}
        </button>
      </form>

      {matched ? (
        <div className="p-5 border border-slate-200 rounded-xl bg-slate-50/70 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-3">
            <div className="flex items-center gap-3">
              <img
                src={matched.photoDataUrl}
                alt={matched.studentNameEn}
                referrerPolicy="no-referrer"
                className="w-14 h-14 rounded-lg object-cover border border-slate-300 bg-white shrink-0"
              />
              <div>
                <div className="font-numeric text-xs font-bold text-[#0F5132]">{matched.trackingId}</div>
                <h4 className="text-base font-bold text-slate-900">
                  {lang === 'bn' ? matched.studentNameBn : matched.studentNameEn}
                </h4>
                <p className="text-xs text-slate-600">
                  {matched.className} · {matched.groupName}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {matched.status === 'Approved' && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-100 text-emerald-800 rounded-lg text-xs font-bold">
                  <CheckCircle2 className="w-4 h-4" />
                  {s.statusApproved}
                </span>
              )}
              {matched.status === 'Pending' && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-amber-100 text-amber-800 rounded-lg text-xs font-bold">
                  <Clock className="w-4 h-4" />
                  {s.statusPending}
                </span>
              )}
              {matched.status === 'Rejected' && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-rose-100 text-rose-800 rounded-lg text-xs font-bold">
                  <XCircle className="w-4 h-4" />
                  {s.statusRejected}
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div>
              <span className="text-slate-500">{lang === 'bn' ? 'পিতার নাম:' : "Father's Name:"}</span>{' '}
              <strong className="text-slate-800">{matched.fatherName}</strong>
            </div>
            <div>
              <span className="text-slate-500">{lang === 'bn' ? 'মোবাইল:' : 'Phone:'}</span>{' '}
              <strong className="font-numeric text-slate-800">{matched.phone}</strong>
            </div>
          </div>

          {matched.adminRemarks && (
            <div className="p-3 bg-white border border-slate-200 rounded-lg text-xs text-slate-700">
              <strong>{lang === 'bn' ? 'অ্যাডমিন মন্তব্য:' : 'Admin Remarks:'}</strong> {matched.adminRemarks}
            </div>
          )}

          <button
            onClick={() => onOpenReceipt(matched)}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold bg-[#D97706] hover:bg-amber-600 text-white rounded-lg cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>{s.printAdmitBtn}</span>
          </button>
        </div>
      ) : (
        searchedQuery && (
          <div className="p-4 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-800">
            {s.notFoundMsg}
          </div>
        )
      )}
    </div>
  );
};
