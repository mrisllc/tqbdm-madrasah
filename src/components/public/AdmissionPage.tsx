import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  AdmissionApplication,
  AdmissionCircular,
  Language
} from '../../types';
import { getAdmissionStrings } from '../../i18n/admissionStrings';
import { AdmissionForm } from './AdmissionForm';
import { AdmissionStatusTab } from './AdmissionStatusTab';
import { AdmissionReceiptModal } from './AdmissionReceiptModal';

interface AdmissionPageProps {
  lang: Language;
  circular: AdmissionCircular;
  applications: AdmissionApplication[];
  onSubmitApplication: (app: AdmissionApplication) => void;
}

export const AdmissionPage: React.FC<AdmissionPageProps> = ({
  lang,
  circular,
  applications,
  onSubmitApplication
}) => {
  const s = getAdmissionStrings(lang);
  const [activeTab, setActiveTab] = useState<'FORM' | 'STATUS'>('FORM');
  const [receiptApp, setReceiptApp] = useState<AdmissionApplication | null>(null);
  const [lastTrackingId, setLastTrackingId] = useState<string>('ADM-2027-001');
  const [submittedApp, setSubmittedApp] = useState<AdmissionApplication | null>(null);

  const handleSuccess = (newApp: AdmissionApplication) => {
    onSubmitApplication(newApp);
    setSubmittedApp(newApp);
    setLastTrackingId(newApp.trackingId);
    setReceiptApp(newApp);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
      {/* Header Banner */}
      <div className="bg-[#0F5132] text-white px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold">{s.pageTitle}</h2>
          <p className="text-xs text-emerald-100 mt-0.5">{s.pageSubtitle}</p>
        </div>
        {circular.isActive && (
          <div className="text-xs font-numeric bg-[#14532D] border border-emerald-700 px-3 py-1.5 rounded-lg text-amber-300 font-semibold">
            {s.circularOpenBadge} {circular.startDate} — {circular.endDate}
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 px-6 bg-slate-50 gap-6">
        <button
          onClick={() => setActiveTab('FORM')}
          className={`py-3 text-xs sm:text-sm font-bold border-b-2 transition-colors cursor-pointer ${
            activeTab === 'FORM'
              ? 'border-[#0F5132] text-[#0F5132]'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          {s.tabNewApplication}
        </button>
        <button
          onClick={() => setActiveTab('STATUS')}
          className={`py-3 text-xs sm:text-sm font-bold border-b-2 transition-colors cursor-pointer ${
            activeTab === 'STATUS'
              ? 'border-[#0F5132] text-[#0F5132]'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          {s.tabCheckStatus}
        </button>
      </div>

      <div className="p-6">
        {activeTab === 'STATUS' ? (
          <AdmissionStatusTab
            lang={lang}
            applications={applications}
            initialTrackingId={lastTrackingId}
            onOpenReceipt={(app) => setReceiptApp(app)}
          />
        ) : !circular.isActive ? (
          <div className="p-6 bg-amber-50 border border-amber-200 rounded-xl text-sm font-semibold text-amber-900">
            {s.circularClosedMsg}
          </div>
        ) : submittedApp ? (
          <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-xl text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-[#0F5132] mx-auto" />
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-900">
                {lang === 'bn' ? 'ভর্তি আবেদন সফলভাবে দাখিল হয়েছে!' : 'Admission Application Submitted!'}
              </h3>
              <p className="text-xs text-slate-600">
                {lang === 'bn' ? 'আপনার ট্র্যাকিং আইডি সংরক্ষণ করুন:' : 'Please save your unique Tracking ID:'}
              </p>
              <p className="text-2xl font-numeric font-bold text-[#D97706]">{submittedApp.trackingId}</p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                onClick={() => setReceiptApp(submittedApp)}
                className="px-4 py-2 text-xs font-bold bg-[#0F5132] text-white rounded-lg cursor-pointer"
              >
                {s.printAdmitBtn}
              </button>
              <button
                onClick={() => setSubmittedApp(null)}
                className="px-4 py-2 text-xs font-semibold bg-white border border-slate-300 text-slate-700 rounded-lg cursor-pointer"
              >
                {lang === 'bn' ? 'আরেকটি আবেদন করুন' : 'Submit Another'}
              </button>
            </div>
          </div>
        ) : (
          <AdmissionForm
            lang={lang}
            circular={circular}
            applications={applications}
            onSubmitSuccess={handleSuccess}
          />
        )}
      </div>

      <AdmissionReceiptModal
        lang={lang}
        application={receiptApp}
        onClose={() => setReceiptApp(null)}
      />
    </div>
  );
};
