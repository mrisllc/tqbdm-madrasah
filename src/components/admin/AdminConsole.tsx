import React, { useState } from 'react';
import { Shield, FileCheck, History, Search, Plus, X } from 'lucide-react';
import {
  Language,
  UserRole,
  AuditLogEntry,
  AdmissionApplication,
  AdmissionCircular,
  AdmissionStatus,
  Notice,
  SiteSettings
} from '../../types';
import { translations } from '../../i18n/translations';
import { getAdmissionStrings } from '../../i18n/admissionStrings';
import { getPortalModulesStrings } from '../../i18n/portalModulesStrings';
import { AdmissionAdminTab } from './AdmissionAdminTab';
import { NoticeAcademicTab } from './NoticeAcademicTab';
import { SiteSettingsTab } from './SiteSettingsTab';

interface AdminConsoleProps {
  lang: Language;
  activeRole: UserRole;
  auditLogs: AuditLogEntry[];
  admissionCircular: AdmissionCircular;
  admissions: AdmissionApplication[];
  onUpdateCircular: (circular: AdmissionCircular) => void;
  onUpdateAdmissionStatus: (id: string, status: AdmissionStatus, remarks?: string) => void;
  notices: Notice[];
  onPublishNotice: (notice: Notice) => void;
  onDeleteNotice: (id: string) => void;
  siteSettings: SiteSettings;
  onSaveSiteSettings: (settings: SiteSettings) => void;
  onResetSiteSettings: () => void;
}

interface CommitteeMeeting {
  id: string;
  meetingNo: string;
  date: string;
  titleBn: string;
  titleEn: string;
  agendaBn: string;
  agendaEn: string;
  resolutionsBn: string;
  resolutionsEn: string;
  attendeesCount: number;
}

