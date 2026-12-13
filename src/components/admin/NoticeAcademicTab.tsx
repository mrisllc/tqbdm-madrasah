import React, { useState } from 'react';
import { Upload, Trash2, FileCheck2, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Language, Notice, NoticePortalCategory } from '../../types';
import { admissionClassOptions } from '../../data/institutionalData';
import { validateDocumentUpload } from '../../services/resultService';
import { getPortalModulesStrings } from '../../i18n/portalModulesStrings';

interface NoticeAcademicTabProps {
  lang: Language;
  notices: Notice[];
  onPublishNotice: (notice: Notice) => void;
  onDeleteNotice: (id: string) => void;
}

export const NoticeAcademicTab: React.FC<NoticeAcademicTabProps> = ({
  lang,
  notices,
  onPublishNotice,
  onDeleteNotice
}) => {
  const m = getPortalModulesStrings(lang);

  const [portalCategory, setPortalCategory] = useState<NoticePortalCategory>('Notice');
  const [className, setClassName] = useState('Class 8');
  const [titleBn, setTitleBn] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [description, setDescription] = useState('');
  const [isBreaking, setIsBreaking] = useState(true);
  const [fileName, setFileName] = useState('');
  const [filePath, setFilePath] = useState('');
  const [fileDataUrl, setFileDataUrl] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const isAcademicDoc = portalCategory !== 'Notice';

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    const res = await validateDocumentUpload(file, 'notices', lang);
    if (!res.valid) {
      setError(res.error || 'Upload error');
      e.target.value = '';
      setFileName('');
      setFilePath('');
      setFileDataUrl('');
      return;
    }
    setFileName(file.name);
    setFilePath(res.filePath || '');
    setFileDataUrl(res.dataUrl || '');
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleBn.trim()) return;

    const newNotice: Notice = {
      id: `not_${Date.now()}`,
      titleBn: titleBn.trim(),
      titleEn: titleEn.trim() || titleBn.trim(),
      bodyBn: description.trim() || titleBn.trim(),
      bodyEn: description.trim() || titleEn.trim() || titleBn.trim(),
      category: portalCategory === 'Exam_Routine' ? 'EXAM' : portalCategory === 'Notice' ? 'ADMIN' : 'ACADEMIC',
      portalCategory,
      className: isAcademicDoc ? className : null,
      fileName: fileName || undefined,
      filePath: filePath || undefined,
      fileDataUrl: fileDataUrl || undefined,
      isBreaking: portalCategory === 'Notice' ? isBreaking : false,
      targetAudience: 'ALL',
      publishedDate: new Date().toISOString().split('T')[0],
      authorBn: 'অফিস প্রশাসন',
      authorEn: 'Office Administration',
      isEmergency: portalCategory === 'Notice' && isBreaking
    };

    onPublishNotice(newNotice);
    setTitleBn('');
    setTitleEn('');
    setDescription('');
    setFileName('');
    setFilePath('');
    setFileDataUrl('');
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  const categoryBadge = (cat?: NoticePortalCategory) => {
    if (cat === 'Class_Routine') return m.catClassRoutine;
    if (cat === 'Exam_Routine') return m.catExamRoutine;
    if (cat === 'Syllabus') return m.catSyllabus;
    return m.catNotice;
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handlePublish} className="p-5 bg-white border border-slate-200 rounded-xl shadow-xs space-y-4">
        <h3 className="text-sm font-bold text-[#0F5132] border-b border-slate-100 pb-2">
          {m.noticeManagerTitle}
        </h3>

        {error && (
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-xs font-semibold text-rose-700 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}
        {success && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-xs font-semibold text-emerald-800 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{lang === 'bn' ? 'সফলভাবে প্রকাশিত হয়েছে।' : 'Published successfully.'}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">{m.categoryLabel}</label>
            <select
              value={portalCategory}
              onChange={(e) => setPortalCategory(e.target.value as NoticePortalCategory)}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
            >
              <option value="Notice">{m.catNotice}</option>
              <option value="Class_Routine">{m.catClassRoutine}</option>
              <option value="Exam_Routine">{m.catExamRoutine}</option>
              <option value="Syllabus">{m.catSyllabus}</option>
            </select>
          </div>

          {isAcademicDoc ? (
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
          ) : (
            <div className="flex items-end pb-2">
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isBreaking}
                  onChange={(e) => setIsBreaking(e.target.checked)}
                  className="accent-[#0F5132]"
                />
                <span>{m.breakingToggleLabel}</span>
              </label>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            required
            value={titleBn}
            onChange={(e) => setTitleBn(e.target.value)}
            placeholder={m.noticeTitleLabel}
            className="px-3 py-2 text-xs border border-slate-300 rounded-lg"
          />
          <input
            type="text"
            value={titleEn}
            onChange={(e) => setTitleEn(e.target.value)}
            placeholder={m.noticeTitleEnLabel}
            className="px-3 py-2 text-xs border border-slate-300 rounded-lg"
          />
        </div>

        <textarea
          rows={2}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder={m.descriptionLabel}
          className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
        />

        <label className="p-4 border border-dashed border-slate-300 rounded-xl bg-slate-50 hover:border-[#0F5132] cursor-pointer block space-y-1">
          <span className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
            <Upload className="w-4 h-4 text-[#0F5132]" />
            <span>{m.attachFileLabel}</span>
          </span>
          <input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={handleFileChange} className="text-xs w-full mt-2" />
          {filePath && (
            <span className="text-[11px] text-emerald-700 font-numeric font-semibold flex items-center gap-1">
              <FileCheck2 className="w-3.5 h-3.5" /> {filePath}
            </span>
          )}
        </label>

        <button
          type="submit"
          className="px-5 py-2.5 text-xs font-bold bg-[#0F5132] hover:bg-[#14532D] text-white rounded-lg cursor-pointer"
        >
          {m.publishNoticeBtn}
        </button>
      </form>

      {/* Published List */}
      <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100 overflow-hidden shadow-xs">
        {notices.map((n) => (
          <div key={n.id} className="p-4 flex items-center justify-between gap-3">
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-[11px]">
                <span className="px-2 py-0.5 rounded bg-emerald-50 text-[#0F5132] font-bold">
                  {categoryBadge(n.portalCategory)}
                </span>
                {n.className && (
                  <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-numeric font-semibold">
                    {n.className}
                  </span>
                )}
                {n.isBreaking && (
                  <span className="px-2 py-0.5 rounded bg-amber-100 text-[#D97706] font-bold">
                    {lang === 'bn' ? 'ব্রেকিং' : 'Breaking'}
                  </span>
                )}
                <span className="text-slate-400 font-numeric">{n.publishedDate}</span>
              </div>
              <p className="text-xs font-bold text-slate-900 truncate">
                {lang === 'bn' ? n.titleBn : n.titleEn}
              </p>
              {n.filePath && <p className="text-[11px] text-slate-500 font-numeric truncate">{n.filePath}</p>}
            </div>

            <button
              type="button"
              onClick={() => onDeleteNotice(n.id)}
              className="p-2 text-slate-400 hover:text-rose-600 rounded-lg cursor-pointer shrink-0"
              title="Delete"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
