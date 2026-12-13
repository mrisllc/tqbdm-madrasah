import React, { useState } from 'react';
import { Plus, Trash2, Upload, CheckCircle2, AlertCircle, FileCheck2 } from 'lucide-react';
import { Language, ResultPdfSheet, StudentResultRecord } from '../../types';
import { admissionClassOptions } from '../../data/institutionalData';
import {
  calculateBmebSubjectGrade,
  evaluateResultMarks,
  EXAM_OPTIONS,
  validateDocumentUpload,
  YEAR_OPTIONS
} from '../../services/resultService';
import { getPortalModulesStrings } from '../../i18n/portalModulesStrings';
import { formatNumber } from '../../i18n/translations';

interface ResultEntryFormProps {
  lang: Language;
  onAddResult: (record: StudentResultRecord) => void;
  onAddPdfSheet: (sheet: ResultPdfSheet) => void;
}

interface SubjectMarkRow {
  id: string;
  subject: string;
  marks: number;
}

const DEFAULT_SUBJECTS: SubjectMarkRow[] = [
  { id: 's1', subject: 'কুরআন মাজীদ ও তাজবীদ', marks: 85 },
  { id: 's2', subject: 'হাদিস শরীফ', marks: 78 },
  { id: 's3', subject: 'আরবি ১ম ও ২য় পত্র', marks: 80 },
  { id: 's4', subject: 'বাংলা', marks: 75 },
  { id: 's5', subject: 'ইংরেজি', marks: 72 },
  { id: 's6', subject: 'সাধারণ গণিত', marks: 84 }
];

