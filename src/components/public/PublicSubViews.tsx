import React, { useState } from 'react';
import {
  Search,
  FileDown,
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  GraduationCap
} from 'lucide-react';
import {
  Language,
  PublicSection,
  Department,
  Notice,
  StudentResultRecord,
  ResultPdfSheet,
  SiteSettings,
  ContactInquiry,
  Student
} from '../../types';
import {
  institutionProfile,
  teachersDirectory,
  galleryItems
} from '../../data/institutionalData';
import { getPortalStrings } from '../../i18n/portalStrings';
import { formatNumber } from '../../i18n/translations';
import { AcademicPortalView } from './AcademicPortalView';
import { ResultPortalView } from './ResultPortalView';
import { InstitutionSectionsView } from './InstitutionSectionsView';
import { AcademicExtraViews } from './AcademicExtraViews';
import { StudentDirectoryPublicView } from './StudentDirectoryPublicView';

interface PublicSubViewsProps {
  lang: Language;
  section: Exclude<PublicSection, 'home' | 'admission'>;
  departments: Department[];
  notices: Notice[];
  results: StudentResultRecord[];
  resultPdfs: ResultPdfSheet[];
  students: Student[];
  siteSettings: SiteSettings;
  onSelectNotice: (notice: Notice) => void;
  onSaveInquiry: (inquiry: ContactInquiry) => void;
  onOpenAdmission: () => void;
}

