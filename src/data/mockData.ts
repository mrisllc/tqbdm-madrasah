import {
  Department,
  Student,
  Subject,
  ExamMark,
  Invoice,
  PaymentReceipt,
  ExpenseRecord,
  Grievance,
  Notice,
  DonorProject,
  AuditLogEntry,
  User
} from '../types';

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

export const mockStudents: Student[] = [
  {
    id: 'stu_1',
    studentId: 'TQBM-2026-001',
    fullNameBn: 'মারিয়াম আক্তার',
    fullNameEn: 'Mariam Akter',
    departmentCode: 'SECONDARY',
    className: 'Class 8',
    classNameBn: 'অষ্টম শ্রেণি',
    section: 'A',
    rollNumber: 1,
    dob: '2012-04-15',
    bloodGroup: 'A+',
    guardianNameBn: 'মোহাম্মদ আব্দুর রহমান',
    guardianNameEn: 'Mohammad Abdur Rahman',
    guardianPhone: '01819-555666',
    guardianId: 'usr_guardian',
    addressBn: 'তেতৈয়া, খুরুশকুল, কক্সবাজার সদর',
    addressEn: 'Tetoiya, Khurushkul, Cox\'s Bazar Sadar',
    admissionYear: 2021,
    status: 'ACTIVE'
  },
  {
    id: 'stu_2',
    studentId: 'TQBM-2026-002',
    fullNameBn: 'আয়েশা সিদ্দিকা',
    fullNameEn: 'Ayesha Siddiqua',
    departmentCode: 'SECONDARY',
    className: 'Class 7',
    classNameBn: 'সপ্তম শ্রেণি',
    section: 'A',
    rollNumber: 2,
    dob: '2013-08-20',
    bloodGroup: 'B+',
    guardianNameBn: 'হাফেজ দেলোয়ার হোসেন',
    guardianNameEn: 'Hafez Delwar Hossain',
    guardianPhone: '01712-334455',
    guardianId: 'usr_g2',
    addressBn: 'জলিয়া বাপের পাড়া, খুরুশকুল',
    addressEn: 'Jalia Baper Para, Khurushkul',
    admissionYear: 2022,
    status: 'ACTIVE'
  },
  {
    id: 'stu_3',
    studentId: 'TQBM-2026-003',
    fullNameBn: 'ফাতেমা জান্নাত',
    fullNameEn: 'Fatema Jannat',
    departmentCode: 'IBTEDA_I',
    className: 'Class 5',
    classNameBn: 'পঞ্চম শ্রেণি',
    section: 'B',
    rollNumber: 3,
    dob: '2014-11-10',
    bloodGroup: 'O+',
    guardianNameBn: 'মোহাম্মদ আব্দুর রহমান',
    guardianNameEn: 'Mohammad Abdur Rahman',
    guardianPhone: '01819-555666',
    guardianId: 'usr_guardian',
    addressBn: 'তেতৈয়া, খুরুশকুল, কক্সবাজার সদর',
    addressEn: 'Tetoiya, Khurushkul, Cox\'s Bazar Sadar',
    admissionYear: 2023,
    status: 'ACTIVE'
  },
  {
    id: 'stu_4',
    studentId: 'TQBM-2026-004',
    fullNameBn: 'রুফাইদা জাহান',
    fullNameEn: 'Rufaida Jahan',
    departmentCode: 'NOORANI',
    className: 'Class 3',
    classNameBn: 'তৃতীয় শ্রেণি',
    section: 'A',
    rollNumber: 4,
    dob: '2016-02-14',
    bloodGroup: 'AB+',
    guardianNameBn: 'মো. আনিসুর রহমান',
    guardianNameEn: 'Md. Anisur Rahman',
    guardianPhone: '01912-778899',
    guardianId: 'usr_g4',
    addressBn: 'জলিয়া বাপের পাড়া, খুরুশকুল',
    addressEn: 'Jalia Baper Para, Khurushkul',
    admissionYear: 2024,
    status: 'ACTIVE'
  },
  {
    id: 'stu_5',
    studentId: 'TQBM-2026-005',
    fullNameBn: 'সুমাইয়া বিনতে কামাল',
    fullNameEn: 'Sumaiya Binte Kamal',
    departmentCode: 'NOORANI',
    className: 'Class 2',
    classNameBn: 'দ্বিতীয় শ্রেণি',
    section: 'A',
    rollNumber: 5,
    dob: '2017-06-25',
    bloodGroup: 'O-',
    guardianNameBn: 'কামাল উদ্দিন',
    guardianNameEn: 'Kamal Uddin',
    guardianPhone: '01611-445566',
    guardianId: 'usr_g5',
    addressBn: 'খুরুশকুল, কক্সবাজার সদর',
    addressEn: 'Khurushkul, Cox\'s Bazar Sadar',
    admissionYear: 2025,
    status: 'ACTIVE'
  }
];

