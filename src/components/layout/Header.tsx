import React, { useState, useEffect, useRef } from 'react';
import {
  Menu,
  X,
  ShieldCheck,
  ChevronDown,
  ExternalLink
} from 'lucide-react';
import {
  Language,
  PublicSection,
  AdminViewTab,
  AuthSession,
  SiteSettings
} from '../../types';
import { institutionProfile } from '../../data/institutionalData';
import { translations } from '../../i18n/translations';
import {
  publicHeaderMenuItems,
  HeaderMenuItem,
  isMenuSectionActive,
  getMenuLabel
} from './headerMenuConfig';

interface HeaderProps {
  lang: Language;
  siteSettings: SiteSettings;
  activePublicSection: PublicSection;
  onSelectPublicSection: (section: PublicSection) => void;
  isManagementView: boolean;
  activeAdminTab: AdminViewTab;
  onSelectAdminTab: (tab: AdminViewTab) => void;
  session: AuthSession | null;
  onOpenLogin: () => void;
  onOpenToolsModal: () => void;
  onOpenManagementView: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  siteSettings,
  activePublicSection,
  onSelectPublicSection,
  isManagementView,
  activeAdminTab,
  onSelectAdminTab,
  session,
  onOpenLogin,
  onOpenToolsModal,
  onOpenManagementView
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDesktopDropdown, setOpenDesktopDropdown] = useState<string | null>(null);
  const [openMobileGroups, setOpenMobileGroups] = useState<Record<string, boolean>>({});
  const navRef = useRef<HTMLElement>(null);
  const t = translations[lang];

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDesktopDropdown(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDesktopDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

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
    setOpenDesktopDropdown(null);
    setMobileMenuOpen(false);
  };

  const handleAdminClick = (id: AdminViewTab) => {
    onSelectAdminTab(id);
    setMobileMenuOpen(false);
  };

  const handleTopAction = (item: HeaderMenuItem) => {
    if (item.action === 'login') {
      setOpenDesktopDropdown(null);
      setMobileMenuOpen(false);
      if (session?.isAuthenticated) {
        onOpenManagementView();
      } else {
        onOpenLogin();
      }
      return;
    }
    if (item.action === 'app_download') {
      setOpenDesktopDropdown(null);
      setMobileMenuOpen(false);
      onOpenToolsModal();
      return;
    }
    if (item.section) {
      handlePublicClick(item.section);
    }
  };

  const toggleMobileGroup = (id: string) => {
    setOpenMobileGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <header className="sticky top-0 z-40 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-xs transition-colors">
      {/* Main Brand Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-3">
        <button
          onClick={() => handlePublicClick('home')}
          className="flex items-center gap-3 text-left cursor-pointer group focus:outline-hidden min-w-0 flex-1"
        >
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
              <h1 className="text-base sm:text-xl font-bold text-[#0F5132] dark:text-emerald-400 group-hover:text-[#14532D] dark:group-hover:text-emerald-300 tracking-tight leading-snug">
                {lang === 'bn' ? siteSettings.madrasahNameBn : siteSettings.madrasahNameEn}
              </h1>
              {lang === 'bn' && (
                <span className="hidden lg:inline font-arabic text-sm text-amber-700 dark:text-amber-400 font-bold">
                  {institutionProfile.nameAr}
                </span>
              )}
            </div>
            <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 truncate">
              {lang === 'bn' ? siteSettings.addressBn : siteSettings.addressEn}
            </p>
          </div>
        </button>

        {/* Logged-in Role Chip & Mobile Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          {session?.isAuthenticated && (
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 rounded-lg text-xs">
              <ShieldCheck className="w-4 h-4 text-[#0F5132] dark:text-emerald-400" />
              <div className="leading-tight">
                <span className="font-bold text-[#0F5132] dark:text-emerald-300 block">
                  {lang === 'bn' ? session.nameBn : session.nameEn}
                </span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400">
                  {t[`role_${session.role}` as keyof typeof t] || session.role}
                </span>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden min-h-[42px] px-3 flex items-center gap-1.5 text-xs font-bold text-[#0F5132] dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 rounded-lg border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
            aria-label={lang === 'bn' ? 'মেনু' : 'Menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            <span>{lang === 'bn' ? 'মেনু' : 'Menu'}</span>
          </button>
        </div>
      </div>

      {/* Desktop Navigation Bar */}
      <nav ref={navRef} className="hidden lg:block bg-[#14532D] text-white border-t border-emerald-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center gap-0.5">
          {!isManagementView
            ? publicHeaderMenuItems.map((item) => {
                const hasChildren = Boolean(item.children?.length);
                const isActive = isMenuSectionActive(item, activePublicSection);
                const isDropdownOpen = openDesktopDropdown === item.id;

                if (item.externalUrl) {
                  return (
                    <a
                      key={item.id}
                      href={item.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 xl:px-3 py-2.5 text-xs xl:text-[13px] font-medium whitespace-nowrap text-emerald-50 hover:text-amber-300 hover:bg-white/5 inline-flex items-center gap-1 transition-colors"
                    >
                      <span>{getMenuLabel(item, lang)}</span>
                      <ExternalLink className="w-3 h-3 text-amber-300/80" />
                    </a>
                  );
                }

                if (!hasChildren) {
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleTopAction(item)}
                      className={`px-2.5 xl:px-3 py-2.5 text-xs xl:text-[13px] font-medium whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
                        isActive
                          ? 'border-[#EAB308] bg-white/10 text-amber-300 font-semibold'
                          : 'border-transparent text-emerald-50 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {getMenuLabel(item, lang)}
                    </button>
                  );
                }

                return (
                  <div
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => setOpenDesktopDropdown(item.id)}
                    onMouseLeave={() => setOpenDesktopDropdown(null)}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenDesktopDropdown((prev) => (prev === item.id ? null : item.id))
                      }
                      aria-expanded={isDropdownOpen}
                      className={`px-2.5 xl:px-3 py-2.5 text-xs xl:text-[13px] font-medium whitespace-nowrap border-b-2 inline-flex items-center gap-1 transition-colors cursor-pointer ${
                        isActive
                          ? 'border-[#EAB308] bg-white/10 text-amber-300 font-semibold'
                          : 'border-transparent text-emerald-50 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <span>{getMenuLabel(item, lang)}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform ${
                          isDropdownOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isDropdownOpen && item.children && (
                      <div className="absolute left-0 top-full min-w-[240px] bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 rounded-b-xl shadow-xl py-1.5 z-50">
                        {item.children.map((child) => (
                          <div key={child.id}>
                            <button
                              type="button"
                              onClick={() => child.section && handlePublicClick(child.section)}
                              className={`w-full px-4 py-2 text-left text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                                child.section === activePublicSection && !child.subItems
                                  ? 'bg-emerald-50 dark:bg-emerald-950/60 text-[#0F5132] dark:text-emerald-300'
                                  : 'hover:bg-emerald-50 dark:hover:bg-slate-800'
                              }`}
                            >
                              <span>{getMenuLabel(child, lang)}</span>
                            </button>

                            {child.subItems && (
                              <div className="pl-4 border-l-2 border-emerald-200 dark:border-emerald-800 ml-4 my-1 space-y-0.5">
                                {child.subItems.map((sub) => (
                                  <button
                                    key={sub.id}
                                    type="button"
                                    onClick={() => handlePublicClick(sub.section)}
                                    className={`w-full px-3 py-1.5 text-left text-xs rounded transition-colors cursor-pointer ${
                                      sub.section === activePublicSection
                                        ? 'bg-emerald-100 dark:bg-emerald-900/60 text-[#0F5132] dark:text-emerald-300 font-bold'
                                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                                    }`}
                                  >
                                    {getMenuLabel(sub, lang)}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })
            : adminNavItems.map((item) => {
                const isActive = activeAdminTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleAdminClick(item.id)}
                    className={`px-3.5 py-2.5 text-xs xl:text-sm font-medium whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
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
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-4 py-3 space-y-2 max-h-[75vh] overflow-y-auto">
          {!isManagementView ? (
            <div className="space-y-1.5">
              {publicHeaderMenuItems.map((item) => {
                if (item.externalUrl) {
                  return (
                    <a
                      key={item.id}
                      href={item.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileMenuOpen(false)}
                      className="min-h-[42px] px-3.5 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 text-xs font-semibold flex items-center justify-between"
                    >
                      <span>{getMenuLabel(item, lang)}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#D97706]" />
                    </a>
                  );
                }

                if (!item.children) {
                  const isActive = Boolean(item.section && item.section === activePublicSection);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleTopAction(item)}
                      className={`w-full min-h-[42px] px-3.5 py-2 text-left text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#0F5132] text-white border-[#0F5132]'
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {getMenuLabel(item, lang)}
                    </button>
                  );
                }

                const isOpen = Boolean(openMobileGroups[item.id]);
                return (
                  <div
                    key={item.id}
                    className="rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden bg-slate-50/70 dark:bg-slate-800/50"
                  >
                    <button
                      type="button"
                      onClick={() => toggleMobileGroup(item.id)}
                      className="w-full min-h-[42px] px-3.5 py-2 text-left text-xs font-bold text-[#0F5132] dark:text-emerald-300 flex items-center justify-between cursor-pointer"
                    >
                      <span>{getMenuLabel(item, lang)}</span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {isOpen && (
                      <div className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-3 py-2 space-y-1">
                        {item.children.map((child) => (
                          <div key={child.id} className="space-y-1">
                            <button
                              type="button"
                              onClick={() => child.section && handlePublicClick(child.section)}
                              className={`w-full px-3 py-2 text-left text-xs font-semibold rounded-md cursor-pointer ${
                                child.section === activePublicSection && !child.subItems
                                  ? 'bg-[#0F5132] text-white'
                                  : 'text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-slate-800'
                              }`}
                            >
                              {getMenuLabel(child, lang)}
                            </button>

                            {child.subItems && (
                              <div className="pl-3 ml-2 border-l-2 border-emerald-200 dark:border-emerald-800 space-y-1">
                                {child.subItems.map((sub) => (
                                  <button
                                    key={sub.id}
                                    type="button"
                                    onClick={() => handlePublicClick(sub.section)}
                                    className={`w-full px-3 py-1.5 text-left text-xs rounded-md cursor-pointer ${
                                      sub.section === activePublicSection
                                        ? 'bg-emerald-100 dark:bg-emerald-900/60 text-[#0F5132] dark:text-emerald-300 font-bold'
                                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                                    }`}
                                  >
                                    {getMenuLabel(sub, lang)}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-2">
              {adminNavItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleAdminClick(item.id)}
                  className={`min-h-[44px] px-3 py-2 text-left text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    activeAdminTab === item.id
                      ? 'bg-[#0F5132] text-white'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </header>
  );
};
