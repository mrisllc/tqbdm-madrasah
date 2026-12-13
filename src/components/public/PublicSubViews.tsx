import React, { useState } from 'react';
import {
  Search,
  Printer,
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
  Student,
  ExamMark,
  ContactInquiry
} from '../../types';
import {
  institutionProfile,
  teachersDirectory,
  classRoutineSlots,
  galleryItems
} from '../../data/institutionalData';
import { getPortalStrings } from '../../i18n/portalStrings';
import { formatNumber, translations } from '../../i18n/translations';

interface PublicSubViewsProps {
  lang: Language;
  section: Exclude<PublicSection, 'home' | 'admission'>;
  departments: Department[];
  notices: Notice[];
  students: Student[];
  marks: ExamMark[];
  onSelectNotice: (notice: Notice) => void;
  onSaveInquiry: (inquiry: ContactInquiry) => void;
  onOpenAdmission: () => void;
}

export const PublicSubViews: React.FC<PublicSubViewsProps> = ({
  lang,
  section,
  departments,
  notices,
  students,
  marks,
  onSelectNotice,
  onSaveInquiry,
  onOpenAdmission
}) => {
  const p = getPortalStrings(lang);
  const t = translations[lang];

  // Results search state
  const [searchStudentId, setSearchStudentId] = useState('TQBM-2026-001');
  const [selectedTerm, setSelectedTerm] = useState<'FIRST_TERM' | 'MID_TERM' | 'ANNUAL' | 'HIFZ_EVAL'>('ANNUAL');
  const [searchedId, setSearchedId] = useState('TQBM-2026-001');

  // Notice search
  const [noticeFilter, setNoticeFilter] = useState('');

  // Contact form
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [inquirySent, setInquirySent] = useState(false);

  if (section === 'about') {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="border-b border-slate-200 pb-4">
          <h2 className="text-2xl font-bold text-[#0F5132]">{p.menuAbout}</h2>
          <p className="text-xs text-slate-500 mt-1">
            {lang === 'bn' ? institutionProfile.nameBn : institutionProfile.nameEn}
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
                <span className="font-numeric font-bold text-[#0F5132]">{formatNumber(institutionProfile.establishedYear, lang)}</span>
              </div>
            </div>
          </div>
          <img
            src="./images/campus-hero.jpg"
            alt={lang === 'bn' ? institutionProfile.nameBn : institutionProfile.nameEn}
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
            <div
              key={teacher.id}
              className="p-5 border border-slate-200 rounded-xl bg-slate-50/50 space-y-2"
            >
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
      <div className="space-y-6">
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h2 className="text-xl font-bold text-[#0F5132]">{t.divisionsTitle}</h2>
            <button
              onClick={onOpenAdmission}
              className="px-4 py-2 text-xs font-bold bg-[#D97706] hover:bg-amber-600 text-white rounded-lg cursor-pointer"
            >
              {p.onlineApplyBtn}
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {departments.map((d) => (
              <div key={d.id} className="p-4 border border-slate-200 rounded-lg bg-slate-50/50 space-y-2">
                <span className="text-xs font-semibold text-[#0F5132]">
                  {lang === 'bn' ? d.classRangeBn : d.classRangeEn}
                </span>
                <h3 className="text-base font-bold text-slate-900">
                  {lang === 'bn' ? d.nameBn : d.nameEn}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {lang === 'bn' ? d.descriptionBn : d.descriptionEn}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-4">
          <h3 className="text-lg font-bold text-[#0F5132] border-b border-slate-200 pb-2">
            {p.quickRoutineTitle} — {lang === 'bn' ? 'অষ্টম শ্রেণি (দাখিল)' : 'Class 8 (Dakhil)'}
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#0F5132] text-white">
                <tr>
                  <th className="px-4 py-2.5">{lang === 'bn' ? 'ঘণ্টা' : 'Period'}</th>
                  <th className="px-4 py-2.5">{lang === 'bn' ? 'সময়' : 'Time'}</th>
                  <th className="px-4 py-2.5">{t.subjectCol}</th>
                  <th className="px-4 py-2.5">{lang === 'bn' ? 'বিষয় শিক্ষক' : 'Instructor'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {classRoutineSlots.map((slot) => (
                  <tr key={slot.id} className="hover:bg-slate-50">
                    <td className="px-4 py-2.5 font-numeric font-bold text-[#0F5132]">{slot.period}</td>
                    <td className="px-4 py-2.5 font-numeric text-slate-700">{lang === 'bn' ? slot.timeBn : slot.timeEn}</td>
                    <td className="px-4 py-2.5 font-semibold text-slate-900">{lang === 'bn' ? slot.subjectBn : slot.subjectEn}</td>
                    <td className="px-4 py-2.5 text-slate-600">{lang === 'bn' ? slot.teacherBn : slot.teacherEn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  if (section === 'notices') {
    const filtered = notices.filter((n) => {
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
    const matchedStudent = students.find(
      (s) => s.studentId.toLowerCase() === searchedId.trim().toLowerCase() || String(s.rollNumber) === searchedId.trim()
    );
    const studentMarks = matchedStudent
      ? marks.filter((m) => m.studentId === matchedStudent.studentId && m.examTerm === selectedTerm)
      : [];
    const avgGpa =
      studentMarks.length > 0
        ? (studentMarks.reduce((acc, m) => acc + m.gpa, 0) / studentMarks.length).toFixed(2)
        : null;

    return (
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="border-b border-slate-200 pb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-[#0F5132]">{p.resultLookupTitle}</h2>
          <p className="text-xs text-slate-600 mt-1">{p.resultLookupSub}</p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSearchedId(searchStudentId);
          }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 bg-slate-50 border border-slate-200 rounded-xl"
        >
          <input
            type="text"
            value={searchStudentId}
            onChange={(e) => setSearchStudentId(e.target.value)}
            placeholder={p.studentIdPlaceholder}
            className="px-3 py-2 text-xs font-numeric border border-slate-300 rounded-lg bg-white focus:outline-hidden focus:ring-1 focus:ring-[#0F5132]"
          />
          <select
            value={selectedTerm}
            onChange={(e) => setSelectedTerm(e.target.value as typeof selectedTerm)}
            className="px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-hidden focus:ring-1 focus:ring-[#0F5132]"
          >
            <option value="ANNUAL">{t.term_ANNUAL}</option>
            <option value="MID_TERM">{t.term_MID_TERM}</option>
            <option value="FIRST_TERM">{t.term_FIRST_TERM}</option>
            <option value="HIFZ_EVAL">{t.term_HIFZ_EVAL}</option>
          </select>
          <button
            type="submit"
            className="px-4 py-2 text-xs font-bold bg-[#D97706] hover:bg-amber-600 text-white rounded-lg transition-colors cursor-pointer"
          >
            {p.searchResultBtn}
          </button>
        </form>

        {matchedStudent && studentMarks.length > 0 ? (
          <div className="space-y-4 border border-slate-200 rounded-xl p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
              <div className="text-xs space-y-0.5">
                <h3 className="text-base font-bold text-slate-900">
                  {lang === 'bn' ? matchedStudent.fullNameBn : matchedStudent.fullNameEn}
                </h3>
                <p className="text-slate-600 font-numeric">
                  {matchedStudent.studentId} · {lang === 'bn' ? matchedStudent.classNameBn : matchedStudent.className} · {t.rollCol}: {formatNumber(matchedStudent.rollNumber, lang)}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold font-numeric text-[#0F5132]">
                  {t.overallGPA} {formatNumber(avgGpa || '5.00', lang)}
                </span>
                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#0F5132] text-white rounded-lg cursor-pointer print:hidden"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>{t.printReportCardBtn}</span>
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
                  <tr>
                    <th className="px-3 py-2.5">{t.subjectCol}</th>
                    <th className="px-3 py-2.5 text-center">{t.totalMarksCol}</th>
                    <th className="px-3 py-2.5 text-center">{t.obtainedMarksCol}</th>
                    <th className="px-3 py-2.5 text-center">{t.gradeCol}</th>
                    <th className="px-3 py-2.5 text-center">{t.gpaCol}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {studentMarks.map((m) => (
                    <tr key={m.id}>
                      <td className="px-3 py-2.5 font-medium text-slate-900">
                        {lang === 'bn' ? m.subjectNameBn : m.subjectNameEn}
                      </td>
                      <td className="px-3 py-2.5 text-center font-numeric">{formatNumber(m.totalMarks, lang)}</td>
                      <td className="px-3 py-2.5 text-center font-numeric font-bold text-[#0F5132]">
                        {formatNumber(m.marksObtained, lang)}
                      </td>
                      <td className="px-3 py-2.5 text-center font-numeric font-semibold">{m.grade}</td>
                      <td className="px-3 py-2.5 text-center font-numeric font-bold">{formatNumber(m.gpa.toFixed(1), lang)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <p className="text-xs text-slate-600 p-4 bg-slate-50 border border-slate-200 rounded-lg">
            {p.noResultFound}
          </p>
        )}
      </div>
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
            <span>{lang === 'bn' ? institutionProfile.addressBn : institutionProfile.addressEn}</span>
          </p>
          <p className="flex items-center gap-2.5 font-numeric">
            <Phone className="w-4 h-4 text-[#0F5132] shrink-0" />
            <span>{lang === 'bn' ? institutionProfile.officePhoneBn : institutionProfile.phone}</span>
          </p>
          <p className="flex items-center gap-2.5 font-numeric">
            <Mail className="w-4 h-4 text-[#0F5132] shrink-0" />
            <span>{institutionProfile.email}</span>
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
