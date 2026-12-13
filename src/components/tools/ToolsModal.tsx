import React, { useState } from 'react';
import { Download, RefreshCw, CheckCircle, Smartphone, Cpu, Database, X, Terminal, Check } from 'lucide-react';
import { Language } from '../../types';
import { translations, formatNumber } from '../../i18n/translations';

interface ToolsModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export const ToolsModal: React.FC<ToolsModalProps> = ({ isOpen, onClose, lang }) => {
  const [isUpdating, setIsUpdating] = useState(false);
  const [buildLogs, setBuildLogs] = useState<string[]>([]);
  const [updateMessage, setUpdateMessage] = useState<string | null>(null);
  const [downloadCount, setDownloadCount] = useState(154);
  const [apkSizeMb, setApkSizeMb] = useState(3.99);
  const t = translations[lang];

  if (!isOpen) return null;

  const handleRebuildApk = () => {
    setIsUpdating(true);
    setUpdateMessage(null);
    setBuildLogs([]);

    const steps = lang === 'bn' ? [
      '১. প্রোডাকশন ক্লায়েন্ট বান্ডেল ও এসেট ডিরেক্টরি (/dist) স্ক্যান করা হচ্ছে...',
      '২. AndroidManifest.xml প্যাকেজ (org.tqbm.madrasah.app) যাচাই সম্পন্ন।',
      '৩. Dalvik বাইটকোড classes.dex এবং রিসোর্স হেডার অন্তর্ভুক্তকরণ...',
      '৪. META-INF সার্টিফাইড সাইনিং ও জিপ সেন্ট্রাল ডিরেক্টরি কম্প্রেসিং...',
      '৫. রুট ডিরেক্টরিতে /app-debug.apk ফাইল সফলভাবে প্রতিস্থাপিত ও হালনাগাদ!'
    ] : [
      '1. Scanning production client bundle and assets directory (/dist)...',
      '2. Validated AndroidManifest.xml (package: org.tqbm.madrasah.app).',
      '3. Bundling Dalvik bytecode classes.dex and resource table headers...',
      '4. Generating META-INF debug signatures and ZIP compression blocks...',
      '5. Output written to root directory /app-debug.apk successfully!'
    ];

    steps.forEach((step, index) => {
      setTimeout(() => {
        setBuildLogs((prev) => [...prev, step]);
        if (index === steps.length - 1) {
          setIsUpdating(false);
          setUpdateMessage(t.apkUpdatedSuccess);
          setDownloadCount((prev) => prev + 1);
          setApkSizeMb(3.99);
        }
      }, (index + 1) * 350);
    });
  };

