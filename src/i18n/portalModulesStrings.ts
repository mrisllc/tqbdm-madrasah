import { Language } from '../types';

export const portalModulesStrings = {
  bn: {
    // Result Portal Public
    resultPortalTitle: 'অনলাইন ফলাফল ও ডায়নামিক মার্কশিট পোর্টাল',
    resultPortalSub: 'শিক্ষাবর্ষ, শ্রেণি, পরীক্ষা ও রোল নম্বর দিয়ে ফলাফল ও মার্কশিট প্রিন্ট করুন',
    academicYearLabel: 'শিক্ষাবর্ষ',
    examNameLabel: 'পরীক্ষার নাম',
    classNameLabel: 'শ্রেণি',
    rollNoLabel: 'রোল নম্বর',
    rollPlaceholder: 'উদা: 1 বা 2',
    searchResultBtn: 'ফলাফল দেখুন',
    printMarksheetBtn: 'Print / Download Marksheet',
    printMarksheetLabel: 'মার্কশিট প্রিন্ট / ডাউনলোড (PDF)',
    noResultFoundMsg: 'নির্বাচিত তথ্য অনুযায়ী কোনো ফলাফল পাওয়া যায়নি।',
    passedBadge: 'উত্তীর্ণ (Passed)',
    failedBadge: 'অকৃতকার্য (Failed)',
    totalMarksLabel: 'সর্বমোট নম্বর',
    gpaLabel: 'প্রাপ্ত জিপিএ (GPA)',
    statusLabel: 'ফলাফলের অবস্থা',
    subjectCol: 'বিষয়ের নাম',
    marksCol: 'প্রাপ্ত নম্বর',
    gradeCol: 'লেটার গ্রেড',
    gpCol: 'গ্রেড পয়েন্ট',
    pdfSheetsHeading: 'প্রকাশিত পূর্ণাঙ্গ শ্রেণি রেজাল্ট শিট (PDF)',
    downloadFileBtn: 'ডাউনলোড / দেখুন',

    // Admin Result Input
    adminResultModeDynamic: 'ডায়নামিক মার্কশিট তৈরি',
    adminResultModePdf: 'পূর্ণাঙ্গ রেজাল্ট শিট (PDF) আপলোড',
    studentNameLabel: 'শিক্ষার্থীর নাম *',
    addSubjectBtn: '+ বিষয় যোগ করুন',
    saveResultBtn: 'ফলাফল সংরক্ষণ ও প্রকাশ করুন',
    uploadPdfSheetBtn: 'রেজাল্ট শিট PDF আপলোড করুন',
    autoFailWarning: 'বিঃদ্রঃ কোনো বিষয়ে ৩৩-এর কম নম্বর পেলে সিস্টেম স্বয়ংক্রিয়ভাবে Failed নির্ধারণ করবে।',
    pdfTitleLabel: 'রেজাল্ট শিটের শিরোনাম *',
    selectPdfLabel: 'PDF বা ছবি ফাইল নির্বাচন করুন (সর্বোচ্চ 5MB) *',

    // Notice, Routine & Syllabus
    noticeManagerTitle: 'নোটিশ, ক্লাস রুটিন, পরীক্ষার রুটিন ও সিলেবাস প্রকাশ',
    categoryLabel: 'ক্যাটাগরি নির্বাচন',
    catNotice: 'সাধারণ নোটিশ',
    catClassRoutine: 'ক্লাস রুটিন',
    catExamRoutine: 'পরীক্ষার রুটিন',
    catSyllabus: 'সিলেবাস',
    noticeTitleLabel: 'শিরোনাম (বাংলা) *',
    noticeTitleEnLabel: 'শিরোনাম (ইংরেজি)',
    descriptionLabel: 'সংক্ষিপ্ত বিবরণ',
    breakingToggleLabel: 'হোমপেজের স্ক্রলিং ব্রেকিং নিউজে দেখান',
    attachFileLabel: 'PDF বা ছবি সংযুক্ত করুন (uploads/notices/ এ সেভ হবে)',
    publishNoticeBtn: 'প্রকাশ করুন',
    academicDocsTitle: 'ডাউনলোডযোগ্য ক্লাস রুটিন, পরীক্ষার রুটিন ও সিলেবাস',
    filterByClassLabel: 'শ্রেণি অনুযায়ী দেখুন:',
    allClassesLabel: 'সকল শ্রেণি',
    noDocsMsg: 'এই বিভাগে এখনো কোনো নথি আপলোড করা হয়নি।',

    // Dynamic Settings
    settingsTabLabel: 'প্রতিষ্ঠান ও ডাইনামিক সেটিংস',
    settingsTitle: 'প্রতিষ্ঠানের তথ্য, লোগো ও বাণী ডাইনামিক নিয়ন্ত্রণ',
    settingsSavedMsg: 'সেটিংস সফলভাবে সংরক্ষিত হয়েছে ও ওয়েবসাইটে যুক্ত হয়েছে।',
    saveSettingsBtn: 'সেটিংস সংরক্ষণ করুন',
    resetSettingsBtn: 'ডিফল্ট রিসেট'
  },
  en: {
    // Result Portal Public
    resultPortalTitle: 'Online Examination Results & Dynamic Marksheet',
    resultPortalSub: 'Search by Academic Year, Class, Exam Name, and Roll Number to view or print your marksheet',
    academicYearLabel: 'Academic Year',
    examNameLabel: 'Examination',
    classNameLabel: 'Class',
    rollNoLabel: 'Roll Number',
    rollPlaceholder: 'e.g. 1 or 2',
    searchResultBtn: 'Search Result',
    printMarksheetBtn: 'Print / Download Marksheet',
    printMarksheetLabel: 'Print / Download Marksheet (PDF)',
    noResultFoundMsg: 'No result found matching the selected year, class, exam, and roll number.',
    passedBadge: 'Passed',
    failedBadge: 'Failed',
    totalMarksLabel: 'Total Marks',
    gpaLabel: 'GPA Score',
    statusLabel: 'Result Status',
    subjectCol: 'Subject',
    marksCol: 'Marks Obtained',
    gradeCol: 'Letter Grade',
    gpCol: 'Grade Point',
    pdfSheetsHeading: 'Published Full Class Result Sheets (PDF)',
    downloadFileBtn: 'Download / View',

    // Admin Result Input
    adminResultModeDynamic: 'Dynamic Marksheet Entry',
    adminResultModePdf: 'Upload Full Result Sheet (PDF)',
    studentNameLabel: 'Student Full Name *',
    addSubjectBtn: '+ Add Subject',
    saveResultBtn: 'Calculate & Publish Result',
    uploadPdfSheetBtn: 'Publish Result Sheet PDF',
    autoFailWarning: 'Note: Scoring below 33 in any single subject automatically marks the overall status as Failed.',
    pdfTitleLabel: 'Result Sheet Title *',
    selectPdfLabel: 'Select PDF or Image File (Max 5MB) *',

    // Notice, Routine & Syllabus
    noticeManagerTitle: 'Publish Notices, Class Routines, Exam Routines & Syllabi',
    categoryLabel: 'Select Category',
    catNotice: 'General Notice',
    catClassRoutine: 'Class Routine',
    catExamRoutine: 'Exam Routine',
    catSyllabus: 'Syllabus',
    noticeTitleLabel: 'Title (Bengali) *',
    noticeTitleEnLabel: 'Title (English)',
    descriptionLabel: 'Short Description',
    breakingToggleLabel: 'Show on Homepage Breaking News Ticker',
    attachFileLabel: 'Attach PDF or Image (Saved to uploads/notices/)',
    publishNoticeBtn: 'Publish Item',
    academicDocsTitle: 'Downloadable Class Routines, Exam Routines & Syllabi',
    filterByClassLabel: 'Filter by Class:',
    allClassesLabel: 'All Classes',
    noDocsMsg: 'No documents uploaded in this category yet.',

    // Dynamic Settings
    settingsTabLabel: 'Dynamic Site Settings',
    settingsTitle: 'Dynamic Institution Identity, Logo, Contacts & Leadership Messages',
    settingsSavedMsg: 'Settings saved and updated across the portal.',
    saveSettingsBtn: 'Save Settings',
    resetSettingsBtn: 'Reset Defaults'
  }
} as const;

export function getPortalModulesStrings(lang: Language) {
  return portalModulesStrings[lang];
}
