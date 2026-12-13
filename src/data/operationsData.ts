import { AuditLogEntry, DonorProject, Grievance, Notice } from '../types';

export const mockGrievances: Grievance[] = [
  {
    id: 'griv_1',
    trackingCode: 'TQBM-CMP-2026-0012',
    guardianId: 'usr_guardian',
    guardianNameBn: 'মোহাম্মদ আব্দুর রহমান',
    guardianNameEn: 'Mohammad Abdur Rahman',
    studentId: 'TQBM-2026-001',
    studentNameBn: 'মারিয়াম আক্তার',
    studentNameEn: 'Mariam Akter',
    category: 'TRANSPORT',
    subjectBn: 'মাদ্রাসা ভ্যানের সময়ানুবর্তিতা বৃদ্ধি প্রসঙ্গে',
    subjectEn: 'Regarding Madrasah Van Punctuality',
    descriptionBn: 'সকালে সদর রোড মোড়ে ভ্যান পৌঁছাতে প্রায়শই ১৫ মিনিট বিলম্ব হওয়ায় ছাত্রীদের ক্লাসে পৌঁছাতে দেরি হয়।',
    descriptionEn: 'The morning van often arrives 15 minutes late at the Sadar Road stop, causing students to miss assembly.',
    isSensitive: false,
    currentStage: 'IN_PROGRESS',
    submittedAt: '2026-02-20',
    assignedOfficerBn: 'মাওলানা আব্দুল হক (পরিবহন দায়িত্বপ্রাপ্ত)',
    assignedOfficerEn: 'Maulana Abdul Haque (Transport Coordinator)',
    deadline: '2026-03-05',
    actionNoteBn: 'ভ্যান চালকের সাথে বৈঠক হয়েছে। বিকল্প রুট নির্ধারণ করে সময়মত পৌঁছানোর ব্যবস্থা নেওয়া হচ্ছে।',
    actionNoteEn: 'Met with driver. Alternative morning route established to guarantee punctuality.'
  },
  {
    id: 'griv_2',
    trackingCode: 'TQBM-CMP-2026-0013',
    guardianId: 'usr_guardian',
    guardianNameBn: 'মোহাম্মদ আব্দুর রহমান',
    guardianNameEn: 'Mohammad Abdur Rahman',
    studentId: 'TQBM-2026-003',
    studentNameBn: 'ফাতেমা জান্নাত',
    studentNameEn: 'Fatema Jannat',
    category: 'ACADEMIC',
    subjectBn: 'গণিত বিষয়ে অতিরিক্ত সহায়তা ক্লাস',
    subjectEn: 'Supplemental Mathematics Tutorial Request',
    descriptionBn: 'পঞ্চম শ্রেণির গণিতে অতিরিক্ত অনুশীলনের জন্য শিক্ষকের তত্ত্বাবধানে সাপ্তাহিক একটি রিভিশন ক্লাস চাওয়া হচ্ছে।',
    descriptionEn: 'Requesting a weekly guided revision session in Class 5 mathematics for additional practice.',
    isSensitive: false,
    currentStage: 'RESOLVED',
    submittedAt: '2026-02-10',
    assignedOfficerBn: 'মুয়াল্লিমা ফাতেমা বেগম (শিক্ষক প্রতিনিধি)',
    assignedOfficerEn: 'Muallima Fatema Begum (Teacher Rep)',
    deadline: '2026-02-25',
    actionNoteBn: 'প্রতি বৃহস্পতিবার শেষ পিরিয়ডে বিশেষ গণিত টিউটোরিয়াল ক্লাস অন্তর্ভুক্ত করা হয়েছে।',
    actionNoteEn: 'A special mathematics tutorial period has been added every Thursday.',
    guardianRating: 5,
    feedbackCommentBn: 'অত্যন্ত দ্রুত সমাধান করায় মাদ্রাসার প্রতি আন্তরিক কৃতজ্ঞতা।',
    feedbackCommentEn: 'Grateful for the prompt resolution and extra tutorial class.'
  }
];