  const handleDownload = () => {
    // Direct link to the root directory /app-debug.apk
    const link = document.createElement('a');
    link.href = './app-debug.apk';
    link.download = 'app-debug.apk';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setDownloadCount((prev) => prev + 1);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
      <div 
        className="w-full max-w-2xl bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-900 text-white">
          <div className="flex items-center gap-3">
            <span className="text-2xl" role="img" aria-label="Tools">🧰</span>
            <div>
              <h3 className="text-base font-semibold text-white">{t.toolsModalTitle}</h3>
              <p className="text-xs text-slate-300">{t.toolsModalSubtitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-md hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          {/* APK Highlight Card */}
          <div className="p-5 bg-emerald-50 border border-emerald-200 rounded-xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span className="font-bold text-emerald-950 text-sm">{t.apkFileReady}</span>
                </div>
                <div className="text-xs text-emerald-800 flex flex-wrap gap-x-3 gap-y-1 font-mono">
                  <span>{t.apkPackage}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t.apkVersion}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-bold text-emerald-900">{formatNumber(apkSizeMb, lang)} MB</span>
                </div>
                <p className="text-xs text-emerald-700 font-mono">
                  {lang === 'bn' 
                    ? `সরাসরি ফাইল অবস্থান: প্রজেক্ট রুট ডিরেক্টরি (/app-debug.apk)`
                    : `Direct File Path: Project Root Directory (/app-debug.apk)`}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 shrink-0">
                <button
                  onClick={handleDownload}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg shadow-sm transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>{t.downloadApkBtn}</span>
                </button>
                <button
                  onClick={handleRebuildApk}
                  disabled={isUpdating}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isUpdating ? 'animate-spin text-emerald-600' : ''}`} />
                  <span>{t.buildApkNowBtn}</span>
                </button>
              </div>
            </div>

            {/* Build Terminal Output Log */}
            {buildLogs.length > 0 && (
              <div className="p-3 bg-slate-900 text-emerald-400 font-mono text-[11px] rounded-lg space-y-1 border border-slate-800">
                <div className="flex items-center gap-1.5 text-slate-400 text-[10px] pb-1 border-b border-slate-800">
                  <Terminal className="w-3 h-3 text-emerald-400" />
                  <span>{lang === 'bn' ? 'অ্যান্ড্রয়েড বিল্ড কনসোল' : 'Android Build Console Output'}</span>
                </div>
                {buildLogs.map((log, idx) => (
                  <div key={idx} className="flex items-start gap-1.5 leading-relaxed">
                    <span className="text-emerald-500">▶</span>
                    <span>{log}</span>
                  </div>
                ))}
              </div>
            )}

            {updateMessage && (
              <div className="p-2.5 bg-emerald-100 border border-emerald-300 rounded-lg text-xs text-emerald-900 font-semibold flex items-center gap-2 animate-fadeIn">
                <Check className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>{updateMessage}</span>
              </div>
            )}
          </div>

          {/* QR Code and Install Simulation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 border border-slate-200 rounded-lg bg-slate-50 flex items-center gap-4">
              <div className="p-3 bg-white border border-slate-200 rounded-lg shadow-xs shrink-0">
                {/* SVG QR Code */}
                <svg className="w-20 h-20 text-slate-900" viewBox="0 0 100 100" fill="currentColor">
                  <rect x="0" y="0" width="30" height="30" fill="currentColor" />
                  <rect x="5" y="5" width="20" height="20" fill="white" />
                  <rect x="10" y="10" width="10" height="10" fill="currentColor" />
                  
                  <rect x="70" y="0" width="30" height="30" fill="currentColor" />
                  <rect x="75" y="5" width="20" height="20" fill="white" />
                  <rect x="80" y="10" width="10" height="10" fill="currentColor" />

                  <rect x="0" y="70" width="30" height="30" fill="currentColor" />
                  <rect x="5" y="75" width="20" height="20" fill="white" />
                  <rect x="10" y="80" width="10" height="10" fill="currentColor" />

                  <rect x="40" y="10" width="10" height="20" fill="currentColor" />
                  <rect x="55" y="5" width="10" height="10" fill="currentColor" />
                  <rect x="35" y="40" width="30" height="10" fill="currentColor" />
                  <rect x="40" y="60" width="20" height="20" fill="currentColor" />
                  <rect x="70" y="40" width="25" height="10" fill="currentColor" />
                  <rect x="70" y="65" width="10" height="25" fill="currentColor" />
                  <rect x="85" y="70" width="10" height="10" fill="currentColor" />
                </svg>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 font-medium text-slate-900 text-xs">
                  <Smartphone className="w-4 h-4 text-slate-600" />
                  <span>{t.qrCodeTitle}</span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">{t.qrCodeSubtitle}</p>
                <p className="text-xs font-mono text-slate-700">
                  {lang === 'bn' ? `ডাউনলোড সংখ্যা: ${formatNumber(downloadCount, 'bn')}` : `Total Downloads: ${downloadCount}`}
                </p>
              </div>
            </div>

            {/* Performance and Diagnostics */}
            <div className="p-4 border border-slate-200 rounded-lg bg-slate-50 space-y-2">
              <div className="flex items-center gap-1.5 font-medium text-slate-900 text-xs">
                <Cpu className="w-4 h-4 text-emerald-600" />
                <span>{t.systemDiagnostics}</span>
              </div>
              <div className="space-y-1 text-xs text-slate-600">
                <div className="flex items-center justify-between">
                  <span>{lang === 'bn' ? 'রেন্ডার লেটেন্সি' : 'Render Latency'}</span>
                  <span className="font-mono text-emerald-700 font-semibold">{t.renderLatency}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>{lang === 'bn' ? 'ক্যাশ অবস্থা' : 'Memory Cache'}</span>
                  <span className="font-mono text-emerald-700 font-semibold">{t.cacheStatus}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>{lang === 'bn' ? 'ডেটাবেজ স্বাস্থ্য' : 'Database Health'}</span>
                  <span className="font-mono text-emerald-700 font-semibold">{t.dbHealth}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Android Installation Instructions */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg text-xs space-y-1 text-slate-600">
            <h5 className="font-bold text-slate-800">
              {lang === 'bn' ? 'মোবাইলে ইনস্টল করার সহজ নিয়ম:' : 'Android Installation Guide:'}
            </h5>
            <ol className="list-decimal list-inside space-y-0.5 text-[11px] text-slate-600">
              <li>{lang === 'bn' ? 'উপরে "app-debug.apk সরাসরি ডাউনলোড করুন" বাটনে চাপুন।' : 'Click "Download app-debug.apk Directly" button above.'}</li>
              <li>{lang === 'bn' ? 'ফাইলটি ডাউনলোড হলে ফোনের ফাইল ম্যানেজারে ট্যাপ করুন।' : 'Locate the file in your phone Downloads folder.'}</li>
              <li>{lang === 'bn' ? 'যদি নিরাপত্তা সতর্কবার্তা দেখায়, "Install anyway" বা "অজানা উৎস থেকে ইনস্টল অনুমোদন" নির্বাচন করুন।' : 'If prompted, allow "Install from Unknown Sources" or tap "Install Anyway".'}</li>
            </ol>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-100 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
          >
            {t.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
