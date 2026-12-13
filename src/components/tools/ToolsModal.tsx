import React, { useState } from 'react';
import { Download, CheckCircle, Smartphone, Share, X, BookOpen, Bell, Award, Users, WifiOff } from 'lucide-react';
import { Language } from '../../types';
import { translations } from '../../i18n/translations';
import { useOnlineStatus, usePWAInstall } from '../../hooks/usePWAInstall';

interface ToolsModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export const ToolsModal: React.FC<ToolsModalProps> = ({ isOpen, onClose, lang }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const isOnline = useOnlineStatus();
  const [installDone, setInstallDone] = useState(false);
  const t = translations[lang];

  if (!isOpen) return null;

  const handleInstallClick = async () => {
    const accepted = await install();
    if (accepted) {
      setInstallDone(true);
    }
  };

  const highlights =
    lang === 'bn'
      ? [
          { icon: Bell, label: 'তাৎক্ষণিক নোটিশ ও ক্লাস রুটিন' },
          { icon: Award, label: 'অনলাইন পরীক্ষার ফলাফল ও মার্কশিট' },
          { icon: BookOpen, label: 'অনলাইন ভর্তি আবেদন ও ট্র্যাকিং' },
          { icon: Users, label: 'অভিভাবক ও ফি রসিদ পোর্টাল' }
        ]
      : [
          { icon: Bell, label: 'Instant Notices & Class Routine' },
          { icon: Award, label: 'Online Exam Results & Marksheets' },
          { icon: BookOpen, label: 'Online Admission & Status Tracking' },
          { icon: Users, label: 'Guardian & Fee Receipt Portal' }
        ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
      <div
        className="w-full max-w-xl bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#0F5132] text-white">
          <div className="flex items-center gap-3">
            <img
              src="./pwa-192x192.png"
              alt="TQBDM"
              className="w-10 h-10 rounded-lg border border-emerald-700 shrink-0"
            />
            <div>
              <h3 className="text-base font-bold text-white">{t.toolsModalTitle}</h3>
              <p className="text-xs text-emerald-100">{t.toolsModalSubtitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-emerald-200 hover:text-white rounded-md hover:bg-emerald-800 transition-colors cursor-pointer"
            aria-label={t.closeBtn}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          {!isOnline && (
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-900 flex items-center gap-2">
              <WifiOff className="w-4 h-4 shrink-0" />
              <span>
                {lang === 'bn'
                  ? 'অফলাইন মোড সক্রিয় — সংরক্ষিত তথ্য প্রদর্শিত হচ্ছে।'
                  : 'Offline Mode — Cached portal data is active.'}
              </span>
            </div>
          )}

          {/* Install App Card */}
          <div className="p-5 bg-emerald-50 border border-emerald-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-[#0F5132] shrink-0" />
                <span className="font-bold text-emerald-950 text-sm">{t.apkFileReady}</span>
              </div>
              <p className="text-xs text-emerald-800">{t.apkFileSize}</p>
            </div>

            {isInstalled || installDone ? (
              <span className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-emerald-900 bg-emerald-100 border border-emerald-300 rounded-lg shrink-0">
                <CheckCircle className="w-4 h-4 text-[#0F5132]" />
                <span>{lang === 'bn' ? 'অ্যাপ ইনস্টল সম্পন্ন' : 'App Installed'}</span>
              </span>
            ) : isInstallable ? (
              <button
                onClick={handleInstallClick}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-white bg-[#0F5132] hover:bg-[#14532D] rounded-lg shadow-xs transition-colors cursor-pointer shrink-0"
              >
                <Download className="w-4 h-4 text-amber-300" />
                <span>{t.downloadApkBtn}</span>
              </button>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#0F5132] bg-white border border-emerald-300 rounded-lg shrink-0">
                <Smartphone className="w-4 h-4 text-[#D97706]" />
                <span>{lang === 'bn' ? 'ব্রাউজার মেনু থেকে ইনস্টল করুন' : 'Install via Browser Menu'}</span>
              </span>
            )}
          </div>

          {/* Key Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {highlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-center gap-2.5 text-xs font-medium text-slate-800"
                >
                  <Icon className="w-4 h-4 text-[#0F5132] shrink-0" />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>

          {/* Standard Cross-Platform PWA Installation Instructions */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg text-xs space-y-2 text-slate-600">
            <h5 className="font-bold text-slate-800 flex items-center gap-1.5">
              {isIOS ? <Share className="w-4 h-4 text-[#0F5132]" /> : <Smartphone className="w-4 h-4 text-[#0F5132]" />}
              <span>
                {isIOS
                  ? lang === 'bn'
                    ? 'iPhone / iPad-এ হোম স্ক্রিনে যুক্ত করার নিয়ম:'
                    : 'Install on iPhone / iPad (Safari):'
                  : lang === 'bn'
                  ? 'মোবাইল ও কম্পিউটারে অ্যাপ ইনস্টল করার নিয়ম:'
                  : 'How to Install as an App:'}
              </span>
            </h5>
            {isIOS ? (
              <ol className="list-decimal list-inside space-y-1 text-[11px] text-slate-600">
                <li>
                  {lang === 'bn'
                    ? 'Safari ব্রাউজারের নিচের Share আইকনে ট্যাপ করুন।'
                    : 'Tap the Share button in the Safari toolbar.'}
                </li>
                <li>
                  {lang === 'bn'
                    ? 'নিচে স্ক্রল করে "Add to Home Screen" নির্বাচন করুন।'
                    : 'Scroll down and tap "Add to Home Screen".'}
                </li>
              </ol>
            ) : (
              <ol className="list-decimal list-inside space-y-1 text-[11px] text-slate-600">
                <li>
                  {lang === 'bn'
                    ? 'সরাসরি "অ্যাপ ইনস্টল করুন" বাটন দেখা গেলে তাতে ক্লিক করুন।'
                    : 'Click "Install App" above whenever prompted by your browser.'}
                </li>
                <li>
                  {lang === 'bn'
                    ? 'অথবা Chrome/Edge ব্রাউজারের ডান দিকের মেনু (⋮) থেকে "Install app / Add to Home screen" নির্বাচন করুন।'
                    : 'Or open Chrome/Edge menu (⋮) and choose "Install app" or "Add to Home screen".'}
                </li>
              </ol>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
          >
            {t.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
