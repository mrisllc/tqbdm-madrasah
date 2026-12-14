import React, { useState } from 'react';
import { Printer, FileDown, Search, CheckCircle2, XCircle } from 'lucide-react';
import { Language, ResultPdfSheet, SiteSettings, StudentResultRecord } from '../../types';
import { admissionClassOptions } from '../../data/institutionalData';
import { calculateBmebSubjectGrade, EXAM_OPTIONS, YEAR_OPTIONS } from '../../services/resultService';
import { getPortalModulesStrings } from '../../i18n/portalModulesStrings';
import { formatNumber, translations } from '../../i18n/translations';

interface ResultPortalViewProps {
  lang: Language;
  results: StudentResultRecord[];
  resultPdfs: ResultPdfSheet[];
  siteSettings: SiteSettings;
}

export const ResultPortalView: React.FC<ResultPortalViewProps> = ({
  lang,
  results,
  resultPdfs,
  siteSettings
}) => {
  const m = getPortalModulesStrings(lang);
  const t = translations[lang];

  const [academicYear, setAcademicYear] = useState('2026');
  const [className, setClassName] = useState('Class 8');
  const [examName, setExamName] = useState(EXAM_OPTIONS[1].value);
  const [rollInput, setRollInput] = useState('1');

  const [query, setQuery] = useState({
    academicYear: '2026',
    className: 'Class 8',
    examName: EXAM_OPTIONS[1].value,
    rollNo: 1
  });

  const matched = results.find(
    (r) =>
      r.academicYear === query.academicYear &&
      r.className === query.className &&
      r.examName === query.examName &&
      r.rollNo === query.rollNo
  );

  const matchingPdfs = resultPdfs.filter(
    (p) => p.academicYear === query.academicYear && p.examName === query.examName
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setQuery({
      academicYear,
      className,
      examName,
      rollNo: Math.max(1, parseInt(rollInput, 10) || 1)
    });
  };

  const handleQuickFill = (yr: string, cls: string, ex: string, roll: number) => {
    setAcademicYear(yr);
    setClassName(cls);
    setExamName(ex);
    setRollInput(String(roll));
    setQuery({ academicYear: yr, className: cls, examName: ex, rollNo: roll });
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="border-b border-slate-200 pb-4 print:hidden">
          <h2 className="text-xl sm:text-2xl font-bold text-[#0F5132]">{m.resultPortalTitle}</h2>
          <p className="text-xs text-slate-600 mt-1">{m.resultPortalSub}</p>
        </div>

        {/* Search Form */}
        <form
          onSubmit={handleSearch}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 p-4 bg-slate-50 border border-slate-200 rounded-xl print:hidden"
        >
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">{m.academicYearLabel}</label>
            <select
              value={academicYear}
              onChange={(e) => setAcademicYear(e.target.value)}
              className="w-full px-3 py-2 text-xs font-numeric border border-slate-300 rounded-lg bg-white"
            >
              {YEAR_OPTIONS.map((yr) => (
                <option key={yr} value={yr}>{formatNumber(yr, lang)}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">{m.classNameLabel}</label>
            <select
              value={className}
              onChange={(e) => setClassName(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
            >
              {admissionClassOptions.map((c) => (
                <option key={c.value} value={c.value}>{lang === 'bn' ? c.labelBn : c.labelEn}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">{m.examNameLabel}</label>
            <select
              value={examName}
              onChange={(e) => setExamName(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
            >
              {EXAM_OPTIONS.map((ex) => (
                <option key={ex.value} value={ex.value}>{lang === 'bn' ? ex.labelBn : ex.labelEn}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">{m.rollNoLabel}</label>
            <input
              type="number"
              min={1}
              required
              value={rollInput}
              onChange={(e) => setRollInput(e.target.value)}
              placeholder={m.rollPlaceholder}
              className="w-full px-3 py-2 text-xs font-numeric border border-slate-300 rounded-lg bg-white"
            />
          </div>
          <div className="flex items-end">
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-bold bg-[#D97706] hover:bg-amber-600 text-white rounded-lg cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              <span>{m.searchResultBtn}</span>
            </button>
          </div>
        </form>

        {/* Quick Demo Presets */}
        <div className="flex flex-wrap items-center gap-2 text-[11px] print:hidden">
          <span className="text-slate-500 font-semibold">{lang === 'bn' ? 'দ্রুত নমুনা:' : 'Quick Demo:'}</span>
          <button
            type="button"
            onClick={() => handleQuickFill('2026', 'Class 8', 'বার্ষিক পরীক্ষা', 1)}
            className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-[#0F5132] font-semibold rounded border border-emerald-200 cursor-pointer"
          >
            {lang === 'bn' ? 'অষ্টম · রোল ১ (Passed)' : 'Class 8 · Roll 1 (Passed)'}
          </button>
          <button
            type="button"
            onClick={() => handleQuickFill('2026', 'Class 9', 'বার্ষিক পরীক্ষা', 2)}
            className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-[#0F5132] font-semibold rounded border border-emerald-200 cursor-pointer"
          >
            {lang === 'bn' ? 'নবম · রোল ২ (Passed)' : 'Class 9 · Roll 2 (Passed)'}
          </button>
          <button
            type="button"
            onClick={() => handleQuickFill('2026', 'Class 9', 'বার্ষিক পরীক্ষা', 5)}
            className="px-2.5 py-1 bg-rose-50 hover:bg-rose-100 text-rose-700 font-semibold rounded border border-rose-200 cursor-pointer"
          >
            {lang === 'bn' ? 'নবম · রোল ৫ (Failed)' : 'Class 9 · Roll 5 (Failed)'}
          </button>
        </div>

        {/* Marksheet Display */}
        {matched ? (
          <div className="border-2 border-[#0F5132] rounded-xl p-5 sm:p-6 space-y-5 bg-white">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div className="space-y-1">
                <p className="text-xs font-bold text-[#0F5132]">
                  {lang === 'bn' ? siteSettings.madrasahNameBn : siteSettings.madrasahNameEn}
                </p>
                <h3 className="text-lg font-bold text-slate-900">{matched.studentName}</h3>
                <p className="text-xs text-slate-600 font-numeric">
                  {matched.className} · {m.rollNoLabel}: {formatNumber(matched.rollNo, lang)} · {matched.examName} ({formatNumber(matched.academicYear, lang)})
                </p>
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-[#0F5132] hover:bg-[#14532D] text-white rounded-lg cursor-pointer print:hidden"
              >
                <Printer className="w-4 h-4" />
                <span>{m.printMarksheetLabel}</span>
              </button>
            </div>

            {/* Summary Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 bg-slate-50 border border-slate-200 rounded-lg text-xs">
              <div>
                <span className="text-slate-500 block">{m.totalMarksLabel}</span>
                <span className="text-base font-numeric font-bold text-slate-900">
                  {formatNumber(matched.totalMarks, lang)}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block">{m.gpaLabel}</span>
                <span className="text-base font-numeric font-bold text-[#0F5132]">
                  {formatNumber(matched.gpa.toFixed(2), lang)}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block">{m.statusLabel}</span>
                <span
                  className={`inline-flex items-center gap-1 text-sm font-bold ${
                    matched.status === 'Passed' ? 'text-emerald-700' : 'text-rose-700'
                  }`}
                >
                  {matched.status === 'Passed' ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : (
                    <XCircle className="w-4 h-4" />
                  )}
                  <span>{matched.status === 'Passed' ? m.passedBadge : m.failedBadge}</span>
                </span>
              </div>
            </div>

            {/* Subject Marks Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border border-slate-200">
                <thead className="bg-[#0F5132] text-white">
                  <tr>
                    <th className="px-3 py-2.5">{m.subjectCol}</th>
                    <th className="px-3 py-2.5 text-center">{m.marksCol}</th>
                    <th className="px-3 py-2.5 text-center">{m.gradeCol}</th>
                    <th className="px-3 py-2.5 text-center">{m.gpCol}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {Object.entries(matched.marksJson).map(([subj, score]) => {
                    const { grade, gp } = calculateBmebSubjectGrade(score);
                    return (
                      <tr key={subj} className="hover:bg-slate-50">
                        <td className="px-3 py-2.5 font-semibold text-slate-900">{subj}</td>
                        <td className="px-3 py-2.5 text-center font-numeric font-bold">
                          {formatNumber(score, lang)}
                        </td>
                        <td
                          className={`px-3 py-2.5 text-center font-numeric font-bold ${
                            grade === 'F' ? 'text-rose-600' : 'text-[#0F5132]'
                          }`}
                        >
                          {grade}
                        </td>
                        <td className="px-3 py-2.5 text-center font-numeric">
                          {formatNumber(gp.toFixed(2), lang)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="pt-4 flex flex-wrap justify-between items-end gap-4 text-xs text-slate-600">
              <span>{lang === 'bn' ? siteSettings.addressBn : siteSettings.addressEn}</span>
              <div className="text-center">
                <div className="w-32 border-b border-slate-400 mb-1" />
                <span className="font-semibold text-slate-800">{t.principalSignature}</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg text-xs font-semibold text-amber-900">
            {m.noResultFoundMsg}
          </div>
        )}
      </div>

      {/* Published Full Class Result PDFs */}
      {matchingPdfs.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-3 print:hidden">
          <h3 className="text-base font-bold text-[#0F5132]">{m.pdfSheetsHeading}</h3>
          <div className="divide-y divide-slate-100">
            {matchingPdfs.map((sheet) => (
              <div key={sheet.id} className="py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div>
                  <p className="font-bold text-slate-900">{sheet.title}</p>
                  <p className="text-slate-500 font-numeric">
                    {sheet.className} · {sheet.publishedDate} · {sheet.filePath}
                  </p>
                </div>
                {sheet.fileDataUrl ? (
                  <a
                    href={sheet.fileDataUrl}
                    download={sheet.fileName}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 font-semibold bg-emerald-50 text-[#0F5132] border border-emerald-200 rounded-lg"
                  >
                    <FileDown className="w-3.5 h-3.5" />
                    <span>{m.downloadFileBtn}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 font-semibold bg-emerald-50 text-[#0F5132] border border-emerald-200 rounded-lg cursor-pointer"
                  >
                    <FileDown className="w-3.5 h-3.5" />
                    <span>{m.downloadFileBtn}</span>
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