export const mockSubjects: Subject[] = [
  {
    id: 'sub_1',
    code: 'QRN-801',
    nameBn: 'কুরআন মাজীদ ও তাজবীদ',
    nameEn: 'Quran Majid & Tajweed',
    className: 'Class 8',
    totalMarks: 100,
    passMarks: 40,
    teacherNameBn: 'মুয়াল্লিমা ফাতেমা বেগম',
    teacherNameEn: 'Muallima Fatema Begum'
  },
  {
    id: 'sub_2',
    code: 'ARB-802',
    nameBn: 'আরবি ভাষা ও ব্যাকরণ',
    nameEn: 'Arabic Language & Grammar',
    className: 'Class 8',
    totalMarks: 100,
    passMarks: 40,
    teacherNameBn: 'মাওলানা আব্দুল হক',
    teacherNameEn: 'Maulana Abdul Haque'
  },
  {
    id: 'sub_3',
    code: 'BNG-803',
    nameBn: 'বাংলা সাহিত্য ও ব্যাকরণ',
    nameEn: 'Bengali Literature',
    className: 'Class 8',
    totalMarks: 100,
    passMarks: 33,
    teacherNameBn: 'রোকেয়া খাতুন',
    teacherNameEn: 'Rokeya Khatun'
  },
  {
    id: 'sub_4',
    code: 'ENG-804',
    nameBn: 'ইংরেজি ভাষা',
    nameEn: 'English Language',
    className: 'Class 8',
    totalMarks: 100,
    passMarks: 33,
    teacherNameBn: 'তাসনিম আক্তার',
    teacherNameEn: 'Tasnim Akter'
  },
  {
    id: 'sub_5',
    code: 'MTH-805',
    nameBn: 'সাধারণ গণিত',
    nameEn: 'General Mathematics',
    className: 'Class 8',
    totalMarks: 100,
    passMarks: 33,
    teacherNameBn: 'মাহমুদুল হাসান',
    teacherNameEn: 'Mahmudul Hasan'
  }
];

