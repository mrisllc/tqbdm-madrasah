import React, { useState } from 'react';
import { UserCheck, Clock, CheckCircle2, MessageSquare, Star, Plus, X } from 'lucide-react';
import { Language, Student, Grievance, GrievanceStage } from '../../types';
import { translations, formatNumber } from '../../i18n/translations';

interface GuardianPortalProps {
  lang: Language;
  linkedStudents: Student[];
  grievances: Grievance[];
  onSubmitGrievance: (grievance: Grievance) => void;
  onRateGrievance: (grievanceId: string, rating: number, comment: string) => void;
}

export const GuardianPortal: React.FC<GuardianPortalProps> = ({
  lang,
  linkedStudents,
  grievances,
  onSubmitGrievance,
  onRateGrievance
}) => {
  const t = translations[lang];
  const [activeTab, setActiveTab] = useState<'CHILDREN' | 'COMPLAINTS'>('CHILDREN');
  const [newComplaintModal, setNewComplaintModal] = useState(false);
  const [selectedStudentId, setSelectedStudentId] = useState(linkedStudents[0]?.studentId || '');
  const [category, setCategory] = useState<'ACADEMIC' | 'TRANSPORT' | 'HOSTEL' | 'DISCIPLINE' | 'FEE'>('ACADEMIC');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [feedbackModalId, setFeedbackModalId] = useState<string | null>(null);
  const [rating, setRating] = useState(5);
  const [feedbackComment, setFeedbackComment] = useState('');

  const stagesList: GrievanceStage[] = [
    'SUBMITTED',
    'REGISTERED',
    'UNDER_REVIEW',
    'STATEMENT_RECORDED',
    'DISCUSSION',
    'DECISION',
    'ACTION_ASSIGNED',
    'IN_PROGRESS',
    'RESOLVED',
    'FEEDBACK_SUBMITTED'
  ];

  const handleGrievanceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !description.trim()) return;

    const student = linkedStudents.find((s) => s.studentId === selectedStudentId) || linkedStudents[0];
    const newTrackingCode = `TQBM-CMP-2026-${String(grievances.length + 14).padStart(4, '0')}`;

    const newGrievance: Grievance = {
      id: `griv_${Date.now()}`,
      trackingCode: newTrackingCode,
      guardianId: 'usr_guardian',
      guardianNameBn: 'মোহাম্মদ আব্দুর রহমান',
      guardianNameEn: 'Mohammad Abdur Rahman',
      studentId: student.studentId,
      studentNameBn: student.fullNameBn,
      studentNameEn: student.fullNameEn,
      category: category,
      subjectBn: subject,
      subjectEn: subject,
      descriptionBn: description,
      descriptionEn: description,
      isSensitive: false,
      currentStage: 'SUBMITTED',
      submittedAt: new Date().toISOString().split('T')[0],
      assignedOfficerBn: 'মাওলানা রফিকুল ইসলাম (প্রধান শিক্ষক)',
      assignedOfficerEn: 'Maulana Rafiqul Islam (Principal)'
    };

    onSubmitGrievance(newGrievance);
    setNewComplaintModal(false);
    setSubject('');
    setDescription('');
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (feedbackModalId) {
      onRateGrievance(feedbackModalId, rating, feedbackComment);
      setFeedbackModalId(null);
      setFeedbackComment('');
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{t.guardianPortalTitle}</h2>
          <p className="text-xs text-slate-500 font-mono mt-0.5">
            {lang === 'bn' ? 'সংযুক্ত কন্যাদের একাডেমিক ও ফি পর্যবেক্ষণ এবং অভিযোগ ট্র্যাকিং' : 'Daughter records, results, fees, and grievance redressal'}
          </p>
        </div>

        <button
          onClick={() => setNewComplaintModal(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg shadow-xs transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{t.submitGrievanceBtn}</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 gap-4">
        <button
          onClick={() => setActiveTab('CHILDREN')}
          className={`pb-3 text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'CHILDREN'
              ? 'text-emerald-800 border-b-2 border-emerald-600'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          {t.linkedChildren} ({formatNumber(linkedStudents.length, lang)})
        </button>
        <button
          onClick={() => setActiveTab('COMPLAINTS')}
          className={`pb-3 text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'COMPLAINTS'
              ? 'text-emerald-800 border-b-2 border-emerald-600'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          {t.complaintsTab} ({formatNumber(grievances.length, lang)})
        </button>
      </div>

      {/* Tab 1: Linked Children Overview */}
      {activeTab === 'CHILDREN' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {linkedStudents.map((child) => {
            const name = lang === 'bn' ? child.fullNameBn : child.fullNameEn;
            const classNameDisplay = lang === 'bn' ? child.classNameBn : child.className;

            return (
              <div key={child.id} className="p-6 bg-white border border-slate-200 rounded-xl shadow-xs space-y-4">
                <div className="flex items-start justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{name}</h3>
                    <p className="text-xs font-mono text-emerald-800 font-semibold">{child.studentId}</p>
                  </div>
                  <span className="px-2.5 py-1 bg-emerald-50 text-emerald-800 rounded text-xs font-semibold">
                    {classNameDisplay} ({lang === 'bn' ? `শাখা ${child.section}` : `Sec ${child.section}`})
                  </span>
                </div>

                <div className="grid grid-cols-1 min-[360px]:grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <span className="text-slate-500 block">{t.rollCol}</span>
                    <span className="font-mono font-bold text-slate-900 text-sm">
                      {formatNumber(child.rollNumber, lang)}
                    </span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <span className="text-slate-500 block">{lang === 'bn' ? 'হাজিরা' : 'Attendance'}</span>
                    <span className="font-mono font-bold text-emerald-700 text-sm">
                      {formatNumber(98, lang)}%
                    </span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <span className="text-slate-500 block">{lang === 'bn' ? 'জিপিএ' : 'Last GPA'}</span>
                    <span className="font-mono font-bold text-slate-900 text-sm">
                      {formatNumber(5.0, lang)}
                    </span>
                  </div>
                </div>

                <div className="pt-2 text-xs text-slate-500 flex flex-wrap justify-between gap-2">
                  <span>{lang === 'bn' ? 'রক্তের গ্রুপ:' : 'Blood Group:'} <strong className="font-mono text-slate-700">{child.bloodGroup}</strong></span>
                  <span>{lang === 'bn' ? 'ভর্তি শিক্ষাবর্ষ:' : 'Admission Year:'} <strong className="font-mono text-slate-700">{formatNumber(child.admissionYear, lang)}</strong></span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Tab 2: 9-Stage Grievance Workflow */}
      {activeTab === 'COMPLAINTS' && (
        <div className="space-y-6">
          {grievances.map((griv) => {
            const subjectText = lang === 'bn' ? griv.subjectBn : griv.subjectEn;
            const descText = lang === 'bn' ? griv.descriptionBn : griv.descriptionEn;
            const officer = lang === 'bn' ? griv.assignedOfficerBn : griv.assignedOfficerEn;
            const actionNote = lang === 'bn' ? griv.actionNoteBn : griv.actionNoteEn;
            const feedbackCommentText = lang === 'bn' ? griv.feedbackCommentBn : griv.feedbackCommentEn;

            const currentIdx = stagesList.indexOf(griv.currentStage);

            return (
              <div key={griv.id} className="p-6 bg-white border border-slate-200 rounded-xl shadow-xs space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-xs text-emerald-800">{griv.trackingCode}</span>
                      <span className="text-xs px-2 py-0.5 bg-slate-100 text-slate-700 rounded font-medium">
                        {griv.category}
                      </span>
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 mt-1">{subjectText}</h3>
                  </div>

                  <span className="text-xs font-mono text-slate-500">
                    {t.submittedDateCol} {griv.submittedAt}
                  </span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">{descText}</p>

                {/* 9-Stage Stepper Progress Display */}
                <div className="space-y-2 pt-2">
                  <h4 className="text-xs font-semibold text-slate-700">
                    {lang === 'bn' ? 'অভিযোগ নিষ্পত্তির ৯-স্তরীয় পর্যায় ক্রম:' : '9-Stage Resolution Progress:'}
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
                    {stagesList.slice(0, 9).map((stage, idx) => {
                      const isCompleted = idx <= currentIdx;
                      const isCurrent = idx === currentIdx;

                      return (
                        <div
                          key={stage}
                          className={`p-2 rounded border text-[10px] transition-colors ${
                            isCurrent
                              ? 'bg-emerald-600 text-white font-bold border-emerald-700'
                              : isCompleted
                              ? 'bg-emerald-50 text-emerald-900 border-emerald-200 font-medium'
                              : 'bg-slate-50 text-slate-400 border-slate-200'
                          }`}
                        >
                          <div className="truncate">{t[`stage_${stage}` as keyof typeof t] || stage}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Assigned Officer & Action Note */}
                {actionNote && (
                  <div className="p-3 bg-emerald-50/70 border border-emerald-200 rounded-lg text-xs space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-1 text-emerald-950 font-semibold">
                      <span>{t.assignedOfficerCol}: {officer}</span>
                      {griv.deadline && <span className="font-mono font-normal">{lang === 'bn' ? 'মেয়াদ:' : 'Deadline:'} {griv.deadline}</span>}
                    </div>
                    <p className="text-emerald-900">{actionNote}</p>
                  </div>
                )}

                {/* Guardian Feedback Section */}
                <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                  {griv.guardianRating ? (
                    <div className="flex items-center gap-2">
                      <span className="text-slate-600 font-medium">{lang === 'bn' ? 'অভিভাবকের রেটিং:' : 'Your Rating:'}</span>
                      <div className="flex text-amber-500">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${i < (griv.guardianRating || 0) ? 'fill-amber-400' : 'text-slate-300'}`}
                          />
                        ))}
                      </div>
                      {feedbackCommentText && <span className="text-slate-500 italic">"{feedbackCommentText}"</span>}
                    </div>
                  ) : griv.currentStage === 'RESOLVED' ? (
                    <button
                      onClick={() => setFeedbackModalId(griv.id)}
                      className="px-3 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg cursor-pointer"
                    >
                      {lang === 'bn' ? 'সমাধান সম্পর্কে আপনার মতামত ও রেটিং দিন' : 'Rate Redressal & Submit Feedback'}
                    </button>
                  ) : (
                    <span className="text-slate-400 text-[11px] font-mono">
                      {lang === 'bn' ? 'কার্যক্রম চলমান...' : 'Resolution in progress...'}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* New Grievance Modal */}
      {newComplaintModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="w-full max-w-lg bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col" role="dialog">
            <div className="flex items-center justify-between px-6 py-4 bg-emerald-900 text-white shrink-0">
              <h3 className="text-base font-semibold">{t.submitGrievanceBtn}</h3>
              <button onClick={() => setNewComplaintModal(false)} className="p-1 text-emerald-200 hover:text-white rounded">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleGrievanceSubmit} className="p-5 sm:p-6 space-y-4 overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    {lang === 'bn' ? 'কন্যা / ছাত্রী নির্বাচন' : 'Select Student'}
                  </label>
                  <select
                    value={selectedStudentId}
                    onChange={(e) => setSelectedStudentId(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-500 focus:outline-hidden"
                  >
                    {linkedStudents.map((s) => (
                      <option key={s.id} value={s.studentId}>
                        {lang === 'bn' ? s.fullNameBn : s.fullNameEn} ({s.className})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">{t.categoryCol}</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-500 focus:outline-hidden"
                  >
                    <option value="ACADEMIC">{lang === 'bn' ? 'শিক্ষা ও পাঠ্যক্রম' : 'Academic'}</option>
                    <option value="TRANSPORT">{lang === 'bn' ? 'মাদ্রাসা পরিবহন' : 'Transport'}</option>
                    <option value="HOSTEL">{lang === 'bn' ? 'আবাসিক হোস্টেল' : 'Hostel'}</option>
                    <option value="DISCIPLINE">{lang === 'bn' ? 'শৃঙ্খলা ও আচরণ' : 'Discipline'}</option>
                    <option value="FEE">{lang === 'bn' ? 'ফি ও হিসাব' : 'Fees & Accounts'}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {lang === 'bn' ? 'অভিযোগের শিরোনাম *' : 'Subject *'}
                </label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={lang === 'bn' ? 'সংক্ষিপ্ত শিরোনাম...' : 'Brief summary...'}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {lang === 'bn' ? 'বিস্তারিত বিবরণ *' : 'Detailed Description *'}
                </label>
                <textarea
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={lang === 'bn' ? 'অভিযোগ বা সমস্যার বিস্তারিত...' : 'Explain the issue in detail...'}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-500 focus:outline-hidden"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setNewComplaintModal(false)}
                  className="px-4 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg"
                >
                  {t.closeBtn}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg shadow-sm"
                >
                  {lang === 'bn' ? 'দাখিল করুন' : 'Submit Grievance'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Rating & Feedback Modal */}
      {feedbackModalId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="w-full max-w-sm bg-white rounded-xl shadow-2xl border border-slate-200 p-5 sm:p-6 space-y-4 max-h-[90vh] overflow-y-auto" role="dialog">
            <h3 className="text-base font-bold text-slate-900">
              {lang === 'bn' ? 'সমাধানের মান মূল্যায়ন করুন' : 'Rate Resolution Quality'}
            </h3>

            <div className="flex justify-center gap-2 py-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="p-1 hover:scale-110 transition-transform cursor-pointer"
                >
                  <Star
                    className={`w-6 h-6 ${star <= rating ? 'text-amber-400 fill-amber-400' : 'text-slate-300'}`}
                  />
                </button>
              ))}
            </div>

            <textarea
              rows={3}
              value={feedbackComment}
              onChange={(e) => setFeedbackComment(e.target.value)}
              placeholder={lang === 'bn' ? 'আপনার মন্তব্য লিখুন...' : 'Write comments...'}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-500 focus:outline-hidden"
            />

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setFeedbackModalId(null)}
                className="px-3 py-1.5 text-xs font-medium text-slate-600 bg-slate-100 rounded-lg"
              >
                {t.closeBtn}
              </button>
              <button
                onClick={handleFeedbackSubmit}
                className="px-3 py-1.5 text-xs font-semibold text-white bg-emerald-700 rounded-lg"
              >
                {lang === 'bn' ? 'জমা দিন' : 'Submit'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