export const PublicSubViews: React.FC<PublicSubViewsProps> = ({
  lang,
  section,
  departments,
  notices,
  results,
  resultPdfs,
  students,
  siteSettings,
  onSelectNotice,
  onSaveInquiry,
  onOpenAdmission
}) => {
  const p = getPortalStrings(lang);

  const [noticeFilter, setNoticeFilter] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [inquirySent, setInquirySent] = useState(false);

  if (
    section === 'directors_messages' ||
    section === 'code_of_conduct' ||
    section === 'branches' ||
    section === 'residential' ||
    section === 'boys_branch'
  ) {
    return (
      <InstitutionSectionsView
        lang={lang}
        section={section}
        siteSettings={siteSettings}
        onOpenAdmission={onOpenAdmission}
      />
    );
  }

  if (
    section === 'daily_diary' ||
    section === 'academic_calendar' ||
    section === 'exam_schedule' ||
    section === 'admit_card' ||
    section === 'certificates'
  ) {
    return (
      <AcademicExtraViews
        lang={lang}
        section={section}
        notices={notices}
        students={students}
        siteSettings={siteSettings}
        onSelectNotice={onSelectNotice}
      />
    );
  }

  if (
    section === 'student_info' ||
    section === 'student_attendance' ||
    section === 'staff_attendance'
  ) {
    return <StudentDirectoryPublicView lang={lang} section={section} students={students} />;
  }

  if (section === 'about') {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="border-b border-slate-200 pb-4">
          <h2 className="text-2xl font-bold text-[#0F5132]">{p.menuAbout}</h2>
          <p className="text-xs text-slate-500 mt-1">
            {lang === 'bn' ? siteSettings.madrasahNameBn : siteSettings.madrasahNameEn}
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
            <h3 className="text-lg font-bold text-slate-900">{p.historyTitle}</h3>
            <p>{p.historyBody1}</p>
            <p>{p.historyBody2}</p>
            <div className="p-4 bg-emerald-50/60 border border-emerald-200 rounded-lg space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-600">{p.eiinLabel}</span>
                <span className="font-numeric font-bold text-[#0F5132]">{formatNumber(institutionProfile.eiin, lang)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">{p.madrasahCodeLabel}</span>
                <span className="font-numeric font-bold text-[#0F5132]">{formatNumber(institutionProfile.madrasahCode, lang)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">{lang === 'bn' ? 'প্রতিষ্ঠাকাল:' : 'Established:'}</span>
                <span className="font-numeric font-bold text-[#0F5132]">
                  {lang === 'bn' ? institutionProfile.establishedDateBn : institutionProfile.establishedDateEn}
                </span>
              </div>
            </div>
          </div>
          <img
            src="./images/campus-hero.jpg"
            alt={lang === 'bn' ? siteSettings.madrasahNameBn : siteSettings.madrasahNameEn}
            referrerPolicy="no-referrer"
            className="w-full h-72 object-cover rounded-xl border border-slate-200"
          />
        </div>
      </div>
    );
  }

  if (section === 'administration') {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="border-b border-slate-200 pb-4">
          <h2 className="text-2xl font-bold text-[#0F5132]">{p.quickTeachersTitle}</h2>
          <p className="text-xs text-slate-500 mt-1">
            {lang === 'bn' ? 'অভিজ্ঞ শিক্ষকমণ্ডলী ও প্রশাসনিক কর্মকর্তাবৃন্দ' : 'Qualified Faculty & Academic Leadership'}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {teachersDirectory.map((teacher) => (
            <div key={teacher.id} className="p-5 border border-slate-200 rounded-xl bg-slate-50/50 space-y-2">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#0F5132] text-amber-300 flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    {lang === 'bn' ? teacher.nameBn : teacher.nameEn}
                  </h3>
                  <p className="text-xs font-semibold text-[#0F5132]">
                    {lang === 'bn' ? teacher.designationBn : teacher.designationEn}
                  </p>
                </div>
              </div>
              <p className="text-xs text-slate-600 pt-1">
                {lang === 'bn' ? teacher.qualificationBn : teacher.qualificationEn}
              </p>
              <div className="pt-2 border-t border-slate-200 text-[11px] text-slate-500 flex justify-between font-numeric">
                <span>{lang === 'bn' ? teacher.departmentBn : teacher.departmentEn}</span>
                <span>{formatNumber(teacher.joinedYear, lang)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (section === 'academic') {
    return (
      <AcademicPortalView
        lang={lang}
        departments={departments}
        notices={notices}
        onSelectNotice={onSelectNotice}
        onOpenAdmission={onOpenAdmission}
      />
    );
  }

  if (section === 'notices') {
    const generalNotices = notices.filter((n) => !n.portalCategory || n.portalCategory === 'Notice');
    const filtered = generalNotices.filter((n) => {
      const txt = (lang === 'bn' ? n.titleBn : n.titleEn).toLowerCase();
      return txt.includes(noticeFilter.toLowerCase());
    });

    return (
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <h2 className="text-xl font-bold text-[#0F5132]">{p.noticeBoardHeader}</h2>
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={noticeFilter}
              onChange={(e) => setNoticeFilter(e.target.value)}
              placeholder={lang === 'bn' ? 'নোটিশ খুঁজুন...' : 'Search notices...'}
              className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-[#0F5132]"
            />
          </div>
        </div>

        <div className="divide-y divide-slate-200">
          {filtered.map((n) => (
            <div key={n.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs text-slate-500 font-numeric">
                  <span>{n.publishedDate}</span>
                  <span aria-hidden="true">·</span>
                  <span>{lang === 'bn' ? n.authorBn : n.authorEn}</span>
                </div>
                <h3 className="text-sm font-bold text-slate-900">
                  {lang === 'bn' ? n.titleBn : n.titleEn}
                </h3>
              </div>
              <button
                onClick={() => onSelectNotice(n)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#0F5132] bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg shrink-0 cursor-pointer"
              >
                <FileDown className="w-3.5 h-3.5" />
                <span>{p.downloadPdfBtn}</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (section === 'results') {
    return (
      <ResultPortalView
        lang={lang}
        results={results}
        resultPdfs={resultPdfs}
        siteSettings={siteSettings}
      />
    );
  }

  if (section === 'gallery') {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-6">
        <div className="border-b border-slate-200 pb-3">
          <h2 className="text-2xl font-bold text-[#0F5132]">{p.menuGallery}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {galleryItems.map((item) => (
            <div key={item.id} className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
              <img
                src={item.image}
                alt={lang === 'bn' ? item.titleBn : item.titleEn}
                referrerPolicy="no-referrer"
                className="w-full h-48 object-cover"
              />
              <div className="p-4 space-y-1">
                <h3 className="text-sm font-bold text-slate-900">
                  {lang === 'bn' ? item.titleBn : item.titleEn}
                </h3>
                <p className="text-xs text-slate-600">
                  {lang === 'bn' ? item.captionBn : item.captionEn}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-xs grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-[#0F5132] border-b border-slate-200 pb-3">
          {p.contactTitle}
        </h2>
        <div className="space-y-3 text-sm text-slate-700">
          <p className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-[#0F5132] mt-1 shrink-0" />
            <span>{lang === 'bn' ? siteSettings.addressBn : siteSettings.addressEn}</span>
          </p>
          <p className="flex items-center gap-2.5 font-numeric">
            <Phone className="w-4 h-4 text-[#0F5132] shrink-0" />
            <span>{lang === 'bn' ? siteSettings.phoneBn : siteSettings.phone}</span>
          </p>
          <p className="flex items-center gap-2.5 font-numeric">
            <Mail className="w-4 h-4 text-[#0F5132] shrink-0" />
            <span>{siteSettings.email}</span>
          </p>
          <p className="flex items-center gap-2.5">
            <Clock className="w-4 h-4 text-[#0F5132] shrink-0" />
            <span>{lang === 'bn' ? institutionProfile.officeHoursBn : institutionProfile.officeHoursEn}</span>
          </p>
        </div>
      </div>

      <div>
        {inquirySent ? (
          <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-xl text-center space-y-2">
            <CheckCircle2 className="w-8 h-8 text-[#0F5132] mx-auto" />
            <p className="text-sm font-semibold text-emerald-900">{p.inquirySuccess}</p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!contactName.trim() || !contactMsg.trim()) return;
              onSaveInquiry({
                id: `inq_${Date.now()}`,
                name: contactName,
                phone: contactPhone,
                subject: 'General Inquiry',
                message: contactMsg,
                createdAt: new Date().toISOString()
              });
              setInquirySent(true);
              setContactName('');
              setContactPhone('');
              setContactMsg('');
            }}
            className="space-y-3"
          >
            <input
              type="text"
              required
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              placeholder={lang === 'bn' ? 'আপনার নাম *' : 'Your Full Name *'}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-[#0F5132]"
            />
            <input
              type="tel"
              required
              value={contactPhone}
              onChange={(e) => setContactPhone(e.target.value)}
              placeholder={lang === 'bn' ? 'মোবাইল নম্বর *' : 'Mobile Number *'}
              className="w-full px-3 py-2 text-xs font-numeric border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-[#0F5132]"
            />
            <textarea
              rows={4}
              required
              value={contactMsg}
              onChange={(e) => setContactMsg(e.target.value)}
              placeholder={lang === 'bn' ? 'আপনার প্রশ্ন বা বার্তা লিখুন *' : 'Write your message *'}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-[#0F5132]"
            />
            <button
              type="submit"
              className="px-5 py-2.5 text-xs font-bold bg-[#0F5132] hover:bg-[#14532D] text-white rounded-lg cursor-pointer"
            >
              {p.sendInquiryBtn}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