export const mockExamMarks: ExamMark[] = [
  {
    id: 'mark_1',
    studentId: 'TQBM-2026-001',
    examTerm: 'ANNUAL',
    subjectCode: 'QRN-801',
    subjectNameBn: 'কুরআন মাজীদ ও তাজবীদ',
    subjectNameEn: 'Quran Majid & Tajweed',
    marksObtained: 96,
    totalMarks: 100,
    grade: 'A+',
    gpa: 5.0,
    teacherRemarksBn: 'মাশাআল্লাহ! বিশুদ্ধ তাজবীদ ও চমৎকার তিলাওয়াত।',
    teacherRemarksEn: 'MashaAllah! Immaculate Tajweed and fluent recitation.'
  },
  {
    id: 'mark_2',
    studentId: 'TQBM-2026-001',
    examTerm: 'ANNUAL',
    subjectCode: 'ARB-802',
    subjectNameBn: 'আরবি ভাষা ও ব্যাকরণ',
    subjectNameEn: 'Arabic Language & Grammar',
    marksObtained: 88,
    totalMarks: 100,
    grade: 'A+',
    gpa: 5.0,
    teacherRemarksBn: 'আরবি ব্যাকরণে গভীর দখল প্রদর্শন করেছে।',
    teacherRemarksEn: 'Demonstrated solid grasp of Arabic grammatical rules.'
  },
  {
    id: 'mark_3',
    studentId: 'TQBM-2026-001',
    examTerm: 'ANNUAL',
    subjectCode: 'BNG-803',
    subjectNameBn: 'বাংলা সাহিত্য ও ব্যাকরণ',
    subjectNameEn: 'Bengali Literature',
    marksObtained: 84,
    totalMarks: 100,
    grade: 'A+',
    gpa: 5.0,
    teacherRemarksBn: 'চমৎকার ভাব প্রকাশ ও সৃজনশীল উত্তর।',
    teacherRemarksEn: 'Articulate expression and thoughtful analysis.'
  },
  {
    id: 'mark_4',
    studentId: 'TQBM-2026-001',
    examTerm: 'ANNUAL',
    subjectCode: 'ENG-804',
    subjectNameBn: 'ইংরেজি ভাষা',
    subjectNameEn: 'English Language',
    marksObtained: 79,
    totalMarks: 100,
    grade: 'A',
    gpa: 4.0,
    teacherRemarksBn: 'ভালো দক্ষতা, বাক্য গঠনে আরও চর্চা প্রয়োজন।',
    teacherRemarksEn: 'Good competency, continuous writing practice recommended.'
  },
  {
    id: 'mark_5',
    studentId: 'TQBM-2026-001',
    examTerm: 'ANNUAL',
    subjectCode: 'MTH-805',
    subjectNameBn: 'সাধারণ গণিত',
    subjectNameEn: 'General Mathematics',
    marksObtained: 92,
    totalMarks: 100,
    grade: 'A+',
    gpa: 5.0,
    teacherRemarksBn: 'নির্ভুল সমাধান ও চমৎকার জ্যামিতিক অঙ্কন।',
    teacherRemarksEn: 'Accurate calculations and thorough step explanations.'
  }
];

export const mockInvoices: Invoice[] = [
  {
    id: 'inv_1',
    invoiceNo: 'INV-2026-0101',
    studentId: 'TQBM-2026-001',
    studentNameBn: 'মারিয়াম আক্তার',
    studentNameEn: 'Mariam Akter',
    className: 'Class 8',
    monthBn: 'ফেব্রুয়ারি ২০২৬',
    monthEn: 'February 2026',
    academicYear: 2026,
    tuitionFee: 1500,
    examFee: 500,
    hostelVanFee: 800,
    otherFee: 200,
    discount: 0,
    totalAmount: 3000,
    paidAmount: 3000,
    status: 'PAID',
    dueDate: '2026-02-15'
  },
  {
    id: 'inv_2',
    invoiceNo: 'INV-2026-0102',
    studentId: 'TQBM-2026-001',
    studentNameBn: 'মারিয়াম আক্তার',
    studentNameEn: 'Mariam Akter',
    className: 'Class 8',
    monthBn: 'মার্চ ২০২৬',
    monthEn: 'March 2026',
    academicYear: 2026,
    tuitionFee: 1500,
    examFee: 0,
    hostelVanFee: 800,
    otherFee: 0,
    discount: 300,
    totalAmount: 2000,
    paidAmount: 0,
    status: 'DUE',
    dueDate: '2026-03-15'
  },
  {
    id: 'inv_3',
    invoiceNo: 'INV-2026-0103',
    studentId: 'TQBM-2026-003',
    studentNameBn: 'ফাতেমা জান্নাত',
    studentNameEn: 'Fatema Jannat',
    className: 'Class 5',
    monthBn: 'ফেব্রুয়ারি ২০২৬',
    monthEn: 'February 2026',
    academicYear: 2026,
    tuitionFee: 1200,
    examFee: 400,
    hostelVanFee: 0,
    otherFee: 100,
    discount: 200,
    totalAmount: 1500,
    paidAmount: 1500,
    status: 'PAID',
    dueDate: '2026-02-15'
  }
];

