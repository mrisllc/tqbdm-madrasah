import React from 'react';
import { MapPin, Phone, Mail, ExternalLink } from 'lucide-react';
import { Language, PublicSection, SiteSettings } from '../../types';
import { institutionProfile } from '../../data/institutionalData';
import { getPortalStrings } from '../../i18n/portalStrings';
import { translations, formatNumber } from '../../i18n/translations';

interface FooterProps {
  lang: Language;
  siteSettings: SiteSettings;
  onSelectPublicSection: (section: PublicSection) => void;
  onOpenToolsModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  siteSettings,
  onSelectPublicSection,
  onOpenToolsModal
}) => {
  const p = getPortalStrings(lang);
  const t = translations[lang];

  return (
    <footer className="bg-[#0F5132] text-emerald-50 border-t border-emerald-900 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Column 1: Address & Contact */}
        <div className="space-y-3">
          <h4 className="text-base font-bold text-white">
            {lang === 'bn' ? siteSettings.madrasahNameBn : siteSettings.madrasahNameEn}
          </h4>
          <p className="text-xs text-emerald-200 leading-relaxed">{t.tagline}</p>
          <div className="space-y-2 text-xs text-emerald-100 pt-1">
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
              <span>{lang === 'bn' ? siteSettings.addressBn : siteSettings.addressEn}</span>
            </p>
            <p className="flex items-center gap-2 font-numeric">
              <Phone className="w-4 h-4 text-amber-300 shrink-0" />
              <span>{lang === 'bn' ? siteSettings.phoneBn : siteSettings.phone}</span>
            </p>
            <p className="flex items-center gap-2 font-numeric">
              <Mail className="w-4 h-4 text-amber-300 shrink-0" />
              <span>{siteSettings.email}</span>
            </p>
          </div>
        </div>

        {/* Column 2: Quick Links & Codes */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-amber-300">{p.quickLinksFooter}</h4>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button onClick={() => onSelectPublicSection('about')} className="text-left hover:text-amber-300 cursor-pointer">
              {p.menuAbout}
            </button>
            <button onClick={() => onSelectPublicSection('administration')} className="text-left hover:text-amber-300 cursor-pointer">
              {p.menuAdmin}
            </button>
            <button onClick={() => onSelectPublicSection('academic')} className="text-left hover:text-amber-300 cursor-pointer">
              {p.menuAcademic}
            </button>
            <button onClick={() => onSelectPublicSection('notices')} className="text-left hover:text-amber-300 cursor-pointer">
              {p.menuNotices}
            </button>
            <button onClick={() => onSelectPublicSection('results')} className="text-left hover:text-amber-300 cursor-pointer">
              {p.menuResults}
            </button>
            <button onClick={() => onSelectPublicSection('contact')} className="text-left hover:text-amber-300 cursor-pointer">
              {p.menuContact}
            </button>
          </div>
          <div className="pt-2 text-xs font-numeric text-emerald-200 space-y-1">
            <div>
              {p.eiinLabel} {formatNumber(institutionProfile.eiin, lang)} · {p.madrasahCodeLabel} {formatNumber(institutionProfile.madrasahCode, lang)}
            </div>
            <button
              onClick={onOpenToolsModal}
              className="text-amber-300 hover:text-amber-200 font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'অ্যাপ ইনস্টল করুন (PWA)' : 'Install App (PWA)'}</span>
            </button>
          </div>
        </div>

        {/* Column 3: Compact Google Map Location Preview */}
        <div className="space-y-2.5">
          <h4 className="text-sm font-bold text-amber-300">{p.mapPreviewTitle}</h4>
          <div className="bg-[#14532D] border border-emerald-700/70 rounded-xl p-4 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1 text-xs">
                <p className="font-bold text-white">
                  {lang === 'bn' ? 'তেতৈয়া জলিয়া বাপের পাড়া' : 'Tetoiya Jalia Baper Para'}
                </p>
                <p className="text-emerald-200">
                  {lang === 'bn' ? 'খুরুশকুল, কক্সবাজার সদর' : "Khurushkul, Cox's Bazar Sadar"}
                </p>
                <p className="font-numeric text-[11px] text-emerald-300">21.4539° N, 91.9798° E</p>
              </div>
              <MapPin className="w-7 h-7 text-amber-300 shrink-0" />
            </div>
            <a
              href="https://maps.google.com/?q=Khurushkul,Cox's+Bazar+Sadar,Bangladesh"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#D97706] hover:bg-amber-600 text-white rounded-lg transition-colors"
            >
              <span>{p.openMapBtn}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      <div className="bg-emerald-950/60 border-t border-emerald-900 py-4 px-4 text-center text-xs text-emerald-200">
        {t.footerCopyright}
      </div>
    </footer>
  );
};
