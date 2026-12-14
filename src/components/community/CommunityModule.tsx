import React, { useState } from 'react';
import { Users, Heart, HandHeart, CheckCircle, Calendar, X } from 'lucide-react';
import { Language, DonorProject } from '../../types';
import { translations, formatNumber } from '../../i18n/translations';

interface CommunityModuleProps {
  lang: Language;
  projects: DonorProject[];
}

interface Alumna {
  id: string;
  nameBn: string;
  nameEn: string;
  graduationYear: number;
  currentProfessionBn: string;
  currentProfessionEn: string;
  memorizationCompleted: boolean;
}

export const CommunityModule: React.FC<CommunityModuleProps> = ({ lang, projects }) => {
  const t = translations[lang];
  const [activeTab, setActiveTab] = useState<'ALUMNAE' | 'DONORS' | 'VOLUNTEERS'>('ALUMNAE');
  const [volunteerModal, setVolunteerModal] = useState(false);
  const [volunteerSuccess, setVolunteerSuccess] = useState(false);
  const [reunionNoticeOpen, setReunionNoticeOpen] = useState(false);

  // Volunteer state
  const [vName, setVName] = useState('');
  const [vPhone, setVPhone] = useState('');
  const [vSkill, setVSkill] = useState('');

  const alumnaeList: Alumna[] = [
    {
      id: 'alm_1',
      nameBn: 'হাফেজা সুমাইয়া সুলতানা',
      nameEn: 'Hafeza Sumaiya Sultana',
      graduationYear: 2023,
      currentProfessionBn: 'শিক্ষিকা, দারুল উলুম মাদানীয়া',
      currentProfessionEn: 'Teacher, Darul Uloom Madaniya',
      memorizationCompleted: true
    },
    {
      id: 'alm_2',
      nameBn: 'তাসফিয়া রহমান',
      nameEn: 'Tasfia Rahman',
      graduationYear: 2024,
      currentProfessionBn: 'ইসলামি স্টাডিজ শিক্ষার্থী, ঢাকা বিশ্ববিদ্যালয়',
      currentProfessionEn: 'Islamic Studies Scholar, University of Dhaka',
      memorizationCompleted: false
    },
    {
      id: 'alm_3',
      nameBn: 'হাফেজা উম্মে কুলসুম',
      nameEn: 'Hafeza Umme Kulsum',
      graduationYear: 2022,
      currentProfessionBn: 'সহকারী মুয়াল্লিমা, টি কিউ বি এম',
      currentProfessionEn: 'Assistant Muallima, TQBM',
      memorizationCompleted: true
    }
  ];

  const handleVolunteerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setVolunteerSuccess(true);
    setTimeout(() => {
      setVolunteerSuccess(false);
      setVolunteerModal(false);
      setVName('');
      setVPhone('');
      setVSkill('');
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{t.communityTitle}</h2>
          <p className="text-xs text-slate-500 font-mono mt-0.5">
            {lang === 'bn' ? 'প্রাক্তন ছাত্রী, শুভাকাঙ্ক্ষী ও সমাজসেবা নেটওয়ার্ক' : 'Alumnae directory, benefactor projects, and volunteer council'}
          </p>
        </div>

        <button
          onClick={() => setVolunteerModal(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg shadow-xs transition-colors cursor-pointer"
        >
          <HandHeart className="w-4 h-4" />
          <span>{t.registerVolunteerBtn}</span>
        </button>
      </div>

      {/* Reunion Announcement Banner */}
      <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Calendar className="w-5 h-5 text-emerald-700 shrink-0" />
            <div className="min-w-0">
              <h4 className="text-xs sm:text-sm font-bold text-emerald-950">{t.reunionNotice}</h4>
              <p className="text-xs text-emerald-800">
                {lang === 'bn' ? 'তারিখ: ১৫ নভেম্বর ২০২৬ · মাদ্রাসা প্রাঙ্গণ' : 'Date: November 15, 2026 · Madrasah Campus'}
              </p>
            </div>
          </div>
          <button
            onClick={() => setReunionNoticeOpen((prev) => !prev)}
            className="px-3 py-1.5 text-xs font-semibold text-emerald-900 bg-white hover:bg-emerald-100 rounded-lg border border-emerald-300 shadow-xs cursor-pointer shrink-0"
          >
            {lang === 'bn' ? 'নিবন্ধন তথ্য' : 'Details'}
          </button>
        </div>
        {reunionNoticeOpen && (
          <p className="text-xs text-emerald-900 bg-white/80 border border-emerald-200 rounded-lg px-3 py-2">
            {lang === 'bn' ? 'পুনর্মিলনী নিবন্ধন শুরু হবে খুব শীঘ্রই!' : 'Reunion registration opening soon!'}
          </p>
        )}
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 gap-4">
        <button
          onClick={() => setActiveTab('ALUMNAE')}
          className={`pb-3 text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'ALUMNAE'
              ? 'text-emerald-800 border-b-2 border-emerald-600'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          {t.alumnaeTab} ({formatNumber(alumnaeList.length, lang)})
        </button>
        <button
          onClick={() => setActiveTab('DONORS')}
          className={`pb-3 text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'DONORS'
              ? 'text-emerald-800 border-b-2 border-emerald-600'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          {t.donorListTab} ({formatNumber(projects.length, lang)})
        </button>
      </div>

      {/* Tab 1: Alumnae */}
      {activeTab === 'ALUMNAE' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {alumnaeList.map((alumna) => {
            const name = lang === 'bn' ? alumna.nameBn : alumna.nameEn;
            const prof = lang === 'bn' ? alumna.currentProfessionBn : alumna.currentProfessionEn;

            return (
              <div key={alumna.id} className="p-6 bg-white border border-slate-200 rounded-xl shadow-xs space-y-3">
                <div className="flex items-start justify-between">
                  <h3 className="text-base font-bold text-slate-900">{name}</h3>
                  <span className="text-xs font-mono font-semibold px-2 py-0.5 bg-slate-100 text-slate-700 rounded">
                    {lang === 'bn' ? 'ব্যাচ ' : 'Batch '}{formatNumber(alumna.graduationYear, lang)}
                  </span>
                </div>

                <p className="text-xs text-slate-600">{prof}</p>

                {alumna.memorizationCompleted && (
                  <div className="pt-2">
                    <span className="inline-block px-2.5 py-0.5 bg-emerald-50 text-emerald-800 text-[11px] font-semibold rounded">
                      {lang === 'bn' ? '✓ আল-কুরআনের পূর্ণাঙ্গ হাফেজা' : '✓ Certified Quran Hafiza'}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Tab 2: Donors & Projects */}
      {activeTab === 'DONORS' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((proj) => {
            const title = lang === 'bn' ? proj.titleBn : proj.titleEn;
            const desc = lang === 'bn' ? proj.descriptionBn : proj.descriptionEn;

            return (
              <div key={proj.id} className="p-6 bg-white border border-slate-200 rounded-xl shadow-xs space-y-3">
                <h3 className="text-base font-bold text-slate-900">{title}</h3>
                <p className="text-xs text-slate-600">{desc}</p>
                <div className="pt-2 text-xs font-mono text-emerald-800 font-bold">
                  {t.raised} {formatNumber(proj.raisedAmount, lang)} ৳ / {formatNumber(proj.targetAmount, lang)} ৳
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Volunteer Modal */}
      {volunteerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col" role="dialog">
            <div className="flex items-center justify-between px-6 py-4 bg-emerald-900 text-white shrink-0">
              <h3 className="text-base font-semibold">{t.registerVolunteerBtn}</h3>
              <button onClick={() => setVolunteerModal(false)} className="p-1 text-emerald-200 hover:text-white rounded">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto">
              {volunteerSuccess ? (
                <div className="text-center py-6 space-y-2">
                  <CheckCircle className="w-10 h-10 text-emerald-600 mx-auto" />
                  <p className="text-sm font-bold text-slate-900">
                    {lang === 'bn' ? 'স্বেচ্ছাসেবক হিসেবে নিবন্ধন সফল হয়েছে!' : 'Volunteer registration completed!'}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleVolunteerSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      {lang === 'bn' ? 'আপনার পূর্ণ নাম *' : 'Your Full Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={vName}
                      onChange={(e) => setVName(e.target.value)}
                      placeholder={lang === 'bn' ? 'নাম' : 'Name'}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-500 focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      {lang === 'bn' ? 'মোবাইল নম্বর *' : 'Mobile Number *'}
                    </label>
                    <input
                      type="tel"
                      required
                      value={vPhone}
                      onChange={(e) => setVPhone(e.target.value)}
                      placeholder="01700-000000"
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-500 focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      {lang === 'bn' ? 'দক্ষতা / সহযোগিতার ক্ষেত্র' : 'Skills / Area of Contribution'}
                    </label>
                    <input
                      type="text"
                      value={vSkill}
                      onChange={(e) => setVSkill(e.target.value)}
                      placeholder={lang === 'bn' ? 'উদা: আইটি, ইভেন্ট পরিচালনা' : 'e.g. IT, Event Management'}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-500 focus:outline-hidden"
                    />
                  </div>

                  <div className="pt-2 flex justify-end gap-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setVolunteerModal(false)}
                      className="px-4 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg"
                    >
                      {t.closeBtn}
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg shadow-sm"
                    >
                      {lang === 'bn' ? 'নিবন্ধন নিশ্চিত করুন' : 'Confirm Registration'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