export const mockNotices: Notice[] = [
  {
    id: 'not_1',
    titleBn: '২০২৭ শিক্ষাবর্ষে নূরানি, ইবতেদায়ি ও দাখিল শ্রেণিতে সীমিত আসনে ভর্তি বিজ্ঞপ্তি',
    titleEn: 'Admission Circular for Academic Session 2027: Noorani, Ibteda\'i and Dakhil',
    bodyBn: 'তালীমুল কুরআন বালিকা দাখিল মাদ্রাসায় ২০২৭ শিক্ষাবর্ষের সকল শ্রেণিতে মেধা যাচাই পরীক্ষার মাধ্যমে ভর্তি কার্যক্রম চলছে। আগ্রহী অভিভাবকগণকে অনলাইন অথবা অফিস থেকে নির্ধারিত ফরম সংগ্রহ করার অনুরোধ করা হলো।',
    bodyEn: 'Admissions are now open for Academic Session 2027 across all divisions through merit assessment. Parents are requested to apply online or collect forms from the admission desk.',
    category: 'ACADEMIC',
    targetAudience: 'ALL',
    publishedDate: '2026-12-13',
    authorBn: 'অধ্যক্ষ ও পরিচালনা কমিটি',
    authorEn: 'Principal & Managing Committee',
    isEmergency: false
  },
  {
    id: 'not_2',
    titleBn: 'পবিত্র মাহে রমজান উপলক্ষে ক্লাস সময়সূচি ও ইফতার মাহফিল',
    titleEn: 'Holy Ramadan Class Schedule & Community Iftar Assembly',
    bodyBn: 'আসন্ন মাহে রমজানে প্রতিদিন সকাল ৮:০০ টা হতে দুপুর ১:১৫ টা পর্যন্ত শিক্ষা কার্যক্রম চলবে। আগামী ১৫ই রমজান মাদ্রাসা প্রাঙ্গণে বার্ষিক দোয়া ও ইফতার মাহফিল অনুষ্ঠিত হবে।',
    bodyEn: 'Classes during the holy month of Ramadan will run from 8:00 AM to 1:15 PM daily. The Annual Community Iftar Gathering will take place on the 15th of Ramadan.',
    category: 'ADMIN',
    targetAudience: 'ALL',
    publishedDate: '2026-02-25',
    authorBn: 'অফিস প্রশাসন',
    authorEn: 'Office Administration',
    isEmergency: true
  },
  {
    id: 'not_3',
    titleBn: 'সহকারী শিক্ষিকা (ইংরেজি ও আরবি) নিয়োগ বিজ্ঞপ্তি',
    titleEn: 'Recruitment Notice: Assistant Female Teachers (English & Arabic)',
    bodyBn: 'তালীমুল কুরআন বালিকা মাদ্রাসায় অভিজ্ঞ ও দ্বীনদার ২ জন সহকারী শিক্ষিকা আবশ্যক। শিক্ষাগত যোগ্যতা: সংশ্লিষ্ট বিষয়ে স্নাতক/ফাজিল সমমান। আগ্রহী প্রার্থীগণ আগামী ১০ মার্চের মধ্যে আবেদন করুন।',
    bodyEn: 'Inviting applications from qualified and dedicated female teachers for Arabic and English positions. Minimum qualification: Fazil or Bachelor\'s degree. Deadline: March 10.',
    category: 'RECRUITMENT',
    targetAudience: 'PUBLIC',
    publishedDate: '2026-02-15',
    authorBn: 'নিয়োগ উপ-কমিটি',
    authorEn: 'Recruitment Sub-Committee',
    isEmergency: false
  },
  {
    id: 'not_4',
    titleBn: 'দাখিল পরীক্ষা ২০২৬-এর ফরম পূরণ ও রেজিস্ট্রেশন সংক্রান্ত জরুরি বিজ্ঞপ্তি',
    titleEn: 'Dakhil Examination 2026 Form Fill-up & Board Registration Circular',
    bodyBn: 'বাংলাদেশ মাদ্রাসা শিক্ষা বোর্ডের নির্দেশনা অনুযায়ী নবম ও দশম শ্রেণির ছাত্রীদের অনলাইন রেজিস্ট্রেশন ও ফরম পূরণের নির্ধারিত ফি আগামী ২৫ ফেব্রুয়ারির মধ্যে হিসাব শাখায় জমা দেওয়ার নির্দেশ দেওয়া হলো।',
    bodyEn: 'Per BMEB directives, students of Classes 9 and 10 are instructed to complete board registration and exam form fee submission at the accounts office by February 25.',
    category: 'EXAM',
    targetAudience: 'STUDENTS',
    publishedDate: '2026-02-12',
    authorBn: 'পরীক্ষা নিয়ন্ত্রক শাখা',
    authorEn: 'Examination Control Desk',
    isEmergency: false
  },
  {
    id: 'not_5',
    titleBn: 'অভিভাবক সমাবেশ ও প্রগতি রিপোর্ট কার্ড বিতরণ ২০২৬',
    titleEn: 'Guardian Assembly & Term Progress Report Card Distribution',
    bodyBn: 'আগামী শনিবার সকাল ১০:০০ ঘটিকায় মাদ্রাসা মিলনায়তনে প্রথম সাময়িক মূল্যায়ন ও অভিভাবক মতবিনিময় সভা অনুষ্ঠিত হবে। সকল অভিভাবকের উপস্থিতি একান্ত কাম্য।',
    bodyEn: 'A guardian assembly and progress review meeting will be held next Saturday at 10:00 AM in the Madrasah auditorium. All guardians are cordially invited.',
    category: 'ACADEMIC',
    targetAudience: 'GUARDIANS',
    publishedDate: '2026-02-08',
    authorBn: 'সুপারিনটেনডেন্ট (অধ্যক্ষ)',
    authorEn: 'Superintendent (Principal)',
    isEmergency: false
  },
  {
    id: 'not_6',
    titleBn: 'সরকারি উপবৃত্তি ফরম পূরণ ও জন্ম নিবন্ধন সনদ জমা দেওয়ার বিজ্ঞপ্তি',
    titleEn: 'Government Stipend Application & Birth Certificate Verification Notice',
    bodyBn: 'ষষ্ঠ থেকে দশম শ্রেণির উপবৃত্তি প্রত্যাশী ছাত্রীদের ডিজিটাল জন্ম নিবন্ধন ও অভিভাবকের সক্রিয় মোবাইল ব্যাংকিং নম্বরসহ অফিস সহকারীর নিকট ফরম জমা দেওয়ার জন্য বলা হলো।',
    bodyEn: 'Eligible students of Classes 6–10 applying for government stipends must submit digital birth registration copies and verified guardian mobile numbers to the office desk.',
    category: 'ADMIN',
    targetAudience: 'STUDENTS',
    publishedDate: '2026-02-04',
    authorBn: 'অফিস প্রশাসন',
    authorEn: 'Office Administration',
    isEmergency: false
  }
];

