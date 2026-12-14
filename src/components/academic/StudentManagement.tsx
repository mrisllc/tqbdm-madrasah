import React, { useState } from 'react';
import { Search, UserPlus, ArrowUpCircle, Filter, Check, X } from 'lucide-react';
import { Language, Student, DepartmentCode } from '../../types';
import { translations, formatNumber } from '../../i18n/translations';

interface StudentManagementProps {
  lang: Language;
  students: Student[];
  onAddStudent: (student: Student) => void;
  onPromoteStudent: (studentId: string) => void;
}

export const StudentManagement: React.FC<StudentManagementProps> = ({
  lang,
  students,
  onAddStudent,
  onPromoteStudent
}) => {
  const t = translations[lang];
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState<string>('ALL');
  const [newStudentModalOpen, setNewStudentModalOpen] = useState(false);
  const [promotedSuccessId, setPromotedSuccessId] = useState<string | null>(null);

  // Form states
  const [nameBn, setNameBn] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [deptCode, setDeptCode] = useState<DepartmentCode>('SECONDARY');
  const [className, setClassName] = useState('Class 8');
  const [section, setSection] = useState('A');
  const [guardianNameBn, setGuardianNameBn] = useState('');
  const [guardianNameEn, setGuardianNameEn] = useState('');
  const [guardianPhone, setGuardianPhone] = useState('');
  const [bloodGroup, setBloodGroup] = useState('A+');

  const filteredStudents = students.filter((s) => {
    const matchesSearch =
      s.fullNameBn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.fullNameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.studentId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      String(s.rollNumber).includes(searchQuery);

    const matchesDept = selectedDept === 'ALL' || s.departmentCode === selectedDept;
    return matchesSearch && matchesDept;
  });

  const handleCreateStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameBn.trim() || !nameEn.trim()) return;

    const newId = `TQBM-2026-${String(students.length + 1).padStart(3, '0')}`;
    const newStudent: Student = {
      id: `stu_${Date.now()}`,
      studentId: newId,
      fullNameBn: nameBn,
      fullNameEn: nameEn,
      departmentCode: deptCode,
      className: className,
      classNameBn: deptCode === 'NOORANI' ? 'তৃতীয় শ্রেণি' : deptCode === 'IBTEDA_I' ? 'পঞ্চম শ্রেণি' : 'অষ্টম শ্রেণি',
      section: section,
      rollNumber: students.length + 1,
      dob: '2014-01-01',
      bloodGroup: bloodGroup,
      guardianNameBn: guardianNameBn || 'অভিভাবক',
      guardianNameEn: guardianNameEn || 'Guardian',
      guardianPhone: guardianPhone || '01700-000000',
      guardianId: 'usr_g_new',
      addressBn: 'ঢাকা',
      addressEn: 'Dhaka',
      admissionYear: 2026,
      status: 'ACTIVE'
    };

    onAddStudent(newStudent);
    setNewStudentModalOpen(false);
    setNameBn('');
    setNameEn('');
    setGuardianNameBn('');
    setGuardianNameEn('');
    setGuardianPhone('');
  };

  const handlePromote = (studentId: string) => {
    onPromoteStudent(studentId);
    setPromotedSuccessId(studentId);
    setTimeout(() => {
      setPromotedSuccessId(null);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Top action & Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{t.studentMgmtTitle}</h2>
          <p className="text-xs text-slate-500 font-mono mt-0.5">
            {lang === 'bn' 
              ? `মোট তালিকাভুক্ত ছাত্রী: ${formatNumber(students.length, 'bn')} জন`
              : `Total Enrolled: ${students.length} students`}
          </p>
        </div>

        <button
          onClick={() => setNewStudentModalOpen(true)}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg shadow-xs transition-colors cursor-pointer"
        >
          <UserPlus className="w-4 h-4" />
          <span>{t.addNewStudentBtn}</span>
        </button>
      </div>

      {/* Filter and Search controls */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.studentSearchPlaceholder}
            className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-500 focus:outline-hidden bg-white"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400 shrink-0" />
          <select
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            className="px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-500 focus:outline-hidden bg-white text-slate-700"
          >
            <option value="ALL">{t.allDepartments}</option>
            <option value="NOORANI">{t.dept_NOORANI}</option>
            <option value="IBTEDA_I">{t.dept_IBTEDA_I}</option>
            <option value="SECONDARY">{t.dept_SECONDARY}</option>
          </select>
        </div>
      </div>

      {/* Responsive Data Grid */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto min-w-full">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3 font-mono">{t.studentIdCol}</th>
                <th className="px-4 py-3">{t.nameCol}</th>
                <th className="px-4 py-3">{t.classCol}</th>
                <th className="px-4 py-3 text-center">{t.rollCol}</th>
                <th className="px-4 py-3">{t.guardianCol}</th>
                <th className="px-4 py-3 text-center">{t.statusCol}</th>
                <th className="px-4 py-3 text-right">{t.actionsCol}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-slate-400 text-xs">
                    {lang === 'bn' ? 'কোনো ছাত্রী পাওয়া যায়নি' : 'No students found matching your criteria.'}
                  </td>
                </tr>
              ) : (
                filteredStudents.map((student) => {
                  const name = lang === 'bn' ? student.fullNameBn : student.fullNameEn;
                  const guardianName = lang === 'bn' ? student.guardianNameBn : student.guardianNameEn;
                  const classNameDisplay = lang === 'bn' ? student.classNameBn : student.className;
                  const isRecentlyPromoted = promotedSuccessId === student.id;

                  return (
                    <tr key={student.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-4 py-3 font-mono font-semibold text-emerald-800 whitespace-nowrap">
                        {student.studentId}
                      </td>
                      <td className="px-4 py-3 font-medium text-slate-900 whitespace-nowrap">
                        {name}
                      </td>
                      <td className="px-4 py-3 text-slate-600 whitespace-nowrap">
                        {classNameDisplay} ({lang === 'bn' ? `শাখা ${student.section}` : `Sec ${student.section}`})
                      </td>
                      <td className="px-4 py-3 text-center font-mono font-bold text-slate-800 tabular-nums">
                        {formatNumber(student.rollNumber, lang)}
                      </td>
                      <td className="px-4 py-3 text-slate-600 whitespace-nowrap">
                        <div>{guardianName}</div>
                        <div className="text-[11px] font-mono text-slate-400">{student.guardianPhone}</div>
                      </td>
                      <td className="px-4 py-3 text-center whitespace-nowrap">
                        <span className={`inline-block px-2 py-0.5 rounded text-[11px] font-semibold ${
                          student.status === 'ACTIVE'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-blue-50 text-blue-700'
                        }`}>
                          {t[`status_${student.status}` as keyof typeof t] || student.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        {isRecentlyPromoted ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                            <Check className="w-3.5 h-3.5" />
                            <span>{lang === 'bn' ? 'উত্তীর্ণ!' : 'Promoted!'}</span>
                          </span>
                        ) : (
                          <button
                            onClick={() => handlePromote(student.id)}
                            title={t.promoteStudentBtn}
                            className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded transition-colors cursor-pointer"
                          >
                            <ArrowUpCircle className="w-3.5 h-3.5 text-emerald-600" />
                            <span>{t.promoteStudentBtn}</span>
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* New Student Registration Modal */}
      {newStudentModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="w-full max-w-lg bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col" role="dialog">
            <div className="flex items-center justify-between px-6 py-4 bg-slate-900 text-white shrink-0">
              <h3 className="text-base font-semibold text-white">{t.addNewStudentBtn}</h3>
              <button
                onClick={() => setNewStudentModalOpen(false)}
                className="p-1 text-slate-400 hover:text-white rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateStudent} className="p-5 sm:p-6 space-y-4 overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    {lang === 'bn' ? 'বাংলায় পূর্ণ নাম *' : 'Full Name (Bengali) *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={nameBn}
                    onChange={(e) => setNameBn(e.target.value)}
                    placeholder={lang === 'bn' ? 'মারিয়াম আক্তার' : 'Mariam Akter'}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-500 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    {lang === 'bn' ? 'ইংরেজিতে পূর্ণ নাম *' : 'Full Name (English) *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={nameEn}
                    onChange={(e) => setNameEn(e.target.value)}
                    placeholder="Mariam Akter"
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-500 focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">{t.targetDept}</label>
                  <select
                    value={deptCode}
                    onChange={(e) => setDeptCode(e.target.value as any)}
                    className="w-full px-2 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-500 focus:outline-hidden"
                  >
                    <option value="NOORANI">Noorani</option>
                    <option value="IBTEDA_I">Ibteda'i</option>
                    <option value="SECONDARY">Secondary</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">{t.targetClass}</label>
                  <input
                    type="text"
                    value={className}
                    onChange={(e) => setClassName(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-500 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    {lang === 'bn' ? 'শাখা' : 'Section'}
                  </label>
                  <input
                    type="text"
                    value={section}
                    onChange={(e) => setSection(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-500 focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">{t.guardianName}</label>
                  <input
                    type="text"
                    value={lang === 'bn' ? guardianNameBn : guardianNameEn}
                    onChange={(e) => {
                      if (lang === 'bn') {
                        setGuardianNameBn(e.target.value);
                        setGuardianNameEn(e.target.value);
                      } else {
                        setGuardianNameEn(e.target.value);
                        setGuardianNameBn(e.target.value);
                      }
                    }}
                    placeholder={lang === 'bn' ? 'অভিভাবক' : 'Guardian Name'}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-500 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">{t.guardianPhone}</label>
                  <input
                    type="tel"
                    value={guardianPhone}
                    onChange={(e) => setGuardianPhone(e.target.value)}
                    placeholder="01700-000000"
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-500 focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setNewStudentModalOpen(false)}
                  className="px-4 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg"
                >
                  {t.closeBtn}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg shadow-sm"
                >
                  {lang === 'bn' ? 'সংরক্ষণ করুন' : 'Save Record'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
