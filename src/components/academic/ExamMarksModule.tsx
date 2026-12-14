import React, { useState } from 'react';
import { Award, Printer, FileText, X, Trash2 } from 'lucide-react';
import { Language, Student, ExamMark, StudentResultRecord, ResultPdfSheet } from '../../types';
import { translations, formatNumber } from '../../i18n/translations';
import { getPortalModulesStrings } from '../../i18n/portalModulesStrings';
import { ResultEntryForm } from './ResultEntryForm';

interface ExamMarksModuleProps {
  lang: Language;
  students: Student[];
  marks: ExamMark[];
  publishedResults: StudentResultRecord[];
  resultPdfs: ResultPdfSheet[];
  onAddResult: (record: StudentResultRecord) => void;
  onAddPdfSheet: (sheet: ResultPdfSheet) => void;
  onDeleteResult: (id: string) => void;
}

export const ExamMarksModule: React.FC<ExamMarksModuleProps> = ({
  lang,
  students,
  marks,
  publishedResults,
  resultPdfs,
  onAddResult,
  onAddPdfSheet,
  onDeleteResult
}) => {
  const t = translations[lang];
  const m = getPortalModulesStrings(lang);
  const [selectedTerm, setSelectedTerm] = useState<'FIRST_TERM' | 'MID_TERM' | 'ANNUAL' | 'HIFZ_EVAL'>('ANNUAL');
  const [selectedStudentId, setSelectedStudentId] = useState<string>('TQBM-2026-001');
  const [reportCardOpen, setReportCardOpen] = useState(false);

  const currentStudent = students.find((s) => s.studentId === selectedStudentId) || students[0];
  const studentMarks = marks.filter(
    (m) => m.studentId === selectedStudentId && m.examTerm === selectedTerm
  );

  const totalObtained = studentMarks.reduce((acc, curr) => acc + curr.marksObtained, 0);
  const totalMax = studentMarks.reduce((acc, curr) => acc + curr.totalMarks, 0);
  const avgGpa = studentMarks.length > 0
    ? (studentMarks.reduce((acc, curr) => acc + curr.gpa, 0) / studentMarks.length).toFixed(2)
    : '5.00';

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Top Header & Term Selection */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{t.examTitle}</h2>
          <p className="text-xs text-slate-500 font-mono mt-0.5">
            {lang === 'bn' ? 'নম্বরপত্র, জিপিএ গ্রেডিং এবং প্রাতিষ্ঠানিক রিপোর্ট কার্ড' : 'Marks sheets, GPA grading, and printable progress cards'}
          </p>
        </div>

        <button
          onClick={() => setReportCardOpen(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg shadow-xs transition-colors cursor-pointer"
        >
          <FileText className="w-4 h-4" />
          <span>{t.generateReportCardBtn}</span>
        </button>
      </div>

      {/* Dynamic Marksheet & Full PDF Result Sheet Entry */}
      <ResultEntryForm
        lang={lang}
        onAddResult={onAddResult}
        onAddPdfSheet={onAddPdfSheet}
      />

      {/* Recently Published Portal Results */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
        <div className="px-4 py-3 bg-[#0F5132] text-white flex items-center justify-between text-xs font-bold">
          <span>{lang === 'bn' ? 'প্রকাশিত ফলাফল ও মার্কশিট তালিকা' : 'Published Portal Results'} ({formatNumber(publishedResults.length, lang)})</span>
          <span>{lang === 'bn' ? 'PDF শিট:' : 'PDF Sheets:'} {formatNumber(resultPdfs.length, lang)}</span>
        </div>
        <div className="divide-y divide-slate-100">
          {publishedResults.slice(0, 8).map((res) => (
            <div key={res.id} className="px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div>
                <span className="font-bold text-slate-900">{res.studentName}</span>
                <span className="text-slate-400 mx-2">·</span>
                <span className="font-numeric text-slate-600">{res.academicYear} · {res.className} · {lang === 'bn' ? 'রোল' : 'Roll'} {res.rollNo}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-numeric font-bold text-[#0F5132]">GPA {res.gpa.toFixed(2)}</span>
                <span className={`px-2 py-0.5 rounded font-bold text-[11px] ${res.status === 'Passed' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                  {res.status}
                </span>
                <button onClick={() => onDeleteResult(res.id)} className="text-slate-400 hover:text-rose-600 cursor-pointer" title="Delete">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Control Strip */}
      <div className="flex flex-wrap items-center gap-3 p-4 bg-white border border-slate-200 rounded-xl shadow-xs">
        <div className="flex items-center gap-2">
          <label className="text-xs font-medium text-slate-600">{t.selectTerm}</label>
          <select
            value={selectedTerm}
            onChange={(e) => setSelectedTerm(e.target.value as any)}
            className="px-3 py-1.5 text-xs font-semibold border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-500 focus:outline-hidden bg-white text-slate-800"
          >
            <option value="ANNUAL">{t.term_ANNUAL}</option>
            <option value="MID_TERM">{t.term_MID_TERM}</option>
            <option value="FIRST_TERM">{t.term_FIRST_TERM}</option>
            <option value="HIFZ_EVAL">{t.term_HIFZ_EVAL}</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <label className="text-xs font-medium text-slate-600">
            {lang === 'bn' ? 'ছাত্রী নির্বাচন:' : 'Select Student:'}
          </label>
          <select
            value={selectedStudentId}
            onChange={(e) => setSelectedStudentId(e.target.value)}
            className="px-3 py-1.5 text-xs font-medium border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-500 focus:outline-hidden bg-white text-slate-800"
          >
            {students.map((s) => (
              <option key={s.id} value={s.studentId}>
                {s.studentId} - {lang === 'bn' ? s.fullNameBn : s.fullNameEn} ({s.className})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Marks Spreadsheet Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
        <div className="p-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs">
            <span className="font-semibold text-slate-900">
              {lang === 'bn' ? currentStudent.fullNameBn : currentStudent.fullNameEn}
            </span>
            <span className="text-slate-400 mx-2">|</span>
            <span className="font-mono text-emerald-800 font-bold">{currentStudent.studentId}</span>
            <span className="text-slate-400 mx-2">|</span>
            <span className="text-slate-600">{currentStudent.className}</span>
          </div>

          <div className="text-xs font-mono font-bold text-emerald-800 tabular-nums">
            {t.overallGPA} {formatNumber(avgGpa, lang)}
          </div>
        </div>

        <div className="overflow-x-auto min-w-full">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3">{t.subjectCol}</th>
                <th className="px-4 py-3 text-center">{t.totalMarksCol}</th>
                <th className="px-4 py-3 text-center">{t.obtainedMarksCol}</th>
                <th className="px-4 py-3 text-center">{t.gradeCol}</th>
                <th className="px-4 py-3 text-center">{t.gpaCol}</th>
                <th className="px-4 py-3">{t.remarksCol}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {studentMarks.map((mark) => {
                const subName = lang === 'bn' ? mark.subjectNameBn : mark.subjectNameEn;
                const remarks = lang === 'bn' ? mark.teacherRemarksBn : mark.teacherRemarksEn;

                return (
                  <tr key={mark.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-4 py-3 font-medium text-slate-900 whitespace-nowrap">
                      {subName} <span className="text-slate-400 font-mono text-[11px]">({mark.subjectCode})</span>
                    </td>
                    <td className="px-4 py-3 text-center font-mono text-slate-600 tabular-nums">
                      {formatNumber(mark.totalMarks, lang)}
                    </td>
                    <td className="px-4 py-3 text-center font-mono font-bold text-emerald-800 tabular-nums">
                      {formatNumber(mark.marksObtained, lang)}
                    </td>
                    <td className="px-4 py-3 text-center font-mono font-semibold text-slate-800">
                      <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded">
                        {mark.grade}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center font-mono font-bold text-slate-900 tabular-nums">
                      {formatNumber(mark.gpa.toFixed(1), lang)}
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {remarks}
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="bg-slate-50 font-semibold text-slate-800 border-t border-slate-200">
              <tr>
                <td className="px-4 py-3">{lang === 'bn' ? 'মোট ফলাফল' : 'Cumulative Total'}</td>
                <td className="px-4 py-3 text-center font-mono tabular-nums">{formatNumber(totalMax, lang)}</td>
                <td className="px-4 py-3 text-center font-mono text-emerald-800 font-bold tabular-nums">
                  {formatNumber(totalObtained, lang)}
                </td>
                <td className="px-4 py-3 text-center font-mono text-emerald-700">A+</td>
                <td className="px-4 py-3 text-center font-mono font-bold tabular-nums">
                  {formatNumber(avgGpa, lang)}
                </td>
                <td className="px-4 py-3 text-emerald-700 font-medium">
                  {lang === 'bn' ? 'মেধাতালিকায় উত্তীর্ণ' : 'Merit List Certified'}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* Printable Report Card Modal */}
      {reportCardOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="w-full max-w-2xl bg-white rounded-xl shadow-2xl border border-slate-300 overflow-hidden max-h-[90vh] flex flex-col" role="dialog">
            {/* Modal Actions */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-6 py-3 bg-slate-900 text-white shrink-0 print:hidden">
              <h3 className="text-sm font-semibold">{t.reportCardTitle}</h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-md transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>{t.printReportCardBtn}</span>
                </button>
                <button
                  onClick={() => setReportCardOpen(false)}
                  className="p-1 text-slate-400 hover:text-white rounded"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Printable Transcript Area */}
            <div className="p-5 sm:p-8 space-y-6 bg-white text-slate-900 font-sans overflow-y-auto print:p-0">
              {/* Madrasah Header */}
              <div className="text-center space-y-1 border-b-2 border-slate-900 pb-4">
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                  {lang === 'bn' ? 'তালীমুল কুরআন বালিকা মাদ্রাসা' : "Talimul Quran Girls' Madrasa"}
                </h1>
                <p className="text-xs text-slate-600 font-medium">
                  {lang === 'bn' ? 'তেতৈয়া জলিয়া বাপের পাড়া, খুরুশকুল, কক্সবাজার সদর · স্থাপিত: ০১/০১/২০১৫' : 'Tetoiya Jalia Baper Para, Khurushkul, Cox\'s Bazar Sadar · Estd: 01/01/2015'}
                </p>
                <div className="inline-block px-3 py-1 bg-slate-100 text-slate-900 font-bold text-xs uppercase tracking-wider rounded mt-2">
                  {t.reportCardTitle} - {t[`term_${selectedTerm}` as keyof typeof t]}
                </div>
              </div>

              {/* Student Metadata Card */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-slate-50 border border-slate-200 rounded-lg text-xs">
                <div>
                  <span className="text-slate-500 block">{t.nameCol}:</span>
                  <span className="font-bold text-slate-900">
                    {lang === 'bn' ? currentStudent.fullNameBn : currentStudent.fullNameEn}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block">{t.studentIdCol}:</span>
                  <span className="font-mono font-bold text-emerald-800">{currentStudent.studentId}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">{t.classCol}:</span>
                  <span className="font-semibold text-slate-800">{currentStudent.className}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">{t.rollCol}:</span>
                  <span className="font-mono font-bold text-slate-900">{formatNumber(currentStudent.rollNumber, lang)}</span>
                </div>
              </div>

              {/* Marks breakdown */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border border-slate-300">
                  <thead className="bg-slate-100 border-b border-slate-300 font-semibold text-slate-800">
                    <tr>
                      <th className="p-2 border-r border-slate-300">{t.subjectCol}</th>
                      <th className="p-2 border-r border-slate-300 text-center">{t.totalMarksCol}</th>
                      <th className="p-2 border-r border-slate-300 text-center">{t.obtainedMarksCol}</th>
                      <th className="p-2 border-r border-slate-300 text-center">{t.gradeCol}</th>
                      <th className="p-2 text-center">{t.gpaCol}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {studentMarks.map((m) => (
                      <tr key={m.id}>
                        <td className="p-2 border-r border-slate-300 font-medium">
                          {lang === 'bn' ? m.subjectNameBn : m.subjectNameEn}
                        </td>
                        <td className="p-2 border-r border-slate-300 text-center font-mono">{formatNumber(m.totalMarks, lang)}</td>
                        <td className="p-2 border-r border-slate-300 text-center font-mono font-bold">{formatNumber(m.marksObtained, lang)}</td>
                        <td className="p-2 border-r border-slate-300 text-center font-mono">{m.grade}</td>
                        <td className="p-2 text-center font-mono font-bold">{formatNumber(m.gpa.toFixed(1), lang)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Summary and Signatures */}
              <div className="pt-6 flex flex-wrap justify-between items-end gap-4 text-xs">
                <div>
                  <p className="text-slate-500">{lang === 'bn' ? 'ফলাফল মন্তব্য:' : 'Result Assessment:'}</p>
                  <p className="font-bold text-emerald-800 text-sm">
                    {lang === 'bn' ? 'মাশাআল্লাহ, অত্যন্ত সন্তোষজনক ফলাফল।' : 'MashaAllah, Outstanding Academic Excellence.'}
                  </p>
                </div>

                <div className="text-center space-y-1">
                  <div className="w-36 border-b border-slate-900 mb-1" />
                  <p className="font-semibold text-slate-900">{t.principalSignature}</p>
                  <p className="text-[10px] text-slate-500">{lang === 'bn' ? 'তালীমুল কুরআন বালিকা মাদ্রাসা' : 'TQBM Administration'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
