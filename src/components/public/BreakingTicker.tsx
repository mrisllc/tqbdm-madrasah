import React from 'react';
import { Megaphone } from 'lucide-react';
import { Language, Notice } from '../../types';
import { getPortalStrings } from '../../i18n/portalStrings';

interface BreakingTickerProps {
  lang: Language;
  notices: Notice[];
  onSelectNotice: (notice: Notice) => void;
}

export const BreakingTicker: React.FC<BreakingTickerProps> = ({
  lang,
  notices,
  onSelectNotice
}) => {
  const p = getPortalStrings(lang);

  const breakingOnly = notices.filter(
    (n) => (!n.portalCategory || n.portalCategory === 'Notice') && n.isBreaking !== false
  );
  if (breakingOnly.length === 0) return null;

  const tickerNotices = [...breakingOnly, ...breakingOnly];

  return (
    <div className="bg-emerald-950 text-white border-b border-emerald-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center h-10 overflow-hidden">
        {/* Badge Label */}
        <div className="bg-[#D97706] text-white px-3 py-1.5 text-xs font-bold flex items-center gap-1.5 shrink-0 rounded-sm shadow-xs z-10 whitespace-nowrap">
          <Megaphone className="w-3.5 h-3.5" />
          <span>{p.latestNoticeBadge}</span>
        </div>

        {/* Scrolling Track */}
        <div className="ticker-container flex-1 overflow-hidden ml-3">
          <div className="ticker-track items-center gap-8 text-xs">
            {tickerNotices.map((notice, idx) => {
              const title = lang === 'bn' ? notice.titleBn : notice.titleEn;
              return (
                <button
                  key={`${notice.id}-${idx}`}
                  onClick={() => onSelectNotice(notice)}
                  className="inline-flex items-center gap-2 text-emerald-100 hover:text-amber-300 transition-colors cursor-pointer whitespace-nowrap py-1"
                >
                  <span className="text-amber-400 font-bold" aria-hidden="true">❖</span>
                  <span className="font-medium">{title}</span>
                  <span className="text-emerald-400 font-numeric">({notice.publishedDate})</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