export const mockDonorProjects: DonorProject[] = [
  {
    id: 'proj_1',
    titleBn: 'একজন এতিম ও দরিদ্র ছাত্রীর কুরআন হিফজ স্পনসরশিপ',
    titleEn: 'Quran Hifz Sponsorship for Orphan & Underprivileged Students',
    descriptionBn: 'প্রতি বছর ৫০ জন মেধাবী ও সুবিধাবঞ্চিত ছাত্রীকে সম্পূর্ণ বিনামূল্যে থাকা, খাওয়া, কিতাব ও শিক্ষক ভাতা নিশ্চিত করার প্রকল্প।',
    descriptionEn: 'Sponsoring 50 meritorious underprivileged girls with 100% lodging, tuition, books, and living stipends to complete Quran memorization.',
    targetAmount: 500000,
    raisedAmount: 345000,
    donorCount: 48,
    category: 'HIFZ_SPONSOR'
  },
  {
    id: 'proj_2',
    titleBn: 'মাদ্রাসা ইসলামি রিসার্চ লাইব্রেরি ও বুক ব্যাংক স্থাপন',
    titleEn: 'Islamic Research Library & Student Book Bank',
    descriptionBn: 'উচ্চতর আরবি তাফসির, হাদিস সংকলন ও আধুনিক বিজ্ঞান বিষয়ক সমৃদ্ধ লাইব্রেরি গড়ে তোলা।',
    descriptionEn: 'Establishing a state-of-the-art reference library featuring authentic Tafsir, Hadith collections, and contemporary academic texts.',
    targetAmount: 250000,
    raisedAmount: 180000,
    donorCount: 29,
    category: 'LIBRARY'
  },
  {
    id: 'proj_3',
    titleBn: 'বিশুদ্ধ সুপেয় পানি ও সোলার এনার্জি প্ল্যান্ট প্রকল্প',
    titleEn: 'Pure Drinking Water Filtration & Solar Energy Initiative',
    descriptionBn: 'সকল ছাত্রী ও আবাসিক শিক্ষিকাদের জন্য সার্বক্ষণিক গভীর নলকূপ ও সোলার ব্যাকআপ নিশ্চিতকরণ।',
    descriptionEn: 'Deep-well water filtration system and uninterrupted solar inverter power for campus residences.',
    targetAmount: 350000,
    raisedAmount: 310000,
    donorCount: 54,
    category: 'INFRASTRUCTURE'
  }
];

