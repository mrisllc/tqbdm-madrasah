import React from 'react';
import { Phone, Lock, FilePlus2, Globe, LogOut, LayoutDashboard } from 'lucide-react';
import { Language, AuthSession, SiteSettings } from '../../types';
import { institutionProfile } from '../../data/institutionalData';
import { getPortalStrings } from '../../i18n/portalStrings';
import { formatNumber, translations } from '../../i18n/translations';

interface TopUtilityBarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  siteSettings: SiteSettings;
  session: AuthSession | null;
  isManagementView: boolean;
  onToggleManagementView: () => void;
  onOpenLogin: () => void;
  onLogout: () => void;
  onOpenAdmission: () => void;
  onOpenToolsModal: () => void;
}

export const TopUtilityBar: React.FC<TopUtilityBarProps> = ({
  lang,
  setLang,
  siteSettings,
  session,
  isManagementView,
  onToggleManagementView,
  onOpenLogin,
  onLogout,
  onOpenAdmission,
  onOpenToolsModal
}) => {
  const p = getPortalStrings(lang);
  const t = translations[lang];

  return (
    <div className="bg-[#0F5132] text-emerald-50 border-b border-emerald-900/60 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
        {/* Left: EIIN, Madrasah Code, Office Mobile */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] sm:text-xs font-medium">
          <span className="font-numeric whitespace-nowrap">
            <strong className="text-amber-300 font-semibold">{p.eiinLabel}</strong>{' '}
            {formatNumber(institutionProfile.eiin, lang)}
          </span>
          <span className="text-emerald-400/50 hidden sm:inline" aria-hidden="true">|</span>
          <span className="font-numeric whitespace-nowrap">
            <strong className="text-amber-300 font-semibold">{p.madrasahCodeLabel}</strong>{' '}
            {formatNumber(institutionProfile.madrasahCode, lang)}
          </span>
          <span className="text-emerald-400/50 hidden md:inline" aria-hidden="true">|</span>
          <a
            href={`tel:${siteSettings.phone}`}
            className="hidden md:inline-flex items-center gap-1 hover:text-amber-200 transition-colors font-numeric whitespace-nowrap"
          >
            <Phone className="w-3 h-3 text-amber-300" />
            <span>
              {p.officePhoneLabel} {lang === 'bn' ? siteSettings.phoneBn : siteSettings.phone}
            </span>
          </a>
        </div>

        {/* Right: Language Toggle, Tools, Admin Login / Session, Online Apply */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onOpenToolsModal}
            title={t.toolsModalTitle}
            className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium bg-emerald-900/70 hover:bg-emerald-800 text-emerald-100 rounded border border-emerald-700/60 transition-colors cursor-pointer whitespace-nowrap"
          >
            <span role="img" aria-label="Install App">🧰</span>
            <span className="hidden sm:inline">{lang === 'bn' ? 'অ্যাপ ইনস্টল' : 'Install App'}</span>
          </button>

          <button
            onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')}
            className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold bg-emerald-900/70 hover:bg-emerald-800 text-white rounded border border-emerald-700/60 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Globe className="w-3 h-3 text-amber-300" />
            <span>{lang === 'bn' ? 'English' : 'বাংলা'}</span>
          </button>

          {session?.isAuthenticated ? (
            <>
              <button
                onClick={onToggleManagementView}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold bg-white text-[#0F5132] hover:bg-emerald-50 rounded transition-colors cursor-pointer whitespace-nowrap"
              >
                <LayoutDashboard className="w-3 h-3" />
                <span>{isManagementView ? p.publicWebsiteBtn : p.managementPortalBtn}</span>
              </button>
              <button
                onClick={onLogout}
                title={p.logoutBtn}
                className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium bg-emerald-950/60 hover:bg-rose-700 text-emerald-100 hover:text-white rounded border border-emerald-700/50 transition-colors cursor-pointer whitespace-nowrap"
              >
                <LogOut className="w-3 h-3" />
                <span className="hidden sm:inline">{p.logoutBtn}</span>
              </button>
            </>
          ) : (
            <button
              onClick={onOpenLogin}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold bg-emerald-900 hover:bg-emerald-800 text-white border border-emerald-600/60 rounded transition-colors cursor-pointer whitespace-nowrap"
            >
              <Lock className="w-3 h-3 text-amber-300" />
              <span>{p.adminLoginBtn}</span>
            </button>
          )}

          <button
            onClick={onOpenAdmission}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold bg-[#D97706] hover:bg-amber-600 text-white rounded shadow-xs transition-colors cursor-pointer whitespace-nowrap"
          >
            <FilePlus2 className="w-3 h-3" />
            <span>{p.onlineApplyBtn}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