export const ResultEntryForm: React.FC<ResultEntryFormProps> = ({
  lang,
  onAddResult,
  onAddPdfSheet
}) => {
  const m = getPortalModulesStrings(lang);
  const [entryMode, setEntryMode] = useState<'DYNAMIC' | 'PDF'>('DYNAMIC');

  const [academicYear, setAcademicYear] = useState('2026');
  const [examName, setExamName] = useState(EXAM_OPTIONS[1].value);
  const [className, setClassName] = useState('Class 9');

  // Dynamic Marksheet states
  const [rollNo, setRollNo] = useState('1');
  const [studentName, setStudentName] = useState('');
  const [rows, setRows] = useState<SubjectMarkRow[]>(DEFAULT_SUBJECTS);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // PDF Upload states
  const [pdfTitle, setPdfTitle] = useState('');
  const [pdfFileName, setPdfFileName] = useState('');
  const [pdfFilePath, setPdfFilePath] = useState('');
  const [pdfDataUrl, setPdfDataUrl] = useState('');
  const [uploadError, setUploadError] = useState<string | null>(null);

  const liveMarksMap: Record<string, number> = {};
  for (const r of rows) {
    if (r.subject.trim()) {
      liveMarksMap[r.subject.trim()] = Math.max(0, Math.min(100, Number(r.marks) || 0));
    }
  }
  const preview = evaluateResultMarks(liveMarksMap);

  const handleDynamicSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim() || Object.keys(liveMarksMap).length === 0) return;

    const record: StudentResultRecord = {
      id: `res_${Date.now()}`,
      academicYear,
      examName,
      className,
      rollNo: Math.max(1, parseInt(rollNo, 10) || 1),
      studentName: studentName.trim(),
      marksJson: liveMarksMap,
      totalMarks: preview.totalMarks,
      gpa: preview.gpa,
      status: preview.status,
      createdAt: new Date().toISOString()
    };

    onAddResult(record);
    setStudentName('');
    setSuccessMsg(
      lang === 'bn'
        ? `রোল ${record.rollNo}-এর ফলাফল সংরক্ষিত (${record.status}, GPA ${record.gpa.toFixed(2)})`
        : `Result saved for Roll ${record.rollNo} (${record.status}, GPA ${record.gpa.toFixed(2)})`
    );
    setTimeout(() => setSuccessMsg(null), 3500);
  };

  const handlePdfChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    const res = await validateDocumentUpload(file, 'results', lang);
    if (!res.valid) {
      setUploadError(res.error || 'Upload error');
      e.target.value = '';
      setPdfFileName('');
      setPdfFilePath('');
      setPdfDataUrl('');
      return;
    }
    setPdfFileName(file.name);
    setPdfFilePath(res.filePath || '');
    setPdfDataUrl(res.dataUrl || '');
  };

  const handlePdfSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setUploadError(null);
    if (!pdfTitle.trim() || !pdfFilePath) {
      setUploadError(lang === 'bn' ? 'শিরোনাম ও বৈধ PDF/ছবি ফাইল নির্বাচন করুন।' : 'Please enter a title and select a valid PDF/image file.');
      return;
    }

    onAddPdfSheet({
      id: `rpdf_${Date.now()}`,
      academicYear,
      examName,
      className,
      title: pdfTitle.trim(),
      fileName: pdfFileName,
      filePath: pdfFilePath,
      fileDataUrl: pdfDataUrl,
      publishedDate: new Date().toISOString().split('T')[0]
    });

    setPdfTitle('');
    setPdfFileName('');
    setPdfFilePath('');
    setPdfDataUrl('');
    setSuccessMsg(lang === 'bn' ? 'পূর্ণাঙ্গ রেজাল্ট শিট সফলভাবে প্রকাশিত হয়েছে।' : 'Result sheet published successfully.');
    setTimeout(() => setSuccessMsg(null), 3500);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-5">
      {/* Mode Toggle */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        <button
          type="button"
          onClick={() => setEntryMode('DYNAMIC')}
          className={`px-4 py-2 text-xs font-bold rounded-lg border cursor-pointer ${
            entryMode === 'DYNAMIC'
              ? 'bg-[#0F5132] text-white border-[#0F5132]'
              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
          }`}
        >
          {m.adminResultModeDynamic}
        </button>
        <button
          type="button"
          onClick={() => setEntryMode('PDF')}
          className={`px-4 py-2 text-xs font-bold rounded-lg border cursor-pointer ${
            entryMode === 'PDF'
              ? 'bg-[#0F5132] text-white border-[#0F5132]'
              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
          }`}
        >
          {m.adminResultModePdf}
        </button>
      </div>

      {successMsg && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-xs font-semibold text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Common Year / Exam / Class Selectors */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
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
          <label className="block text-[11px] font-semibold text-slate-600 mb-1">{m.examNameLabel}</label>
          <select
            value={examName}
            onChange={(e) => setExamName(e.target.value)}
            className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
          >
            {EXAM_OPTIONS.map((ex) => (
              <option key={ex.value} value={ex.value}>
                {lang === 'bn' ? ex.labelBn : ex.labelEn}
              </option>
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
              <option key={c.value} value={c.value}>
                {lang === 'bn' ? c.labelBn : c.labelEn}
              </option>
            ))}
          </select>
        </div>
      </div>

      {entryMode === 'DYNAMIC' ? (
        <form onSubmit={handleDynamicSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">{m.rollNoLabel} *</label>
              <input
                type="number"
                min={1}
                required
                value={rollNo}
                onChange={(e) => setRollNo(e.target.value)}
                className="w-full px-3 py-2 text-xs font-numeric border border-slate-300 rounded-lg"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">{m.studentNameLabel}</label>
              <input
                type="text"
                required
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder={lang === 'bn' ? 'যেমন: ফাতেমা জান্নাত' : 'e.g. Fatema Jannat'}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
              />
            </div>
          </div>

          <div className="space-y-2">
            {rows.map((row, idx) => {
              const { grade, gp } = calculateBmebSubjectGrade(row.marks);
              return (
                <div key={row.id} className="grid grid-cols-12 gap-2 items-center">
                  <input
                    type="text"
                    required
                    value={row.subject}
                    onChange={(e) =>
                      setRows(rows.map((r, i) => (i === idx ? { ...r, subject: e.target.value } : r)))
                    }
                    className="col-span-6 px-3 py-1.5 text-xs border border-slate-300 rounded-lg"
                  />
                  <input
                    type="number"
                    min={0}
                    max={100}
                    required
                    value={row.marks}
                    onChange={(e) =>
                      setRows(rows.map((r, i) => (i === idx ? { ...r, marks: Number(e.target.value) } : r)))
                    }
                    className="col-span-3 px-3 py-1.5 text-xs font-numeric border border-slate-300 rounded-lg"
                  />
                  <div className="col-span-2 text-center text-xs font-numeric font-bold">
                    <span className={grade === 'F' ? 'text-rose-600' : 'text-[#0F5132]'}>
                      {grade} ({gp.toFixed(1)})
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setRows(rows.filter((_, i) => i !== idx))}
                    className="col-span-1 text-slate-400 hover:text-rose-600 flex justify-center cursor-pointer"
                    title="Remove"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setRows([...rows, { id: `s_${Date.now()}`, subject: '', marks: 70 }])}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{m.addSubjectBtn}</span>
            </button>

            <div className="flex flex-wrap items-center gap-4 text-xs font-numeric font-bold">
              <span>{m.totalMarksLabel}: {formatNumber(preview.totalMarks, lang)}</span>
              <span>GPA: {formatNumber(preview.gpa.toFixed(2), lang)}</span>
              <span className={preview.status === 'Passed' ? 'text-emerald-700' : 'text-rose-600'}>
                {preview.status === 'Passed' ? m.passedBadge : m.failedBadge}
              </span>
            </div>
          </div>

          <p className="text-[11px] text-amber-700 font-medium">{m.autoFailWarning}</p>

          <button
            type="submit"
            className="px-5 py-2.5 text-xs font-bold bg-[#D97706] hover:bg-amber-600 text-white rounded-lg shadow-xs cursor-pointer"
          >
            {m.saveResultBtn}
          </button>
        </form>
      ) : (
        <form onSubmit={handlePdfSubmit} className="space-y-4">
          {uploadError && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-xs font-semibold text-rose-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{uploadError}</span>
            </div>
          )}
          <input
            type="text"
            required
            value={pdfTitle}
            onChange={(e) => setPdfTitle(e.target.value)}
            placeholder={m.pdfTitleLabel}
            className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
          />
          <label className="p-4 border border-dashed border-slate-300 rounded-xl bg-slate-50 hover:border-[#0F5132] cursor-pointer block space-y-1">
            <span className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
              <Upload className="w-4 h-4 text-[#0F5132]" />
              <span>{m.selectPdfLabel}</span>
            </span>
            <input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={handlePdfChange} className="text-xs w-full mt-2" />
            {pdfFilePath && (
              <span className="text-[11px] text-emerald-700 font-numeric font-semibold flex items-center gap-1">
                <FileCheck2 className="w-3.5 h-3.5" /> {pdfFilePath}
              </span>
            )}
          </label>
          <button
            type="submit"
            className="px-5 py-2.5 text-xs font-bold bg-[#0F5132] hover:bg-[#14532D] text-white rounded-lg shadow-xs cursor-pointer"
          >
            {m.uploadPdfSheetBtn}
          </button>
        </form>
      )}
    </div>
  );
};
