import React from 'react';
import { Printer, X } from 'lucide-react';
import { Language, Notice } from '../../types';
import { leadershipMessages } from '../../data/institutionalData';
import { getPortalStrings } from '../../i18n/portalStrings';

interface PublicModalsProps {
  lang: Language;
  selectedNotice: Notice | null;
  onCloseNotice: () => void;
  leaderModalRole: 'chairman' | 'superintendent' | null;
  onCloseLeader: () => void;
}

export const PublicModals: React.FC<PublicModalsProps> = ({
  lang,
  selectedNotice,
  onCloseNotice,
  leaderModalRole,
  onCloseLeader
}) => {
  const p = getPortalStrings(lang);
  const activeLeader = leaderModalRole ? leadershipMessages[leaderModalRole] : null;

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
    </>
  );
};
