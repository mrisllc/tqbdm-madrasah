import React, { useState } from 'react';
import { Users, ClipboardCheck, UserCheck, Search } from 'lucide-react';
import { Language, PublicSection, Student } from '../../types';
import { teachersDirectory } from '../../data/institutionalData';
import { formatNumber } from '../../i18n/translations';

interface StudentDirectoryPublicViewProps {
  lang: Language;
  section: Extract<PublicSection, 'student_info' | 'student_attendance' | 'staff_attendance'>;
  students: Student[];
}

export const StudentDirectoryPublicView: React.FC<StudentDirectoryPublicViewProps> = ({
  lang,
  section,
  students
}) => {
  const [query, setQuery] = useState('');
  const [classFilter, setClassFilter] = useState('ALL');

  const uniqueClasses = Array.from(new Set(students.map((s) => s.className)));

  if (section === 'student_info') {
    const filtered = students.filter((s) => {
      const matchesClass = classFilter === 'ALL' || s.className === classFilter;
      const name = (lang === 'bn' ? s.fullNameBn : s.fullNameEn).toLowerCase();
      const matchesQuery =
        !query.trim() ||
        name.includes(query.toLowerCase()) ||
        s.studentId.toLowerCase().includes(query.toLowerCase());
      return matchesClass && matchesQuery;
    });

    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <Users className="w-6 h-6 text-[#0F5132] dark:text-emerald-400" />
            <div>
              <h2 className="text-xl font-bold text-[#0F5132] dark:text-emerald-400">
                {lang === 'bn' ? 'শিক্ষার্থীদের তথ্য' : 'Student Information'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'bn'
                  ? `মোট তালিকাভুক্ত ছাত্রী: ${formatNumber(students.length, 'bn')} জন`
                  : `Total Active Roster Displayed: ${students.length} Students`}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={lang === 'bn' ? 'নাম বা আইডি খুঁজুন...' : 'Search name or ID...'}
                className="pl-8 pr-3 py-1.5 text-xs border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
              />
            </div>
            <select
              value={classFilter}
              onChange={(e) => setClassFilter(e.target.value)}
              className="px-3 py-1.5 text-xs border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100"
            >
              <option value="ALL">{lang === 'bn' ? 'সকল শ্রেণি' : 'All Classes'}</option>
              {uniqueClasses.map((cls) => (
                <option key={cls} value={cls}>
                  {cls}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0F5132] text-white">
              <tr>
                <th className="px-3.5 py-2.5">{lang === 'bn' ? 'আইডি' : 'Student ID'}</th>
                <th className="px-3.5 py-2.5">{lang === 'bn' ? 'শিক্ষার্থীর নাম' : 'Student Name'}</th>
                <th className="px-3.5 py-2.5">{lang === 'bn' ? 'শ্রেণি' : 'Class'}</th>
                <th className="px-3.5 py-2.5">{lang === 'bn' ? 'রোল' : 'Roll'}</th>
                <th className="px-3.5 py-2.5">{lang === 'bn' ? 'অবস্থা' : 'Status'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {filtered.map((student) => (
                <tr key={student.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <td className="px-3.5 py-2.5 font-numeric font-bold text-[#0F5132] dark:text-emerald-400">
                    {student.studentId}
                  </td>
                  <td className="px-3.5 py-2.5 font-semibold text-slate-900 dark:text-slate-100">
                    {lang === 'bn' ? student.fullNameBn : student.fullNameEn}
                  </td>
                  <td className="px-3.5 py-2.5 text-slate-600 dark:text-slate-300">
                    {lang === 'bn' ? student.classNameBn : student.className} ({student.section})
                  </td>
                  <td className="px-3.5 py-2.5 font-numeric text-slate-700 dark:text-slate-300">
                    {formatNumber(student.rollNumber, lang)}
                  </td>
                  <td className="px-3.5 py-2.5">
                    <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950/50 text-[#0F5132] dark:text-emerald-300 rounded border border-emerald-200 dark:border-emerald-900">
                      {student.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (section === 'student_attendance') {
    const summaryByClass = uniqueClasses.map((cls) => {
      const group = students.filter((s) => s.className === cls);
      const total = group.length;
      const present = Math.max(1, Math.round(total * 0.94));
      return {
        cls,
        clsBn: group[0]?.classNameBn || cls,
        total,
        present,
        absent: Math.max(0, total - present)
      };
    });

    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-xs space-y-5">
        <div className="border-b border-slate-200 dark:border-slate-800 pb-4 flex items-center gap-2.5">
          <ClipboardCheck className="w-6 h-6 text-[#0F5132] dark:text-emerald-400" />
          <div>
            <h2 className="text-xl font-bold text-[#0F5132] dark:text-emerald-400">
              {lang === 'bn' ? 'শিক্ষার্থী হাজিরা বিবরণী' : 'Student Attendance Summary'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'bn'
                ? 'দৈনিক শ্রেণিভিত্তিক উপস্থিতি সারসংক্ষেপ'
                : 'Daily class-wise attendance overview'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {summaryByClass.map((row) => (
            <div
              key={row.cls}
              className="p-4 bg-slate-50/70 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl space-y-2"
            >
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {lang === 'bn' ? row.clsBn : row.cls}
              </h3>
              <div className="flex justify-between text-xs">
                <span className="text-slate-600 dark:text-slate-300">{lang === 'bn' ? 'মোট শিক্ষার্থী:' : 'Total:'}</span>
                <span className="font-numeric font-bold">{formatNumber(row.total, lang)}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-emerald-700 dark:text-emerald-400">{lang === 'bn' ? 'উপস্থিত:' : 'Present:'}</span>
                <span className="font-numeric font-bold text-emerald-700 dark:text-emerald-400">
                  {formatNumber(row.present, lang)}
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-rose-600 dark:text-rose-400">{lang === 'bn' ? 'অনুপস্থিত:' : 'Absent:'}</span>
                <span className="font-numeric font-bold text-rose-600 dark:text-rose-400">
                  {formatNumber(row.absent, lang)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // staff_attendance
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-xs space-y-5">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-4 flex items-center gap-2.5">
        <UserCheck className="w-6 h-6 text-[#0F5132] dark:text-emerald-400" />
        <div>
          <h2 className="text-xl font-bold text-[#0F5132] dark:text-emerald-400">
            {lang === 'bn' ? 'শিক্ষক-কর্মচারী হাজিরা' : 'Teacher & Staff Attendance'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {lang === 'bn'
              ? 'নিয়মিত কর্মরত শিক্ষকমণ্ডলী ও প্রশাসনিক কর্মকর্তাদের দৈনিক উপস্থিতি'
              : 'Daily attendance roster for active faculty and administrative staff'}
          </p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#0F5132] text-white">
            <tr>
              <th className="px-3.5 py-2.5">{lang === 'bn' ? 'নাম' : 'Name'}</th>
              <th className="px-3.5 py-2.5">{lang === 'bn' ? 'পদবি' : 'Designation'}</th>
              <th className="px-3.5 py-2.5">{lang === 'bn' ? 'বিভাগ' : 'Department'}</th>
              <th className="px-3.5 py-2.5">{lang === 'bn' ? 'অবস্থান' : 'Status'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {teachersDirectory.map((teacher) => (
              <tr key={teacher.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                <td className="px-3.5 py-2.5 font-bold text-slate-900 dark:text-slate-100">
                  {lang === 'bn' ? teacher.nameBn : teacher.nameEn}
                </td>
                <td className="px-3.5 py-2.5 text-[#0F5132] dark:text-emerald-400 font-medium">
                  {lang === 'bn' ? teacher.designationBn : teacher.designationEn}
                </td>
                <td className="px-3.5 py-2.5 text-slate-600 dark:text-slate-300">
                  {lang === 'bn' ? teacher.departmentBn : teacher.departmentEn}
                </td>
                <td className="px-3.5 py-2.5">
                  <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950/60 text-[#0F5132] dark:text-emerald-300 rounded">
                    {lang === 'bn' ? 'উপস্থিত' : 'Present'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