export const mockReceipts: PaymentReceipt[] = [
  {
    id: 'rec_1',
    receiptNo: 'REC-2026-00891',
    invoiceId: 'inv_1',
    studentId: 'TQBM-2026-001',
    studentNameBn: 'মারিয়াম আক্তার',
    studentNameEn: 'Mariam Akter',
    amount: 3000,
    paymentMethod: 'BKASH',
    paymentDate: '2026-02-10',
    collectedBy: 'মোহাম্মদ তরিকুল ইসলাম (হিসাবরক্ষক)',
    verifiedBy: 'মাওলানা রফিকুল ইসলাম (প্রধান শিক্ষক)',
    remarksBn: 'বিকাশ ট্রানজ্যাকশন আইডি: TR79X82M1P',
    remarksEn: 'bKash TrxID: TR79X82M1P'
  },
  {
    id: 'rec_2',
    receiptNo: 'REC-2026-00892',
    invoiceId: 'inv_3',
    studentId: 'TQBM-2026-003',
    studentNameBn: 'ফাতেমা জান্নাত',
    studentNameEn: 'Fatema Jannat',
    amount: 1500,
    paymentMethod: 'CASH',
    paymentDate: '2026-02-12',
    collectedBy: 'মোহাম্মদ তরিকুল ইসলাম (হিসাবরক্ষক)',
    verifiedBy: 'মাওলানা রফিকুল ইসলাম (প্রধান শিক্ষক)',
    remarksBn: 'নগদ গ্রহণ ও তাৎক্ষণিক প্রিন্ট রসিদ',
    remarksEn: 'Cash payment processed at front desk'
  }
];

export const mockExpenses: ExpenseRecord[] = [
  {
    id: 'exp_1',
    voucherNo: 'VCH-2026-0045',
    categoryBn: 'শিক্ষক ও কর্মচারী বেতন',
    categoryEn: 'Staff & Faculty Payroll',
    titleBn: 'জানুয়ারি ২০২৬ শিক্ষকবৃন্দের মাসিক বেতন',
    titleEn: 'January 2026 Faculty & Staff Salaries',
    amount: 85000,
    date: '2026-02-05',
    submittedBy: 'হিসাব শাখা',
    approvedBy: 'পরিচালনা কমিটি ও প্রধান শিক্ষক',
    status: 'APPROVED'
  },
  {
    id: 'exp_2',
    voucherNo: 'VCH-2026-0046',
    categoryBn: 'শিক্ষা উপকরণ ও প্রিন্টিং',
    categoryEn: 'Academic Supplies & Printing',
    titleBn: 'সাময়িক পরীক্ষার প্রশ্নপত্র ও উত্তরপত্র মুদ্রণ',
    titleEn: 'Term examination question sheets & booklets printing',
    amount: 12400,
    date: '2026-02-18',
    submittedBy: 'অফিস সহকারী',
    approvedBy: 'প্রধান শিক্ষক',
    status: 'APPROVED'
  },
  {
    id: 'exp_3',
    voucherNo: 'VCH-2026-0047',
    categoryBn: 'ভবন সংস্কার ও ইউটিলিটি',
    categoryEn: 'Facility Maintenance & Utilities',
    titleBn: 'নতুন ক্লাসরুমের বৈদ্যুতিক ফ্যান ও লাইট স্থাপন',
    titleEn: 'Ceiling fans and electrical installation in new classroom',
    amount: 18500,
    date: '2026-03-01',
    submittedBy: 'অফিস সহকারী',
    status: 'PENDING'
  }
];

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
    actionType: 'APK_SYNC',
    module: 'System Build',
    detailsBn: 'রুট ডিরেক্টরি app-debug.apk প্যাকেজ স্বয়ংক্রিয়ভাবে তৈরি ও সিঙ্ক করা হয়েছে।',
    detailsEn: 'Automated root directory app-debug.apk container refreshed and verified.',
    ipAddress: '127.0.0.1'
  }
];
