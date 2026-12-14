import { Language, PublicSection } from '../../types';

export interface HeaderMenuChildItem {
  id: string;
  labelBn: string;
  labelEn: string;
  section?: PublicSection;
  subItems?: {
    id: string;
    labelBn: string;
    labelEn: string;
    section: PublicSection;
  }[];
}

export interface HeaderMenuItem {
  id: string;
  labelBn: string;
  labelEn: string;
  section?: PublicSection;
  action?: 'login' | 'app_download';
  externalUrl?: string;
  children?: HeaderMenuChildItem[];
}

export const YOUTUBE_CHANNEL_URL =
  'https://www.youtube.com/results?search_query=%E0%A6%A4%E0%A6%BE%E0%A6%B2%E0%A7%80%E0%A6%AE%E0%A7%81%E0%A6%B2+%E0%A6%95%E0%A7%81%E0%A6%B0%E0%A6%86%E0%A6%A8+%E0%A6%AE%E0%A6%BE%E0%A6%A6%E0%A6%B0%E0%A6%BE%E0%A6%B8%E0%A6%BE+%E0%A6%96%E0%A7%81%E0%A6%B0%E0%A7%81%E0%A6%B6%E0%A6%95%E0%A7%81%E0%A6%B2';

export const publicHeaderMenuItems: HeaderMenuItem[] = [
  {
    id: 'nav_home',
    labelBn: 'প্রচ্ছদ',
    labelEn: 'Home',
    section: 'home'
  },
  {
    id: 'nav_online_admission',
    labelBn: 'অনলাইন ভর্তি',
    labelEn: 'Online Admission',
    section: 'admission'
  },
  {
    id: 'nav_institution',
    labelBn: 'প্রতিষ্ঠান',
    labelEn: 'Institution',
    children: [
      {
        id: 'sub_directors',
        labelBn: 'পরিচালকগণের বাণী',
        labelEn: "Directors' Messages",
        section: 'directors_messages'
      },
      {
        id: 'sub_conduct',
        labelBn: 'সকলের করণীয়',
        labelEn: 'Code of Conduct',
        section: 'code_of_conduct'
      },
      {
        id: 'sub_branches',
        labelBn: 'ব্রাঞ্চ সমূহ',
        labelEn: 'Branches',
        section: 'branches'
      },
      {
        id: 'sub_teachers',
        labelBn: 'শিক্ষকমণ্ডলী',
        labelEn: 'Faculty Members',
        section: 'administration'
      },
      {
        id: 'sub_admission_info',
        labelBn: 'ভর্তি',
        labelEn: 'Admission',
        section: 'admission'
      },
      {
        id: 'sub_gallery',
        labelBn: 'ফটো গ্যালারি ও অনুষ্ঠানমালা',
        labelEn: 'Photo Gallery & Events',
        section: 'gallery'
      }
    ]
  },
  {
    id: 'nav_academic',
    labelBn: 'একাডেমিক',
    labelEn: 'Academic',
    children: [
      {
        id: 'sub_diary',
        labelBn: 'দৈনিক ডায়রী-শীট',
        labelEn: 'Daily Diary Sheet',
        section: 'daily_diary'
      },
      {
        id: 'sub_routine_group',
        labelBn: 'রুটিন',
        labelEn: 'Routine',
        section: 'academic',
        subItems: [
          {
            id: 'sub_class_routine',
            labelBn: 'ক্লাস রুটিন',
            labelEn: 'Class Routine',
            section: 'academic'
          },
          {
            id: 'sub_calendar',
            labelBn: 'ছুটি ও একাডেমিক ক্যালেন্ডার',
            labelEn: 'Holidays & Academic Calendar',
            section: 'academic_calendar'
          }
        ]
      }
    ]
  },
  {
    id: 'nav_exams',
    labelBn: 'পরীক্ষা সংক্রান্ত',
    labelEn: 'Examinations',
    children: [
      {
        id: 'sub_admit_card',
        labelBn: 'প্রবেশ পত্র',
        labelEn: 'Admit Card',
        section: 'admit_card'
      },
      {
        id: 'sub_exam_results',
        labelBn: 'পরীক্ষার ফলাফল',
        labelEn: 'Exam Results',
        section: 'results'
      },
      {
        id: 'sub_exam_schedule',
        labelBn: 'পরীক্ষার সময়সূচি',
        labelEn: 'Exam Schedule',
        section: 'exam_schedule'
      },
      {
        id: 'sub_certificates',
        labelBn: 'সনদপত্র',
        labelEn: 'Certificates',
        section: 'certificates'
      }
    ]
  },
  {
    id: 'nav_students',
    labelBn: 'শিক্ষার্থী',
    labelEn: 'Students',
    children: [
      {
        id: 'sub_student_info',
        labelBn: 'শিক্ষার্থীদের তথ্য',
        labelEn: 'Student Info',
        section: 'student_info'
      },
      {
        id: 'sub_student_attendance',
        labelBn: 'শিক্ষার্থী হাজিরা',
        labelEn: 'Student Attendance',
        section: 'student_attendance'
      },
      {
        id: 'sub_staff_attendance',
        labelBn: 'শিক্ষক-কর্মচারী হাজিরা',
        labelEn: 'Teacher & Staff Attendance',
        section: 'staff_attendance'
      }
    ]
  },
  {
    id: 'nav_residential',
    labelBn: 'আবাসিক',
    labelEn: 'Residential',
    section: 'residential'
  },
  {
    id: 'nav_notices',
    labelBn: 'নোটিশ',
    labelEn: 'Notices',
    section: 'notices'
  },
  {
    id: 'nav_contact',
    labelBn: 'যোগাযোগ',
    labelEn: 'Contact',
    section: 'contact'
  },
  {
    id: 'nav_boys_branch',
    labelBn: 'বালক শাখা',
    labelEn: "Boys' Branch",
    section: 'boys_branch'
  },
  {
    id: 'nav_login',
    labelBn: 'লগইন',
    labelEn: 'Login',
    action: 'login'
  },
  {
    id: 'nav_app_download',
    labelBn: 'অ্যাপ ডাউনলোড',
    labelEn: 'App Download',
    action: 'app_download'
  },
  {
    id: 'nav_youtube',
    labelBn: 'ইউটিউব চ্যানেল',
    labelEn: 'YouTube Channel',
    externalUrl: YOUTUBE_CHANNEL_URL
  }
];

export function isMenuSectionActive(item: HeaderMenuItem, active: PublicSection): boolean {
  if (item.section && item.section === active) return true;
  if (!item.children) return false;
  return item.children.some(
    (c) =>
      c.section === active ||
      Boolean(c.subItems?.some((sub) => sub.section === active))
  );
}

export function getMenuLabel(item: { labelBn: string; labelEn: string }, lang: Language): string {
  return lang === 'bn' ? item.labelBn : item.labelEn;
}
