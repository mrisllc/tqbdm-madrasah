import React, { useState } from 'react';
import { Calendar, CheckCheck, Save, Check } from 'lucide-react';
import { Language, Student, AttendanceStatus } from '../../types';
import { translations, formatNumber } from '../../i18n/translations';

interface AttendanceModuleProps {
  lang: Language;
  students: Student[];
}

export const AttendanceModule: React.FC<AttendanceModuleProps> = ({ lang, students }) => {
  const t = translations[lang];
  const [selectedDate, setSelectedDate] = useState('2026-03-02');
  const [selectedClass, setSelectedClass] = useState('Class 8');

  // Attendance state dictionary: studentId -> status
  const [attendanceMap, setAttendanceMap] = useState<Record<string, AttendanceStatus>>(() => {
    const initial: Record<string, AttendanceStatus> = {};
    students.forEach((s) => {
      initial[s.studentId] = 'PRESENT';
    });
    return initial;
  });

  const [savedToast, setSavedToast] = useState(false);

  const filteredStudents = students.filter((s) => s.className === selectedClass);

  const handleStatusChange = (studentId: string, status: AttendanceStatus) => {
    setAttendanceMap((prev) => ({
      ...prev,
      [studentId]: status
    }));
  };

  const handleMarkAllPresent = () => {
    const updated = { ...attendanceMap };
    filteredStudents.forEach((s) => {
      updated[s.studentId] = 'PRESENT';
    });
    setAttendanceMap(updated);
  };

  const handleSaveAttendance = () => {
    setSavedToast(true);
    setTimeout(() => {
      setSavedToast(false);
    }, 2500);
  };

  // Compute status counts for filtered students
  const presentCount = filteredStudents.filter((s) => (attendanceMap[s.studentId] || 'PRESENT') === 'PRESENT').length;
  const absentCount = filteredStudents.filter((s) => attendanceMap[s.studentId] === 'ABSENT').length;
  const lateCount = filteredStudents.filter((s) => attendanceMap[s.studentId] === 'LATE').length;
  const excusedCount = filteredStudents.filter((s) => attendanceMap[s.studentId] === 'EXCUSED').length;

  return (
    <div className="space-y-6">
      {/* Top Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{t.attendanceTitle}</h2>
          <p className="text-xs text-slate-500 font-mono mt-0.5">
            {lang === 'bn' ? 'নূরানি, ইবতেদায়ি ও মাধ্যমিক শ্রেণির দৈনিক রোল কল' : 'Daily digital roll call across all classes'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleMarkAllPresent}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 rounded-lg transition-colors cursor-pointer"
          >
            <CheckCheck className="w-4 h-4 text-emerald-600" />
            <span>{t.markAllPresentBtn}</span>
          </button>

          <button
            onClick={handleSaveAttendance}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg shadow-xs transition-colors cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{t.saveAttendanceBtn}</span>
          </button>
        </div>
      </div>

      {savedToast && (
        <div className="p-3 bg-emerald-50 border border-emerald-300 rounded-lg flex items-center gap-2 text-xs font-medium text-emerald-900 animate-fadeIn">
          <Check className="w-4 h-4 text-emerald-600" />
          <span>{t.attendanceSavedSuccess}</span>
        </div>
      )}

      {/* Date & Class Filters + Summary Strip */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-wrap items-center gap-3 p-4 bg-white border border-slate-200 rounded-xl shadow-xs">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-slate-400" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="px-2.5 py-1.5 text-xs font-mono border border-slate-300 rounded-md focus:ring-1 focus:ring-emerald-500 focus:outline-hidden bg-white text-slate-800"
            />
          </div>

          <div className="flex items-center gap-2">
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="px-3 py-1.5 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-emerald-500 focus:outline-hidden bg-white text-slate-700 font-medium"
            >
              <option value="Class 8">{lang === 'bn' ? 'অষ্টম শ্রেণি (Class 8)' : 'Class 8'}</option>
              <option value="Class 7">{lang === 'bn' ? 'সপ্তম শ্রেণি (Class 7)' : 'Class 7'}</option>
              <option value="Class 5">{lang === 'bn' ? 'পঞ্চম শ্রেণি (Class 5)' : 'Class 5'}</option>
              <option value="Class 3">{lang === 'bn' ? 'তৃতীয় শ্রেণি (Class 3)' : 'Class 3'}</option>
              <option value="Class 2">{lang === 'bn' ? 'দ্বিতীয় শ্রেণি (Class 2)' : 'Class 2'}</option>
            </select>
          </div>
        </div>

        {/* Live Attendance Counter */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <div className="p-3 bg-white border border-slate-200 rounded-xl text-center">
            <span className="text-[11px] text-slate-500 block">{t.presentCount}</span>
            <span className="text-lg font-bold font-mono text-emerald-700 tabular-nums">
              {formatNumber(presentCount, lang)}
            </span>
          </div>
          <div className="p-3 bg-white border border-slate-200 rounded-xl text-center">
            <span className="text-[11px] text-slate-500 block">{t.absentCount}</span>
            <span className="text-lg font-bold font-mono text-rose-600 tabular-nums">
              {formatNumber(absentCount, lang)}
            </span>
          </div>
          <div className="p-3 bg-white border border-slate-200 rounded-xl text-center">
            <span className="text-[11px] text-slate-500 block">{t.lateCount}</span>
            <span className="text-lg font-bold font-mono text-amber-600 tabular-nums">
              {formatNumber(lateCount, lang)}
            </span>
          </div>
          <div className="p-3 bg-white border border-slate-200 rounded-xl text-center">
            <span className="text-[11px] text-slate-500 block">{t.excusedCount}</span>
            <span className="text-lg font-bold font-mono text-blue-600 tabular-nums">
              {formatNumber(excusedCount, lang)}
            </span>
          </div>
        </div>
      </div>

      {/* Attendance Grid Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto min-w-full">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3 text-center w-16">{t.rollCol}</th>
                <th className="px-4 py-3 font-mono">{t.studentIdCol}</th>
                <th className="px-4 py-3">{t.nameCol}</th>
                <th className="px-4 py-3">{t.classCol}</th>
                <th className="px-4 py-3 text-center">{t.actionsCol}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-slate-400">
                    {lang === 'bn' ? 'এই শ্রেণিতে কোনো ছাত্রী নেই' : 'No students registered in this class.'}
                  </td>
                </tr>
              ) : (
                filteredStudents.map((student) => {
                  const status = attendanceMap[student.studentId] || 'PRESENT';
                  const name = lang === 'bn' ? student.fullNameBn : student.fullNameEn;

                  return (
                    <tr key={student.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-4 py-3 text-center font-mono font-bold text-slate-800 tabular-nums">
                        {formatNumber(student.rollNumber, lang)}
                      </td>
                      <td className="px-4 py-3 font-mono text-slate-600 whitespace-nowrap">
                        {student.studentId}
                      </td>
                      <td className="px-4 py-3 font-medium text-slate-900 whitespace-nowrap">
                        {name}
                      </td>
                      <td className="px-4 py-3 text-slate-500 whitespace-nowrap">
                        {student.className} - {student.section}
                      </td>
                      <td className="px-4 py-3 text-center whitespace-nowrap">
                        <div className="inline-flex items-center gap-1 p-0.5 bg-slate-100 rounded-lg">
                          {(['PRESENT', 'ABSENT', 'LATE', 'EXCUSED'] as AttendanceStatus[]).map((st) => {
                            const isSelected = status === st;
                            const labelKey = `${st.toLowerCase()}Count` as keyof typeof t;
                            const label = t[labelKey] || st;

                            let activeColor = 'bg-emerald-600 text-white';
                            if (st === 'ABSENT') activeColor = 'bg-rose-600 text-white';
                            if (st === 'LATE') activeColor = 'bg-amber-600 text-white';
                            if (st === 'EXCUSED') activeColor = 'bg-blue-600 text-white';

                            return (
                              <button
                                key={st}
                                onClick={() => handleStatusChange(student.studentId, st)}
                                className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors cursor-pointer ${
                                  isSelected
                                    ? `${activeColor} font-semibold shadow-xs`
                                    : 'text-slate-600 hover:text-slate-900 hover:bg-white'
                                }`}
                              >
                                {label}
                              </button>
                            );
                          })}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
