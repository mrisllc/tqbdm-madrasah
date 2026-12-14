import React from 'react';
import { MapPin, Phone, Mail, Clock, Download, ExternalLink, PhoneCall } from 'lucide-react';
import { Language, PublicSection, SiteSettings } from '../../types';
import {
  institutionProfile,
  emergencyHotlines,
  emergencyPortalLinks
} from '../../data/institutionalData';
import { getPortalStrings } from '../../i18n/portalStrings';
import { formatNumber } from '../../i18n/translations';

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

  const quickLinks: { labelBn: string; labelEn: string; section: PublicSection }[] = [
    { labelBn: 'আমাদের সম্পর্কে', labelEn: 'About Us', section: 'about' },
    { labelBn: 'একাডেমিক', labelEn: 'Academic', section: 'academic' },
    { labelBn: 'নোটিশ', labelEn: 'Notices', section: 'notices' },
    { labelBn: 'পরীক্ষার ফলাফল', labelEn: 'Exam Results', section: 'results' },
    { labelBn: 'প্রবেশ পত্র', labelEn: 'Admit Card', section: 'admit_card' },
    { labelBn: 'দৈনিক ডায়রী-শীট', labelEn: 'Daily Diary Sheet', section: 'daily_diary' },
    { labelBn: 'শিক্ষার্থীদের তথ্য', labelEn: 'Student Records', section: 'student_info' },
    { labelBn: 'শিক্ষকমণ্ডলী', labelEn: 'Faculty Members', section: 'administration' },
    { labelBn: 'ফটো গ্যালারি', labelEn: 'Photo Gallery', section: 'gallery' }
  ];

  const importantLinks = [
    {
      id: 'imp_bmeb',
      labelBn: 'বাংলাদেশ মাদ্রাসা শিক্ষা বোর্ড (BMEB)',
      labelEn: 'Bangladesh Madrasah Education Board (BMEB)',
      url: 'https://bmeb.gov.bd'
    },
    {
      id: 'imp_dme',
      labelBn: 'মাদ্রাসা শিক্ষা অধিদপ্তর (DME)',
      labelEn: 'Directorate of Madrasah Education (DME)',
      url: 'https://dme.gov.bd'
    },
    {
      id: 'imp_tmed',
      labelBn: 'কারিগরি ও মাদ্রাসা শিক্ষা বিভাগ',
      labelEn: 'Technical & Madrasah Education Division',
      url: 'https://tmed.gov.bd'
    },
    {
      id: 'imp_ntqb_ctg',
      labelBn: 'নূরানী তালীমুল কুরআন বোর্ড চট্টগ্রাম',
      labelEn: 'Noorani Talimul Quran Board Chattogram',
      url: 'https://www.nooraniboardctg.com'
    },
    {
      id: 'imp_nctb',
      labelBn: 'জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ড (NCTB)',
      labelEn: 'National Curriculum & Textbook Board (NCTB)',
      url: 'https://nctb.gov.bd'
    },
    {
      id: 'imp_nctb_books',
      labelBn: 'NCTB বই ডাউনলোড',
      labelEn: 'NCTB Book Download',
      url: 'https://ebook.nctb.gov.bd'
    },
    {
      id: 'imp_board_res',
      labelBn: 'বোর্ড রেজাল্ট',
      labelEn: 'Board Results',
      url: 'https://eboardresults.com'
    }
  ];

  const footerBrandTitle =
    lang === 'bn'
      ? 'তালীমুল কোরআন ইবতেদায়ী নুরানী মাদরাসা।'
      : "Talimul Quran Ibteda'i Noorani Madrasah.";

  const footerTagline =
    lang === 'bn'
      ? 'দ্বীনি ও আধুনিক শিক্ষার সমন্বয়ে আদর্শ নারী গড়ার অনন্য প্রতিষ্ঠান। স্থাপিত: ২০১৫ ইং।'
      : 'A distinguished institution for nurturing ideal women through Islamic and modern education. Established: 2015.';

  const contactAddress =
    lang === 'bn'
      ? 'তেতৈয়া জলিয়া বাপের পাড়া, খুরুশকুল, কক্সবাজার সদর, কক্সবাজার'
      : siteSettings.addressEn;

  return (
    <footer className="bg-[#0F5132] text-emerald-50 border-t border-emerald-900 mt-auto print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Column 1: Institutional Identity, Codes, Map & App Download */}
        <div className="space-y-3">
          <h4 className="text-base font-bold text-white leading-snug">{footerBrandTitle}</h4>
          <p className="text-xs text-emerald-100/95 leading-relaxed">{footerTagline}</p>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-numeric text-emerald-100 pt-0.5">
            <span>
              <strong className="text-amber-300">EIIN:</strong>{' '}
              {formatNumber(institutionProfile.eiin, lang)}
            </span>
            <span className="text-emerald-400/50" aria-hidden="true">|</span>
            <span>
              <strong className="text-amber-300">{p.madrasahCodeLabel}</strong>{' '}
              {formatNumber(institutionProfile.madrasahCode, lang)}
            </span>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-2">
            <a
              href="https://maps.google.com/?q=Khurushkul,Cox's+Bazar+Sadar,Bangladesh"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#14532D] hover:bg-emerald-800 text-white border border-emerald-700 rounded-lg transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-amber-300" />
              <span>{lang === 'bn' ? 'গুগল ম্যাপ' : 'Google Map'}</span>
            </a>
            <button
              type="button"
              onClick={onOpenToolsModal}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#D97706] hover:bg-amber-600 text-white rounded-lg transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'অ্যাপ ডাউনলোড' : 'Download App'}</span>
            </button>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-amber-300 border-b border-emerald-800 pb-2">
            {lang === 'bn' ? 'দ্রুত লিংক' : 'Quick Links'}
          </h4>
          <ul className="grid grid-cols-1 min-[380px]:grid-cols-2 sm:grid-cols-1 gap-x-4 gap-y-2 text-xs">
            {quickLinks.map((item) => (
              <li key={item.labelEn}>
                <button
                  type="button"
                  onClick={() => onSelectPublicSection(item.section)}
                  className="text-left text-emerald-100 hover:text-amber-300 transition-colors cursor-pointer"
                >
                  {lang === 'bn' ? item.labelBn : item.labelEn}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Important Links */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-amber-300 border-b border-emerald-800 pb-2">
            {lang === 'bn' ? 'গুরুত্বপূর্ণ লিংক' : 'Important Links'}
          </h4>
          <ul className="space-y-2 text-xs">
            {importantLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-1.5 text-emerald-100 hover:text-amber-300 transition-colors leading-snug"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-amber-300/80 shrink-0 mt-0.5" />
                  <span>{lang === 'bn' ? link.labelBn : link.labelEn}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Contact Details */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-amber-300 border-b border-emerald-800 pb-2">
            {lang === 'bn' ? 'যোগাযোগ' : 'Contact'}
          </h4>
          <div className="space-y-2.5 text-xs text-emerald-100">
            <p className="flex items-start gap-2 leading-relaxed">
              <MapPin className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
              <span>{contactAddress}</span>
            </p>
            <p className="flex items-center gap-2 font-numeric">
              <Phone className="w-4 h-4 text-amber-300 shrink-0" />
              <span>{lang === 'bn' ? '01×××-××××××' : '01XXX-XXXXXX'}</span>
            </p>
            <p className="flex items-center gap-2 font-numeric">
              <Mail className="w-4 h-4 text-amber-300 shrink-0" />
              <span className="break-all">{siteSettings.email}</span>
            </p>
            <p className="flex items-start gap-2 leading-relaxed">
              <Clock className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
              <span>{lang === 'bn' ? institutionProfile.officeHoursBn : institutionProfile.officeHoursEn}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Full-Width Emergency Hotlines & Public Service Links Strip */}
      <div className="border-t border-emerald-800/80 bg-[#0D462B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h5 className="text-sm font-bold text-amber-300 flex items-center gap-2">
              <PhoneCall className="w-4 h-4 shrink-0" />
              <span>{lang === 'bn' ? 'জরুরী হটলাইন নং ও লিংক' : 'Emergency Hotlines & Official Links'}</span>
            </h5>
            <span className="text-[11px] text-emerald-200">
              {lang === 'bn' ? 'টোল-ফ্রি ও ২৪/৭ সরকারি সেবা — কল করতে নম্বরে ট্যাপ করুন' : '24/7 Toll-Free & Public Services — Tap any number to call'}
            </span>
          </div>

          {/* 10 National Emergency Hotlines */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
            {emergencyHotlines.map((hot) => (
              <a
                key={hot.id}
                href={`tel:${hot.codeEn}`}
                className="px-3 py-2 bg-[#14532D] hover:bg-emerald-800 border border-emerald-700/70 rounded-lg transition-colors flex flex-col justify-between gap-0.5"
              >
                <span className="text-sm font-numeric font-bold text-amber-300">
                  {lang === 'bn' ? hot.codeBn : hot.codeEn}
                </span>
                <span className="text-[11px] text-emerald-100 leading-snug">
                  {lang === 'bn' ? hot.labelBn : hot.labelEn}
                </span>
              </a>
            ))}
          </div>

          {/* Verified Citizen & Educational Web Links */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 pt-1">
            {emergencyPortalLinks.map((portal) => (
              <a
                key={portal.id}
                href={portal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2 bg-emerald-950/50 hover:bg-emerald-900 border border-emerald-700/60 rounded-lg text-[11px] font-medium text-emerald-100 hover:text-amber-300 transition-colors flex items-center justify-between gap-2"
              >
                <span className="leading-snug">{lang === 'bn' ? portal.labelBn : portal.labelEn}</span>
                <ExternalLink className="w-3 h-3 text-amber-300/80 shrink-0" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Developer Bar */}
      <div className="bg-emerald-950/70 border-t border-emerald-900 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left text-xs text-emerald-200">
          <p>
            {lang === 'bn'
              ? '© ২০২৭ তালীমুল কোরআন ইবতেদায়ী নুরানী মাদরাসা। সর্বস্বত্ব সংরক্ষিত।'
              : "© 2027 Talimul Quran Ibteda'i Noorani Madrasah. All Rights Reserved."}
          </p>
          <p className="text-emerald-300 font-medium">
            {lang === 'bn'
              ? 'ডেভেলপমেন্ট MRIS Technologies limited'
              : 'Development: MRIS Technologies Limited'}
          </p>
        </div>
      </div>
    </footer>
  );
};