export const AdminConsole: React.FC<AdminConsoleProps> = ({
  lang,
  activeRole,
  auditLogs,
  admissionCircular,
  admissions,
  onUpdateCircular,
  onUpdateAdmissionStatus,
  notices,
  onPublishNotice,
  onDeleteNotice,
  siteSettings,
  onSaveSiteSettings,
  onResetSiteSettings
}) => {
  const t = translations[lang];
  const admStr = getAdmissionStrings(lang);
  const modStr = getPortalModulesStrings(lang);
  const [activeTab, setActiveTab] = useState<'ADMISSIONS' | 'NOTICES' | 'SETTINGS' | 'MEETINGS' | 'AUDIT'>('ADMISSIONS');
  const [auditSearch, setAuditSearch] = useState('');
  const [newMeetingModal, setNewMeetingModal] = useState(false);

  const [meetings, setMeetings] = useState<CommitteeMeeting[]>([
    {
      id: 'mtg_1',
      meetingNo: 'MTG-2026-01',
      date: '2026-02-15',
      titleBn: '২০২৬ শিক্ষাবর্ষের বার্ষিক বাজেট ও হিফজ ফান্ড অনুমোদন সভা',
      titleEn: 'Annual Budget 2026 & Quran Hifz Fund Approval Meeting',
      agendaBn: '১. নতুন ক্লাসরুম নির্মাণ ব্যয় পর্যালোচনা। ২. দরিদ্র ছাত্রীদের ১০০% শিক্ষাবৃত্তি বরাদ্দ।',
      agendaEn: '1. Review construction costs for new classrooms. 2. Allocation of 100% scholarships.',
      resolutionsBn: 'সর্বসম্মতিক্রমে ৫০ জন ছাত্রীর পূর্ণকালীন হিফজ বৃত্তি এবং ১২,৪০,০০০ টাকার বাজেট অনুমোদিত হয়েছে।',
      resolutionsEn: 'Unanimously approved full scholarships for 50 girls and annual budget of BDT 1,240,000.',
      attendeesCount: 9
    },
    {
      id: 'mtg_2',
      meetingNo: 'MTG-2026-02',
      date: '2026-02-28',
      titleBn: 'সহকারী শিক্ষিকা নিয়োগ উপ-কমিটির সুপারিশ পর্যালোচনা',
      titleEn: 'Review of Teacher Recruitment Sub-Committee Recommendations',
      agendaBn: 'আরবি ও ইংরেজি বিভাগের প্রার্থীদের লিখিত ও মৌখিক পরীক্ষার ফলাফল বিশ্লেষণ।',
      agendaEn: 'Evaluation of written and oral interview marks for Arabic and English teacher positions.',
      resolutionsBn: 'মেধাতালিকায় শীর্ষ ২ জন মহিলা শিক্ষিকাকে ১লা এপ্রিল হতে নিয়োগপত্র প্রদানের সিদ্ধান্ত গৃহীত হয়েছে।',
      resolutionsEn: 'Resolved to issue formal appointment letters to the top two candidates effective April 1.',
      attendeesCount: 7
    }
  ]);

  // Meeting Form
  const [meetingTitle, setMeetingTitle] = useState('');
  const [meetingAgenda, setMeetingAgenda] = useState('');
  const [meetingResolutions, setMeetingResolutions] = useState('');

  const handleAddMeeting = (e: React.FormEvent) => {
    e.preventDefault();
    if (!meetingTitle.trim()) return;

    const newMtg: CommitteeMeeting = {
      id: `mtg_${Date.now()}`,
      meetingNo: `MTG-2026-0${meetings.length + 1}`,
      date: new Date().toISOString().split('T')[0],
      titleBn: meetingTitle,
      titleEn: meetingTitle,
      agendaBn: meetingAgenda,
      agendaEn: meetingAgenda,
      resolutionsBn: meetingResolutions,
      resolutionsEn: meetingResolutions,
      attendeesCount: 8
    };

    setMeetings([newMtg, ...meetings]);
    setNewMeetingModal(false);
    setMeetingTitle('');
    setMeetingAgenda('');
    setMeetingResolutions('');
  };

  const filteredAudit = auditLogs.filter((log) => {
    const details = lang === 'bn' ? log.detailsBn : log.detailsEn;
    return (
      details.toLowerCase().includes(auditSearch.toLowerCase()) ||
      log.actorName.toLowerCase().includes(auditSearch.toLowerCase()) ||
      log.module.toLowerCase().includes(auditSearch.toLowerCase()) ||
      log.actionType.toLowerCase().includes(auditSearch.toLowerCase())
    );
  });

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{t.adminTitle}</h2>
          <p className="text-xs text-slate-500 font-mono mt-0.5">
            {lang === 'bn' ? 'পরিচালনা কমিটির সিদ্ধান্ত ও অপরিবর্তনীয় অডিট ট্রেইল' : 'Management committee resolutions and immutable audit trails'}
          </p>
        </div>

        <button
          onClick={() => setNewMeetingModal(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg shadow-xs transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{t.newMeetingBtn}</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap border-b border-slate-200 gap-4">
        <button
          onClick={() => setActiveTab('ADMISSIONS')}
          className={`pb-3 text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'ADMISSIONS'
              ? 'text-[#0F5132] border-b-2 border-[#0F5132]'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          {admStr.adminTabLabel}
        </button>
        <button
          onClick={() => setActiveTab('NOTICES')}
          className={`pb-3 text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'NOTICES'
              ? 'text-[#0F5132] border-b-2 border-[#0F5132]'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          {lang === 'bn' ? 'নোটিশ, রুটিন ও সিলেবাস' : 'Notices, Routines & Syllabus'}
        </button>
        <button
          onClick={() => setActiveTab('SETTINGS')}
          className={`pb-3 text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'SETTINGS'
              ? 'text-[#0F5132] border-b-2 border-[#0F5132]'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          {modStr.settingsTabLabel}
        </button>
        <button
          onClick={() => setActiveTab('MEETINGS')}
          className={`pb-3 text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'MEETINGS'
              ? 'text-emerald-800 border-b-2 border-emerald-600'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          {t.committeeMeetingsTab}
        </button>
        <button
          onClick={() => setActiveTab('AUDIT')}
          className={`pb-3 text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'AUDIT'
              ? 'text-emerald-800 border-b-2 border-emerald-600'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          {t.auditLogsTab}
        </button>
      </div>

      {/* Tab 0: Online Admissions & Circular */}
      {activeTab === 'ADMISSIONS' && (
        <AdmissionAdminTab
          lang={lang}
          circular={admissionCircular}
          admissions={admissions}
          onUpdateCircular={onUpdateCircular}
          onUpdateStatus={onUpdateAdmissionStatus}
        />
      )}

      {activeTab === 'NOTICES' && (
        <NoticeAcademicTab
          lang={lang}
          notices={notices}
          onPublishNotice={onPublishNotice}
          onDeleteNotice={onDeleteNotice}
        />
      )}

      {activeTab === 'SETTINGS' && (
        <SiteSettingsTab
          lang={lang}
          settings={siteSettings}
          onSaveSettings={onSaveSiteSettings}
          onResetSettings={onResetSiteSettings}
        />
      )}

      {/* Tab 1: Meetings & Resolutions */}
      {activeTab === 'MEETINGS' && (
        <div className="space-y-4">
          {meetings.map((m) => {
            const title = lang === 'bn' ? m.titleBn : m.titleEn;
            const agenda = lang === 'bn' ? m.agendaBn : m.agendaEn;
            const res = lang === 'bn' ? m.resolutionsBn : m.resolutionsEn;

            return (
              <div key={m.id} className="p-6 bg-white border border-slate-200 rounded-xl shadow-xs space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-bold text-xs bg-slate-100 text-slate-800 px-2.5 py-1 rounded">
                      {m.meetingNo}
                    </span>
                    <h3 className="text-base font-bold text-slate-900">{title}</h3>
                  </div>
                  <span className="text-xs font-mono text-slate-500">{m.date}</span>
                </div>

                <div className="space-y-2 text-xs">
                  <div>
                    <span className="font-semibold text-slate-700">{lang === 'bn' ? 'আলোচ্যসূচি:' : 'Agenda:'}</span>
                    <p className="text-slate-600 mt-0.5">{agenda}</p>
                  </div>
                  <div className="p-3 bg-emerald-50/60 border border-emerald-200 rounded-lg">
                    <span className="font-semibold text-emerald-950">{lang === 'bn' ? 'গৃহীত সিদ্ধান্ত / রেজুলেশন:' : 'Approved Resolutions:'}</span>
                    <p className="text-emerald-900 mt-0.5">{res}</p>
                  </div>
                </div>

                <div className="text-[11px] text-slate-400 font-mono pt-1">
                  {lang === 'bn' ? `উপস্থিত সদস্য সংখ্যা: ${m.attendeesCount} জন` : `Members in Attendance: ${m.attendeesCount}`}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Tab 2: Immutable Audit Logs */}
      {activeTab === 'AUDIT' && (
        <div className="space-y-4">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={auditSearch}
              onChange={(e) => setAuditSearch(e.target.value)}
              placeholder={lang === 'bn' ? 'অডিট লগে খুঁজুন...' : 'Search audit trails...'}
              className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-500 focus:outline-hidden bg-white"
            />
          </div>

          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
            <div className="overflow-x-auto min-w-full">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold uppercase tracking-wider">
                  <tr>
                    <th className="px-4 py-3">{t.auditTimeCol}</th>
                    <th className="px-4 py-3">{t.auditActorCol}</th>
                    <th className="px-4 py-3">{t.auditModuleCol}</th>
                    <th className="px-4 py-3">{t.auditActionCol}</th>
                    <th className="px-4 py-3">{lang === 'bn' ? 'বিবরণ' : 'Details'}</th>
                    <th className="px-4 py-3 font-mono">{t.auditIpCol}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredAudit.map((log) => {
                    const details = lang === 'bn' ? log.detailsBn : log.detailsEn;

                    return (
                      <tr key={log.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="px-4 py-3 font-mono text-slate-500 whitespace-nowrap">{log.timestamp}</td>
                        <td className="px-4 py-3 font-medium text-slate-900 whitespace-nowrap">
                          {log.actorName}
                          <span className="block text-[10px] text-slate-400 font-mono">{log.actorRole}</span>
                        </td>
                        <td className="px-4 py-3 text-slate-600 whitespace-nowrap">{log.module}</td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span className="px-2 py-0.5 bg-slate-100 text-slate-800 rounded font-mono text-[11px] font-semibold">
                            {log.actionType}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-slate-700">{details}</td>
                        <td className="px-4 py-3 font-mono text-slate-400 whitespace-nowrap">{log.ipAddress}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* New Meeting Modal */}
      {newMeetingModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="w-full max-w-lg bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col" role="dialog">
            <div className="flex items-center justify-between px-6 py-4 bg-slate-900 text-white shrink-0">
              <h3 className="text-base font-semibold">{t.newMeetingBtn}</h3>
              <button onClick={() => setNewMeetingModal(false)} className="p-1 text-slate-400 hover:text-white rounded">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddMeeting} className="p-5 sm:p-6 space-y-4 overflow-y-auto">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {lang === 'bn' ? 'সভার শিরোনাম *' : 'Meeting Title *'}
                </label>
                <input
                  type="text"
                  required
                  value={meetingTitle}
                  onChange={(e) => setMeetingTitle(e.target.value)}
                  placeholder={lang === 'bn' ? 'উদা: বার্ষিক বাজেট সভা' : 'e.g. Annual Budget Meeting'}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {lang === 'bn' ? 'আলোচ্যসূচি (এজেন্ডা)' : 'Agenda'}
                </label>
                <textarea
                  rows={3}
                  value={meetingAgenda}
                  onChange={(e) => setMeetingAgenda(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {lang === 'bn' ? 'গৃহীত রেজুলেশন' : 'Adopted Resolutions'}
                </label>
                <textarea
                  rows={3}
                  value={meetingResolutions}
                  onChange={(e) => setMeetingResolutions(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-500 focus:outline-hidden"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setNewMeetingModal(false)}
                  className="px-4 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg"
                >
                  {t.closeBtn}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg shadow-sm"
                >
                  {lang === 'bn' ? 'সংরক্ষণ করুন' : 'Save Meeting Minutes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
