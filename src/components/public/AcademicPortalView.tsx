import React, { useState } from 'react';
import { FileDown, CalendarClock, BookOpen } from 'lucide-react';
import { Department, Language, Notice } from '../../types';
import { admissionClassOptions, classRoutineSlots } from '../../data/institutionalData';
import { getPortalStrings } from '../../i18n/portalStrings';
import { getPortalModulesStrings } from '../../i18n/portalModulesStrings';
import { translations } from '../../i18n/translations';

interface AcademicPortalViewProps {
  lang: Language;
  departments: Department[];
  notices: Notice[];
  onSelectNotice: (notice: Notice) => void;
  onOpenAdmission: () => void;
}

export const AcademicPortalView: React.FC<AcademicPortalViewProps> = ({
  lang,
  departments,
  notices,
  onSelectNotice,
  onOpenAdmission
}) => {
  const p = getPortalStrings(lang);
  const m = getPortalModulesStrings(lang);
  const t = translations[lang];

  const [selectedClass, setSelectedClass] = useState<string>('ALL');

  const academicDocs = notices.filter(
    (n) =>
      n.portalCategory === 'Class_Routine' ||
      n.portalCategory === 'Exam_Routine' ||
      n.portalCategory === 'Syllabus'
  );

  const filteredDocs = academicDocs.filter(
    (doc) => selectedClass === 'ALL' || doc.className === selectedClass
  );

  const badgeLabel = (cat?: Notice['portalCategory']) => {
    if (cat === 'Class_Routine') return m.catClassRoutine;
    if (cat === 'Exam_Routine') return m.catExamRoutine;
    return m.catSyllabus;
  };

  return (
    <div className="space-y-6">
      {/* Divisions */}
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

      {/* Published Class Routines, Exam Routines & Syllabi (From Notice & Academic System) */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-3">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#0F5132]" />
            <h3 className="text-lg font-bold text-[#0F5132]">{m.academicDocsTitle}</h3>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-600">{m.filterByClassLabel}</span>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="px-3 py-1.5 text-xs border border-slate-300 rounded-lg bg-white"
            >
              <option value="ALL">{m.allClassesLabel}</option>
              {admissionClassOptions.map((c) => (
                <option key={c.value} value={c.value}>{lang === 'bn' ? c.labelBn : c.labelEn}</option>
              ))}
            </select>
          </div>
        </div>

        {filteredDocs.length === 0 ? (
          <p className="text-xs text-slate-500 p-4 bg-slate-50 border border-slate-200 rounded-lg">
            {m.noDocsMsg}
          </p>
        ) : (
          <div className="divide-y divide-slate-200">
            {filteredDocs.map((doc) => (
              <div key={doc.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    <span className="px-2 py-0.5 bg-emerald-50 text-[#0F5132] font-bold rounded border border-emerald-200">
                      {badgeLabel(doc.portalCategory)}
                    </span>
                    {doc.className && (
                      <span className="px-2 py-0.5 bg-amber-50 text-[#D97706] font-numeric font-bold rounded border border-amber-200">
                        {doc.className}
                      </span>
                    )}
                    <span className="text-slate-400 font-numeric">{doc.publishedDate}</span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900">
                    {lang === 'bn' ? doc.titleBn : doc.titleEn}
                  </h4>
                  <p className="text-xs text-slate-600">{lang === 'bn' ? doc.bodyBn : doc.bodyEn}</p>
                </div>

                {doc.fileDataUrl ? (
                  <a
                    href={doc.fileDataUrl}
                    download={doc.fileName || 'academic-document.pdf'}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#0F5132] bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg shrink-0"
                  >
                    <FileDown className="w-3.5 h-3.5" />
                    <span>{m.downloadFileBtn}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onSelectNotice(doc)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#0F5132] bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg shrink-0 cursor-pointer"
                  >
                    <FileDown className="w-3.5 h-3.5" />
                    <span>{m.downloadFileBtn}</span>
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Daily Routine Sample Table */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
          <CalendarClock className="w-5 h-5 text-[#0F5132]" />
          <h3 className="text-lg font-bold text-[#0F5132]">
            {p.quickRoutineTitle} — {lang === 'bn' ? 'অষ্টম শ্রেণি (দাখিল)' : 'Class 8 (Dakhil)'}
          </h3>
        </div>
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
};
