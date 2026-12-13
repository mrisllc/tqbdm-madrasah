import { Notice } from '../types';
import { mockNotices } from '../data/mockData';
import { loadState, saveState } from './storageService';

const NOTICES_KEY = 'tqbm_v2_notices';

export const SEED_PORTAL_NOTICES: Notice[] = [
  ...mockNotices.map((n, idx) => ({
    ...n,
    portalCategory: 'Notice' as const,
    className: null,
    isBreaking: idx < 3 || Boolean(n.isEmergency),
    filePath: `uploads/notices/176560000${idx}_notice_${n.id}.pdf`
  })),
  {
    id: 'not_routine_8',
    titleBn: 'অষ্টম শ্রেণি (দাখিল) দৈনিক ক্লাস রুটিন — ২০২৬/২০২৭',
    titleEn: 'Class 8 (Dakhil) Daily Class Routine — 2026/2027',
    bodyBn: 'সকাল ৮:৩০ ঘটিকা হতে দুপুর ১২:৩০ ঘটিকা পর্যন্ত নিয়মিত পাঠদান সময়সূচি।',
    bodyEn: 'Daily academic periods from 8:30 AM to 12:30 PM.',
    category: 'ACADEMIC',
    portalCategory: 'Class_Routine',
    className: 'Class 8',
    fileName: 'class8_routine.pdf',
    filePath: 'uploads/notices/1765600101_class8_routine.pdf',
    isBreaking: false,
    targetAudience: 'STUDENTS',
    publishedDate: '2026-12-11',
    authorBn: 'একাডেমিক শাখা',
    authorEn: 'Academic Desk'
  },
  {
    id: 'not_exam_rt_9',
    titleBn: 'দাখিল নবম শ্রেণি বার্ষিক পরীক্ষার সময়সূচি',
    titleEn: 'Dakhil Class 9 Annual Examination Routine',
    bodyBn: 'সকল পরীক্ষার্থীকে পরীক্ষা শুরুর ৩০ মিনিট পূর্বে আসন গ্রহণের নির্দেশ দেওয়া হলো।',
    bodyEn: 'All candidates must take seats 30 minutes before examination start time.',
    category: 'EXAM',
    portalCategory: 'Exam_Routine',
    className: 'Class 9',
    fileName: 'class9_exam_routine.pdf',
    filePath: 'uploads/notices/1765600102_class9_exam_routine.pdf',
    isBreaking: false,
    targetAudience: 'STUDENTS',
    publishedDate: '2026-12-09',
    authorBn: 'পরীক্ষা নিয়ন্ত্রক',
    authorEn: 'Exam Controller'
  },
  {
    id: 'not_syllabus_6',
    titleBn: 'ষষ্ঠ শ্রেণি (দাখিল) পূর্ণাঙ্গ পাঠ্যসূচি ও সিলেবাস',
    titleEn: 'Class 6 (Dakhil) Complete Academic Syllabus',
    bodyBn: 'বাংলাদেশ মাদ্রাসা শিক্ষা বোর্ড অনুমোদিত কুরআন, হাদিস, আরবি ও সাধারণ বিষয়ের বার্ষিক সিলেবাস।',
    bodyEn: 'BMEB-aligned annual syllabus covering Quran, Hadith, Arabic, and general subjects.',
    category: 'ACADEMIC',
    portalCategory: 'Syllabus',
    className: 'Class 6',
    fileName: 'class6_syllabus.pdf',
    filePath: 'uploads/notices/1765600103_class6_syllabus.pdf',
    isBreaking: false,
    targetAudience: 'STUDENTS',
    publishedDate: '2026-12-05',
    authorBn: 'একাডেমিক কাউন্সিল',
    authorEn: 'Academic Council'
  }
];

export const noticeRepo = {
  getNotices: (): Notice[] => {
    const existing = loadState<Notice[]>(NOTICES_KEY, []);
    if (existing.length === 0) {
      saveState(NOTICES_KEY, SEED_PORTAL_NOTICES);
      return SEED_PORTAL_NOTICES;
    }
    return existing;
  },
  saveNotices: (notices: Notice[]) => saveState(NOTICES_KEY, notices)
};
