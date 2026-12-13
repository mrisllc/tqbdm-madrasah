import React, { useState } from 'react';
import { Menu, X, ShieldCheck } from 'lucide-react';
import { Language, PublicSection, AdminViewTab, AuthSession, SiteSettings } from '../../types';
import { institutionProfile } from '../../data/institutionalData';
import { getPortalStrings } from '../../i18n/portalStrings';
import { translations } from '../../i18n/translations';

interface HeaderProps {
  lang: Language;
  siteSettings: SiteSettings;
  activePublicSection: PublicSection;
  onSelectPublicSection: (section: PublicSection) => void;
  isManagementView: boolean;
  activeAdminTab: AdminViewTab;
  onSelectAdminTab: (tab: AdminViewTab) => void;
  session: AuthSession | null;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  siteSettings,
  activePublicSection,
  onSelectPublicSection,
  isManagementView,
  activeAdminTab,
  onSelectAdminTab,
  session
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const p = getPortalStrings(lang);
  const t = translations[lang];

  const publicNavItems: { id: PublicSection; label: string }[] = [
    { id: 'home', label: p.menuHome },
    { id: 'about', label: p.menuAbout },
    { id: 'administration', label: p.menuAdmin },
    { id: 'academic', label: p.menuAcademic },
    { id: 'admission', label: p.menuAdmission },
    { id: 'notices', label: p.menuNotices },
    { id: 'results', label: p.menuResults },
    { id: 'gallery', label: p.menuGallery },
    { id: 'contact', label: p.menuContact }
  ];

  const adminNavItems: { id: AdminViewTab; label: string }[] = [
    { id: 'students', label: t.navStudents },
    { id: 'academic', label: t.navAttendance },
    { id: 'exams', label: t.navExams },
    { id: 'finance', label: t.navFinance },
    { id: 'guardians', label: t.navGuardians },
    { id: 'community', label: t.navCommunity },
    { id: 'admin', label: t.navAdmin }
  ];

  const handlePublicClick = (id: PublicSection) => {
    onSelectPublicSection(id);
    setMobileMenuOpen(false);
  };

  const handleAdminClick = (id: AdminViewTab) => {
    onSelectAdminTab(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs">
      {/* Main Brand Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
        <button
          onClick={() => handlePublicClick('home')}
          className="flex items-center gap-3 text-left cursor-pointer group focus:outline-hidden"
        >
          {/* Traditional Madrasah Crest or Uploaded Logo */}
          {siteSettings.logoUrl ? (
            <img
              src={siteSettings.logoUrl}
              alt={lang === 'bn' ? siteSettings.madrasahNameBn : siteSettings.madrasahNameEn}
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl object-cover shrink-0 shadow-xs border border-emerald-900"
            />
          ) : (
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#0F5132] text-amber-300 flex items-center justify-center shrink-0 shadow-xs border border-emerald-900">
              <svg className="w-7 h-7" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M32 8L40 20H54L44 30L48 44L32 36L16 44L20 30L10 20H24L32 8Z" strokeLinejoin="round" />
                <path d="M18 48C23 45 28 45 32 48C36 45 41 45 46 48V54C41 51 36 51 32 54C28 51 23 51 18 54V48Z" fill="currentColor" opacity="0.25" />
                <circle cx="32" cy="28" r="4" fill="currentColor" />
              </svg>
            </div>
          )}

          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-2.5">
              <h1 className="text-base sm:text-xl font-bold text-[#0F5132] group-hover:text-[#14532D] tracking-tight leading-snug">
                {lang === 'bn' ? siteSettings.madrasahNameBn : siteSettings.madrasahNameEn}
              </h1>
              {lang === 'bn' && (
                <span className="hidden lg:inline font-arabic text-sm text-amber-700 font-bold">
                  {institutionProfile.nameAr}
                </span>
              )}
            </div>
            <p className="text-[11px] sm:text-xs text-slate-600 truncate">
              {lang === 'bn' ? siteSettings.addressBn : siteSettings.addressEn}
            </p>
          </div>
        </button>

        {/* Logged-in Role Chip & Mobile Hamburger */}
        <div className="flex items-center gap-2 shrink-0">
          {session?.isAuthenticated && (
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-emerald-50 border border-emerald-200 rounded-lg text-xs">
              <ShieldCheck className="w-4 h-4 text-[#0F5132]" />
              <div className="leading-tight">
                <span className="font-bold text-[#0F5132] block">
                  {lang === 'bn' ? session.nameBn : session.nameEn}
                </span>
                <span className="text-[10px] text-slate-500">
                  {t[`role_${session.role}` as keyof typeof t] || session.role}
                </span>
              </div>
            </div>
          )}

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden min-h-[44px] min-w-[44px] flex items-center justify-center text-[#0F5132] hover:bg-emerald-50 rounded-lg border border-slate-200 transition-colors cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Navigation Bar */}
      <nav className="hidden lg:block bg-[#14532D] text-white border-t border-emerald-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-1 overflow-x-auto">
            {!isManagementView
              ? publicNavItems.map((item) => {
                  const isActive = activePublicSection === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handlePublicClick(item.id)}
                      className={`px-4 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                        isActive
                          ? 'border-[#EAB308] bg-white/10 text-amber-300 font-semibold'
                          : 'border-transparent text-emerald-50 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })
              : adminNavItems.map((item) => {
                  const isActive = activeAdminTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleAdminClick(item.id)}
                      className={`px-3.5 py-2.5 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                        isActive
                          ? 'border-[#EAB308] bg-white/10 text-amber-300 font-semibold'
                          : 'border-transparent text-emerald-50 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-3 space-y-2 animate-fadeIn">
          <div className="grid grid-cols-2 gap-2">
            {(!isManagementView ? publicNavItems : adminNavItems).map((item) => {
              const isActive = !isManagementView
                ? activePublicSection === item.id
                : activeAdminTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() =>
                    !isManagementView
                      ? handlePublicClick(item.id as PublicSection)
                      : handleAdminClick(item.id as AdminViewTab)
                  }
                  className={`min-h-[44px] px-3 py-2 text-left text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#0F5132] text-white'
                      : 'bg-slate-50 text-slate-700 hover:bg-emerald-50 border border-slate-200'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
