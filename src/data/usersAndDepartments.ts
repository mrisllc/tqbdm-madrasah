import { Department, User } from '../types';

export const mockUsers: User[] = [
  {
    id: 'usr_admin',
    name: 'Maulana Rafiqul Islam',
    nameBn: 'মাওলানা রফিকুল ইসলাম',
    email: 'principal@tqbm-madrasah.edu.bd',
    phone: '01711-000001',
    activeRole: 'PRINCIPAL',
    availableRoles: ['PRINCIPAL', 'SYS_ADMIN', 'COMMITTEE']
  },
  {
    id: 'usr_teacher',
    name: 'Muallima Fatema Begum',
    nameBn: 'মুয়াল্লিমা ফাতেমা বেগম',
    email: 'fatema@tqbm-madrasah.edu.bd',
    phone: '01711-000002',
    activeRole: 'TEACHER',
    availableRoles: ['TEACHER', 'TEACHER_REP']
  },
  {
    id: 'usr_accountant',
    name: 'Mohammad Tariqul Islam',
    nameBn: 'মোহাম্মদ তরিকুল ইসলাম',
    email: 'accounts@tqbm-madrasah.edu.bd',
    phone: '01711-000003',
    activeRole: 'ACCOUNTANT',
    availableRoles: ['ACCOUNTANT', 'OFFICE_ASST']
  },
  {
    id: 'usr_guardian',
    name: 'Mohammad Abdur Rahman',
    nameBn: 'মোহাম্মদ আব্দুর রহমান',
    email: 'rahman.guardian@gmail.com',
    phone: '01819-555666',
    activeRole: 'GUARDIAN',
    availableRoles: ['GUARDIAN', 'GUARDIAN_REP']
  },
  {
    id: 'usr_donor',
    name: 'Al-Hajj Nurul Huda',
    nameBn: 'আলহাজ্ব নুরুল হুদা',
    email: 'huda.donor@gmail.com',
    phone: '01911-888999',
    activeRole: 'DONOR',
    availableRoles: ['DONOR', 'COMMITTEE']
  }
];

export const mockDepartments: Department[] = [
  {
    id: 'dept_1',
    code: 'NOORANI',
    nameBn: 'নূরানি বিভাগ',
    nameEn: 'Noorani Department',
    descriptionBn: 'সহজ ও বিজ্ঞানসম্মত নূরানি পদ্ধতিতে বিশুদ্ধ কুরআন মাজীদ তিলাওয়াত, তাজবীদ, কায়দা ও আমপারা শিক্ষা।',
    descriptionEn: 'Methodical Noorani technique for pristine Quran recitation, Tajweed, foundational Arabic, and primary literacy.',
    classRangeBn: 'প্লে / নার্সারি থেকে তৃতীয় শ্রেণি',
    classRangeEn: 'Play / Nursery to Class 3',
    classes: ['Nursery', 'Class 1', 'Class 2', 'Class 3']
  },
  {
    id: 'dept_2',
    code: 'IBTEDA_I',
    nameBn: 'ইবতেদায়ি বিভাগ',
    nameEn: 'Ibteda\'i Department',
    descriptionBn: 'মৌলিক ইসলামি জ্ঞান, আরবি ব্যাকরণ, আকিদা, ফিকহ, এবং বাংলা, ইংরেজি, গণিত ও সমাজবিজ্ঞানের সমন্বয়।',
    descriptionEn: 'Core Islamic sciences, Arabic syntax, jurisprudence along with national curriculum English, Math, and Sciences.',
    classRangeBn: 'চতুর্থ ও পঞ্চম শ্রেণি',
    classRangeEn: 'Classes 4 and 5',
    classes: ['Class 4', 'Class 5']
  },
  {
    id: 'dept_3',
    code: 'SECONDARY',
    nameBn: 'মাধ্যমিক বিভাগ (শ্রেণি ৬-৮)',
    nameEn: 'Secondary Department (Classes 6-8)',
    descriptionBn: 'উচ্চতর আরবি সাহিত্য, কুরআন হিফজ পর্যালোচনা, তাফসির ও হাদিসের প্রাথমিক পাঠসহ মাধ্যমিক শিক্ষা।',
    descriptionEn: 'Advanced Arabic literature, Quran memorization revision, Hadith studies, and secondary curriculum.',
    classRangeBn: 'ষষ্ঠ থেকে অষ্টম শ্রেণি',
    classRangeEn: 'Classes 6 to 8',
    classes: ['Class 6', 'Class 7', 'Class 8']
  }
];
