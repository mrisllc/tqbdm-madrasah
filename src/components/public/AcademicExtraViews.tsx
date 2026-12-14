import React, { useState } from 'react';
import {
  BookOpen,
  CalendarDays,
  CalendarClock,
  IdCard,
  Award,
  Printer,
  FileDown,
  Search
} from 'lucide-react';
import {
  Language,
  Notice,
  PublicSection,
  SiteSettings,
  Student
} from '../../types';
import {
  academicCalendarEvents,
  dailyDiaryEntries,
  examScheduleRows
} from '../../data/portalNavigationData';
import { institutionProfile } from '../../data/institutionalData';
import { formatNumber } from '../../i18n/translations';

interface AcademicExtraViewsProps {
  lang: Language;
  section: Extract<
    PublicSection,
    'daily_diary' | 'academic_calendar' | 'exam_schedule' | 'admit_card' | 'certificates'
  >;
  notices: Notice[];
  students: Student[];
  siteSettings: SiteSettings;
  onSelectNotice: (notice: Notice) => void;
}

export const AcademicExtraViews: React.FC<AcademicExtraViewsProps> = ({
  lang,
  section,
  notices,
  students,
  siteSettings,
  onSelectNotice
}) => {
  const [diaryClass, setDiaryClass] = useState('ALL');
  const [lookupId, setLookupId] = useState(students[0]?.studentId || 'TQBM-2026-001');
  const [certType, setCertType] = useState<'CHARACTER' | 'TESTIMONIAL' | 'TRANSFER'>('TESTIMONIAL');

  const matchedStudent =
    students.find((s) => s.studentId.toLowerCase() === lookupId.trim().toLowerCase()) ||
    students[0];

  if (section === 'daily_diary') {
    const filtered = dailyDiaryEntries.filter(
      (entry) => diaryClass === 'ALL' || entry.className === diaryClass
    );
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-6 h-6 text-[#0F5132] dark:text-emerald-400" />
            <div>
              <h2 className="text-xl font-bold text-[#0F5132] dark:text-emerald-400">
                {lang === 'bn' ? 'দৈনিক ডায়রী-শীট' : 'Daily Diary Sheet'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'bn'
                  ? 'শ্রেণিভিত্তিক দৈনিক পাঠ ও বাড়ির কাজ'
                  : 'Class-wise daily lesson notes and homework assignments'}
              </p>
            </div>
          </div>
          <select
            value={diaryClass}
            onChange={(e) => setDiaryClass(e.target.value)}
            className="px-3 py-2 text-xs border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100"
          >
            <option value="ALL">{lang === 'bn' ? 'সকল শ্রেণি' : 'All Classes'}</option>
            <option value="Class 8">{lang === 'bn' ? 'অষ্টম শ্রেণি (দাখিল)' : 'Class 8 (Dakhil)'}</option>
            <option value="Class 5">{lang === 'bn' ? 'পঞ্চম শ্রেণি (ইবতেদায়ি)' : "Class 5 (Ibteda'i)"}</option>
            <option value="Class 3">{lang === 'bn' ? 'তৃতীয় শ্রেণি (নূরানি)' : 'Class 3 (Noorani)'}</option>
          </select>
        </div>

        <div className="space-y-3">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="p-4 bg-slate-50/70 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl space-y-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="px-2.5 py-0.5 font-bold bg-emerald-100 dark:bg-emerald-900/60 text-[#0F5132] dark:text-emerald-300 rounded">
                  {lang === 'bn' ? item.classBn : item.classEn}
                </span>
                <span className="font-numeric text-slate-500 dark:text-slate-400">{item.date}</span>
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {lang === 'bn' ? item.subjectBn : item.subjectEn}
              </h3>
              <p className="text-xs text-slate-700 dark:text-slate-300">
                <strong>{lang === 'bn' ? 'শ্রেণির পাঠ: ' : 'Class Lesson: '}</strong>
                {lang === 'bn' ? item.lessonBn : item.lessonEn}
              </p>
              <p className="text-xs text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 p-2.5 rounded-lg border border-amber-200 dark:border-amber-900">
                <strong>{lang === 'bn' ? 'বাড়ির কাজ: ' : 'Homework: '}</strong>
                {lang === 'bn' ? item.homeworkBn : item.homeworkEn}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {lang === 'bn' ? 'শিক্ষক: ' : 'Teacher: '}
                {lang === 'bn' ? item.teacherBn : item.teacherEn}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (section === 'academic_calendar') {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-xs space-y-5">
        <div className="border-b border-slate-200 dark:border-slate-800 pb-4 flex items-center gap-2.5">
          <CalendarDays className="w-6 h-6 text-[#0F5132] dark:text-emerald-400" />
          <div>
            <h2 className="text-xl font-bold text-[#0F5132] dark:text-emerald-400">
              {lang === 'bn' ? 'ছুটি ও একাডেমিক ক্যালেন্ডার' : 'Holidays & Academic Calendar'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'bn'
                ? 'শিক্ষাবর্ষ ২০২৭-এর বাৎসরিক ছুটি, পরীক্ষা ও একাডেমিক সূচি'
                : 'Annual holidays, vacations, and academic milestones for Session 2027'}
            </p>
          </div>
        </div>

        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {academicCalendarEvents.map((ev) => (
            <div key={ev.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="space-y-1">
                <span className="text-xs font-numeric font-bold text-[#D97706]">
                  {lang === 'bn' ? ev.dateBn : ev.dateEn}
                </span>
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {lang === 'bn' ? ev.titleBn : ev.titleEn}
                </h3>
              </div>
              <span
                className={`px-2.5 py-1 text-[11px] font-semibold rounded border self-start sm:self-center ${
                  ev.isHoliday
                    ? 'bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-900'
                    : 'bg-emerald-50 dark:bg-emerald-950/50 text-[#0F5132] dark:text-emerald-300 border-emerald-200 dark:border-emerald-900'
                }`}
              >
                {lang === 'bn' ? ev.categoryBn : ev.categoryEn}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (section === 'exam_schedule') {
    const examDocs = notices.filter((n) => n.portalCategory === 'Exam_Routine');
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-xs space-y-6">
        <div className="border-b border-slate-200 dark:border-slate-800 pb-4 flex items-center gap-2.5">
          <CalendarClock className="w-6 h-6 text-[#0F5132] dark:text-emerald-400" />
          <div>
            <h2 className="text-xl font-bold text-[#0F5132] dark:text-emerald-400">
              {lang === 'bn' ? 'পরীক্ষার সময়সূচি' : 'Examination Schedule'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'bn'
                ? 'অর্ধবার্ষিক ও বার্ষিক পরীক্ষার সময়সূচি ও ডাউনলোডযোগ্য রুটিন'
                : 'Upcoming term examination timetable and official routine PDFs'}
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0F5132] text-white">
              <tr>
                <th className="px-3.5 py-2.5">{lang === 'bn' ? 'তারিখ' : 'Date'}</th>
                <th className="px-3.5 py-2.5">{lang === 'bn' ? 'সময়' : 'Time'}</th>
                <th className="px-3.5 py-2.5">{lang === 'bn' ? 'শ্রেণি' : 'Classes'}</th>
                <th className="px-3.5 py-2.5">{lang === 'bn' ? 'বিষয়' : 'Subject'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {examScheduleRows.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <td className="px-3.5 py-2.5 font-numeric font-semibold text-[#0F5132] dark:text-emerald-400">
                    {lang === 'bn' ? row.dateBn : row.dateEn}
                  </td>
                  <td className="px-3.5 py-2.5 font-numeric text-slate-600 dark:text-slate-300">
                    {lang === 'bn' ? row.timeBn : row.timeEn}
                  </td>
                  <td className="px-3.5 py-2.5 text-slate-700 dark:text-slate-300">
                    {lang === 'bn' ? row.classBn : row.classEn}
                  </td>
                  <td className="px-3.5 py-2.5 font-semibold text-slate-900 dark:text-slate-100">
                    {lang === 'bn' ? row.subjectBn : row.subjectEn}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {examDocs.length > 0 && (
          <div className="space-y-2 pt-2">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
              {lang === 'bn' ? 'প্রকাশিত পরীক্ষার রুটিন' : 'Published Exam Routines'}
            </h3>
            {examDocs.map((doc) => (
              <div
                key={doc.id}
                className="p-3.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg flex flex-wrap items-center justify-between gap-2"
              >
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  {lang === 'bn' ? doc.titleBn : doc.titleEn}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectNotice(doc)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F5132] bg-emerald-50 border border-emerald-200 rounded-lg cursor-pointer"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  <span>{lang === 'bn' ? 'বিস্তারিত / PDF' : 'View / PDF'}</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (section === 'admit_card') {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-xs space-y-6">
        <div className="border-b border-slate-200 dark:border-slate-800 pb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <IdCard className="w-6 h-6 text-[#0F5132] dark:text-emerald-400" />
            <div>
              <h2 className="text-xl font-bold text-[#0F5132] dark:text-emerald-400">
                {lang === 'bn' ? 'পরীক্ষার প্রবেশ পত্র' : 'Examination Admit Card'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'bn'
                  ? 'ছাত্রীর আইডি দিয়ে অনলাইন প্রবেশপত্র যাচাই ও প্রিন্ট করুন'
                  : 'Verify and print examination admit card using Student ID'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold bg-[#0F5132] hover:bg-[#14532D] text-white rounded-lg cursor-pointer print:hidden"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>{lang === 'bn' ? 'প্রিন্ট করুন' : 'Print Admit Card'}</span>
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 print:hidden">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={lookupId}
              onChange={(e) => setLookupId(e.target.value)}
              placeholder={lang === 'bn' ? 'শিক্ষার্থীর আইডি (যেমন: TQBM-2026-001)' : 'Student ID (e.g. TQBM-2026-001)'}
              className="w-full pl-9 pr-3 py-2 text-xs font-numeric border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
            />
          </div>
        </div>

        {matchedStudent && (
          <div className="p-5 sm:p-6 border-2 border-[#0F5132] rounded-xl bg-emerald-50/30 dark:bg-slate-800/40 space-y-4">
            <div className="text-center border-b border-emerald-200 dark:border-slate-700 pb-3">
              <h3 className="text-base sm:text-lg font-bold text-[#0F5132] dark:text-emerald-400">
                {lang === 'bn' ? siteSettings.madrasahNameBn : siteSettings.madrasahNameEn}
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-numeric">
                EIIN: {formatNumber(institutionProfile.eiin, lang)} |{' '}
                {lang === 'bn' ? 'প্রবেশ পত্র — বার্ষিক / অর্ধবার্ষিক পরীক্ষা' : 'ADMIT CARD — TERM EXAMINATION'}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <p><strong>{lang === 'bn' ? 'শিক্ষার্থীর নাম: ' : 'Student Name: '}</strong>{lang === 'bn' ? matchedStudent.fullNameBn : matchedStudent.fullNameEn}</p>
              <p className="font-numeric"><strong>{lang === 'bn' ? 'আইডি নম্বর: ' : 'Student ID: '}</strong>{matchedStudent.studentId}</p>
              <p><strong>{lang === 'bn' ? 'শ্রেণি ও শাখা: ' : 'Class & Section: '}</strong>{lang === 'bn' ? matchedStudent.classNameBn : matchedStudent.className} ({matchedStudent.section})</p>
              <p className="font-numeric"><strong>{lang === 'bn' ? 'রোল নম্বর: ' : 'Roll Number: '}</strong>{formatNumber(matchedStudent.rollNumber, lang)}</p>
              <p><strong>{lang === 'bn' ? 'অভিভাবক: ' : 'Guardian: '}</strong>{lang === 'bn' ? matchedStudent.guardianNameBn : matchedStudent.guardianNameEn}</p>
              <p><strong>{lang === 'bn' ? 'পরীক্ষার কেন্দ্র: ' : 'Exam Center: '}</strong>{lang === 'bn' ? 'মাদ্রাসা মূল ভবন, খুরুশকুল' : 'Main Campus, Khurushkul'}</p>
            </div>
          </div>
        )}
      </div>
    );
  }

  // certificates
  const certTitleMap = {
    TESTIMONIAL: lang === 'bn' ? 'প্রত্যয়ন পত্র (Testimonial)' : 'Student Testimonial Certificate',
    CHARACTER: lang === 'bn' ? 'চারিত্রিক সনদপত্র (Character Certificate)' : 'Character Certificate',
    TRANSFER: lang === 'bn' ? 'ছাড়পত্র (Transfer Certificate)' : 'Transfer Certificate (TC)'
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-xs space-y-6">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Award className="w-6 h-6 text-[#0F5132] dark:text-emerald-400" />
          <div>
            <h2 className="text-xl font-bold text-[#0F5132] dark:text-emerald-400">
              {lang === 'bn' ? 'সনদপত্র ও প্রত্যয়ন পত্র' : 'Academic Certificates'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'bn'
                ? 'প্রত্যয়ন পত্র, চারিত্রিক সনদ ও ছাড়পত্র নমুনা যাচাই'
                : 'Verify & preview Student Testimonial, Character Certificate, or Transfer Certificate'}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold bg-[#0F5132] hover:bg-[#14532D] text-white rounded-lg cursor-pointer print:hidden"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>{lang === 'bn' ? 'প্রিন্ট করুন' : 'Print'}</span>
        </button>
      </div>

      <div className="flex flex-wrap gap-2 print:hidden">
        {(['TESTIMONIAL', 'CHARACTER', 'TRANSFER'] as const).map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => setCertType(type)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer ${
              certType === type
                ? 'bg-[#0F5132] text-white border-[#0F5132]'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
            }`}
          >
            {certTitleMap[type]}
          </button>
        ))}
      </div>

      {matchedStudent && (
        <div className="p-6 border-2 border-amber-500/70 rounded-xl bg-amber-50/20 dark:bg-slate-800/40 space-y-4">
          <h3 className="text-center text-base font-bold text-[#0F5132] dark:text-emerald-400">
            {certTitleMap[certType]}
          </h3>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {lang === 'bn'
              ? `এই মর্মে প্রত্যয়ন করা যাচ্ছে যে, ${matchedStudent.fullNameBn} (আইডি: ${matchedStudent.studentId}, রোল: ${formatNumber(matchedStudent.rollNumber, 'bn')}), পিতা/অভিভাবক: ${matchedStudent.guardianNameBn}, অত্র মাদ্রাসার ${matchedStudent.classNameBn} শ্রেণির নিয়মিত ও সুশৃঙ্খল ছাত্রী। আমাদের জানামতে সে উত্তম চরিত্রের অধিকারী।`
              : `This is to certify that ${matchedStudent.fullNameEn} (ID: ${matchedStudent.studentId}, Roll: ${matchedStudent.rollNumber}), ward of ${matchedStudent.guardianNameEn}, is a bonafide student of ${matchedStudent.className} at our institution and bears good moral character.`}
          </p>
          <div className="pt-4 flex justify-between text-[11px] text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-700">
            <span>{lang === 'bn' ? 'অফিস সীলমোহর ও স্বাক্ষর প্রয়োজন' : 'Requires Official Seal & Signature'}</span>
            <span>{lang === 'bn' ? siteSettings.superNameBn : siteSettings.superNameEn}</span>
          </div>
        </div>
      )}
    </div>
  );
};