export const mockAuditLogs: AuditLogEntry[] = [
  {
    id: 'aud_1',
    timestamp: '2026-03-02 09:15:22',
    actorName: 'মাওলানা রফিকুল ইসলাম',
    actorRole: 'PRINCIPAL',
    actionType: 'EXPENSE_APPROVED',
    module: 'Finance',
    detailsBn: 'ভাউচার VCH-2026-0046 (১২,৪০০ টাকা) অনুমোদন প্রদান করা হয়েছে।',
    detailsEn: 'Voucher VCH-2026-0046 (BDT 12,400) granted executive approval.',
    ipAddress: '103.145.22.10'
  },
  {
    id: 'aud_2',
    timestamp: '2026-03-01 14:30:10',
    actorName: 'মুয়াল্লিমা ফাতেমা বেগম',
    actorRole: 'TEACHER',
    actionType: 'MARKS_SUBMISSION',
    module: 'Examinations',
    detailsBn: 'অষ্টম শ্রেণির কুরআন মাজীদ ও তাজবীদ পরীক্ষার ফলাফল দাখিল করা হয়েছে।',
    detailsEn: 'Class 8 Quran & Tajweed annual marks sheet submitted and locked.',
    ipAddress: '103.145.22.14'
  },
  {
    id: 'aud_3',
    timestamp: '2026-02-28 11:05:44',
    actorName: 'মোহাম্মদ তরিকুল ইসলাম',
    actorRole: 'ACCOUNTANT',
    actionType: 'FEE_COLLECTION',
    module: 'Finance',
    detailsBn: 'রসিদ REC-2026-00891 বাবদ ৩,০০০ টাকা আদায় ও ভেরিফায়েড।',
    detailsEn: 'Fee collected for receipt REC-2026-00891 (BDT 3,000) via bKash.',
    ipAddress: '103.145.22.12'
  },
  {
    id: 'aud_4',
    timestamp: '2026-02-25 16:45:00',
    actorName: 'সিস্টেম প্রশাসক',
    actorRole: 'SYS_ADMIN',
    actionType: 'PORTAL_PUBLISHED',
    module: 'Administration',
    detailsBn: '২০২৭ শিক্ষাবর্ষের অনলাইন ভর্তি ও একাডেমিক পোর্টাল হালনাগাদ করা হয়েছে।',
    detailsEn: 'Academic Session 2027 admission and notice portal published.',
    ipAddress: '103.145.22.10'
  }
];
