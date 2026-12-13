import { Language } from '../types';

export const portalStrings = {
  bn: {
    eiinLabel: 'EIIN:',
    madrasahCodeLabel: 'মাদ্রাসা কোড:',
    officePhoneLabel: 'অফিস:',
    adminLoginBtn: 'অ্যাডমিন লগইন',
    onlineApplyBtn: '২০২৭ অনলাইন ভর্তি',
    managementPortalBtn: 'ব্যবস্থাপনা প্যানেল',
    publicWebsiteBtn: 'পাবলিক ওয়েবসাইট',
    logoutBtn: 'লগআউট',

    // Public Navbar (Exactly matching user structure)
    menuHome: 'হোম',
    menuAbout: 'আমাদের সম্পর্কে',
    menuAdmin: 'প্রশাসন',
    menuAcademic: 'একাডেমিক',
    menuAdmission: 'অনলাইন ভর্তি',
    menuNotices: 'নোটিশ',
    menuResults: 'ফলাফল',
    menuGallery: 'গ্যালারি',
    menuContact: 'যোগাযোগ',

    // Ticker
    latestNoticeBadge: 'সর্বশেষ নোটিশ',
    readNoticeAction: 'বিস্তারিত পড়ুন',

    // Main Content (70%)
    historyTitle: 'মাদ্রাসার সংক্ষিপ্ত ইতিহাস ও ঐতিহ্য',
    historyBody1:
      'তালীমুল কুরআন বালিকা দাখিল মাদ্রাসা ০১/০১/২০১৫ খ্রিস্টাব্দে কক্সবাজার সদর উপজেলার খুরুশকুল ইউনিয়নের তেতৈয়া জলিয়া বাপের পাড়ায় দ্বীনি ও আধুনিক শিক্ষার আলোকবর্তিকা হিসেবে প্রতিষ্ঠিত হয়। নারী শিক্ষার প্রসার এবং পবিত্র কুরআন ও সুন্নাহর আদর্শে আলোকিত প্রজন্ম গড়ে তোলাই আমাদের মূল লক্ষ্য।',
    historyBody2:
      'বাংলাদেশ মাদ্রাসা শিক্ষা বোর্ডের পাঠ্যক্রম অনুসরণ করে নূরানি, ইবতেদায়ি ও দাখিল (ষষ্ঠ থেকে দশম শ্রেণি) পর্যায়ে অভিজ্ঞ আলেমা ও স্নাতক শিক্ষকমণ্ডলীর তত্ত্বাবধানে পাঠদান পরিচালিত হয়।',
    readMoreHistoryBtn: 'বিস্তারিত ইতিহাস ও লক্ষ্য পড়ুন',

    // Quick Boxes
    quickBoxTitle: 'প্রয়োজনীয় তথ্য ও দ্রুত সেবা',
    quickStudentsTitle: 'ছাত্র-ছাত্রীদের তথ্য',
    quickStudentsSub: '৪৫০+ অধ্যয়নরত ছাত্রী',
    quickTeachersTitle: 'শিক্ষকবৃন্দ',
    quickTeachersSub: '২৪ জন অভিজ্ঞ শিক্ষক',
    quickRoutineTitle: 'ক্লাস রুটিন',
    quickRoutineSub: 'দৈনিক পাঠদান সময়সূচি',
    quickResultsTitle: 'পরীক্ষার ফলাফল',
    quickResultsSub: 'রোল দিয়ে রেজাল্ট খুঁজুন',

    // Notice Board
    noticeBoardHeader: 'নোটিশ বোর্ড',
    viewAllNoticesBtn: 'সকল নোটিশ দেখুন',
    downloadPdfBtn: 'PDF / প্রিন্ট',
    noticeModalTitle: 'অফিসিয়াল নোটিশ বিবরণী',

    // Right Sidebar (30%)
    chairmanMessageTitle: 'সভাপতির বাণী',
    superMessageTitle: 'সুপারিনটেনডেন্টের বাণী',
    readFullMessageBtn: 'সম্পূর্ণ বাণী পড়ুন',
    govtLinksTitle: 'গুরুত্বপূর্ণ সরকারি লিংক',
    anthemTitle: 'জাতীয় সংগীত',
    anthemPlayBtn: 'জাতীয় সংগীত শুনুন',
    anthemStopBtn: 'থামান',
    anthemLyricsBtn: 'গানের কথা',
    hotlinesTitle: 'জরুরি হটলাইন নম্বর',

    // Result Lookup
    resultLookupTitle: 'পরীক্ষার ফলাফল অনুসন্ধান',
    resultLookupSub: 'ছাত্রীর আইডি (যেমন: TQBM-2026-001) বা রোল নম্বর ও পরীক্ষার সেশন নির্বাচন করে ফলাফল দেখুন',
    searchResultBtn: 'ফলাফল দেখুন',
    studentIdPlaceholder: 'আইডি লিখুন (উদা: TQBM-2026-001)',
    noResultFound: 'উক্ত আইডি বা সেশনের কোনো ফলাফল পাওয়া যায়নি।',

    // Contact & Footer
    contactTitle: 'যোগাযোগ ও অবস্থান',
    sendInquiryBtn: 'বার্তা পাঠান',
    inquirySuccess: 'আপনার বার্তা সফলভাবে অফিসে পৌঁছেছে। শীঘ্রই যোগাযোগ করা হবে।',
    openMapBtn: 'গুগল ম্যাপে অবস্থান দেখুন',
    quickLinksFooter: 'দ্রুত লিংক',
    mapPreviewTitle: 'অবস্থান মানচিত্র',

    // Login Modal
    loginTitle: 'মাদ্রাসা প্রশাসন ও অভিভাবক লগইন',
    loginSubtitle: 'আপনার নির্ধারিত ইমেইল ও পাসওয়ার্ড দিয়ে প্রবেশ করুন অথবা দ্রুত ডেমো অ্যাকাউন্ট নির্বাচন করুন',
    emailLabel: 'ইমেইল ঠিকানা',
    passwordLabel: 'পাসওয়ার্ড',
    loginSubmitBtn: 'প্রবেশ করুন',
    invalidCredentials: 'ইমেইল বা পাসওয়ার্ড সঠিক নয়।',
    quickDemoAccounts: 'দ্রুত পরীক্ষার জন্য অনুমোদিত অ্যাকাউন্ট:',
    demoFillBtn: 'লগইন করুন'
  },
  en: {
    eiinLabel: 'EIIN:',
    madrasahCodeLabel: 'Madrasah Code:',
    officePhoneLabel: 'Office:',
    adminLoginBtn: 'Admin Login',
    onlineApplyBtn: '2027 Online Apply',
    managementPortalBtn: 'Management Portal',
    publicWebsiteBtn: 'Public Website',
    logoutBtn: 'Logout',

    // Public Navbar
    menuHome: 'Home',
    menuAbout: 'About Us',
    menuAdmin: 'Administration',
    menuAcademic: 'Academic',
    menuAdmission: 'Online Admission',
    menuNotices: 'Notices',
    menuResults: 'Results',
    menuGallery: 'Gallery',
    menuContact: 'Contact',

    // Ticker
    latestNoticeBadge: 'Latest Notice',
    readNoticeAction: 'Read Details',

    // Main Content (70%)
    historyTitle: 'Brief History & Heritage of the Madrasah',
    historyBody1:
      "Talimul Quran Girls' Dakhil Madrasah was established on 01/01/2015 at Tetoiya Jalia Baper Para, Khurushkul, Cox's Bazar Sadar as a dedicated center uniting Quranic scholarship and modern general education for girls.",
    historyBody2:
      'Following the Bangladesh Madrasah Education Board (BMEB) curriculum, qualified Islamic scholars and university graduates guide students across Noorani, Ibteda\'i, and Dakhil (Classes 6–10) levels.',
    readMoreHistoryBtn: 'Read Full History & Mission',

    // Quick Boxes
    quickBoxTitle: 'Quick Information & Services',
    quickStudentsTitle: 'Student Records',
    quickStudentsSub: '450+ Enrolled Students',
    quickTeachersTitle: 'Faculty Directory',
    quickTeachersSub: '24 Qualified Educators',
    quickRoutineTitle: 'Class Routine',
    quickRoutineSub: 'Daily Academic Schedule',
    quickResultsTitle: 'Exam Results',
    quickResultsSub: 'Search by Student ID',

    // Notice Board
    noticeBoardHeader: 'Official Notice Board',
    viewAllNoticesBtn: 'View All Notices',
    downloadPdfBtn: 'PDF / Print',
    noticeModalTitle: 'Official Notice Details',

    // Right Sidebar (30%)
    chairmanMessageTitle: "Chairman's Message",
    superMessageTitle: "Superintendent's Message",
    readFullMessageBtn: 'Read Full Message',
    govtLinksTitle: 'Important Government Links',
    anthemTitle: 'National Anthem',
    anthemPlayBtn: 'Play National Anthem',
    anthemStopBtn: 'Stop',
    anthemLyricsBtn: 'Lyrics',
    hotlinesTitle: 'Emergency Hotlines',

    // Result Lookup
    resultLookupTitle: 'Examination Result Lookup',
    resultLookupSub: 'Enter Student ID (e.g. TQBM-2026-001) and select exam term to view official marksheet',
    searchResultBtn: 'Search Result',
    studentIdPlaceholder: 'Enter ID (e.g. TQBM-2026-001)',
    noResultFound: 'No examination record found for the selected Student ID and term.',

    // Contact & Footer
    contactTitle: 'Contact & Campus Location',
    sendInquiryBtn: 'Send Message',
    inquirySuccess: 'Your message has been submitted to the administration office.',
    openMapBtn: 'Open in Google Maps',
    quickLinksFooter: 'Quick Links',
    mapPreviewTitle: 'Campus Location Map',

    // Login Modal
    loginTitle: 'Madrasah Administration & Guardian Login',
    loginSubtitle: 'Sign in with your assigned credentials or select a verified institutional demo account',
    emailLabel: 'Email Address',
    passwordLabel: 'Password',
    loginSubmitBtn: 'Sign In',
    invalidCredentials: 'Invalid email or password.',
    quickDemoAccounts: 'Verified Quick Sign-In Accounts:',
    demoFillBtn: 'Sign In'
  }
} as const;

export function getPortalStrings(lang: Language) {
  return portalStrings[lang];
}
