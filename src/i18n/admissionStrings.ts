import { Language } from '../types';

export const admissionStrings = {
  bn: {
    pageTitle: 'অনলাইন ভর্তি ও ট্র্যাকিং পোর্টাল — ২০২৭ শিক্ষাবর্ষ',
    pageSubtitle: 'তালীমুল কুরআন বালিকা দাখিল মাদ্রাসা · ইবতেদায়ী ১ম থেকে দাখিল ৯ম শ্রেণি',
    tabNewApplication: 'নতুন ভর্তি আবেদন ফরম',
    tabCheckStatus: 'আবেদনের স্ট্যাটাস ও প্রবেশপত্র',
    circularClosedMsg: 'বর্তমানে ২০২৭ শিক্ষাবর্ষের অনলাইন ভর্তি কার্যক্রম বন্ধ রয়েছে। বিস্তারিত জানতে অফিসে যোগাযোগ করুন।',
    circularOpenBadge: 'ভর্তি চলছে · আবেদনের সময়সীমা:',

    secStudentInfo: '১. শিক্ষার্থীর তথ্য',
    secAcademicInfo: '২. একাডেমিক তথ্য',
    secGuardianInfo: '৩. অভিভাবক ও ঠিকানার তথ্য',
    secDocuments: '৪. ছবি ও সনদপত্র আপলোড',

    studentNameBn: 'শিক্ষার্থীর নাম (বাংলায়) *',
    studentNameEn: 'শিক্ষার্থীর নাম (ইংরেজিতে) *',
    dobLabel: 'জন্ম তারিখ *',
    birthRegLabel: 'জন্ম নিবন্ধন নম্বর (১৭ ডিজিট) *',
    genderLabel: 'লিঙ্গ',
    genderFemale: 'ছাত্রী (মহিলা)',
    genderMale: 'ছাত্র (পুরুষ)',
    bloodGroupLabel: 'রক্তের গ্রুপ',

    targetClassLabel: 'ভর্তিচ্ছু শ্রেণি *',
    groupLabel: 'বিভাগ (দাখিল ৯ম শ্রেণির জন্য)',
    groupGeneral: 'সাধারণ বিভাগ',
    groupScience: 'বিজ্ঞান বিভাগ',
    groupNA: 'প্রযোজ্য নয় (১ম–৮ম শ্রেণি)',
    prevSchoolLabel: 'পূর্ববর্তী প্রতিষ্ঠানের নাম',
    prevRollGpaLabel: 'সর্বশেষ শ্রেণির রোল / জিপিএ',

    fatherNameLabel: 'পিতার নাম *',
    fatherNidLabel: 'পিতার NID নম্বর',
    motherNameLabel: 'মাতার নাম *',
    motherNidLabel: 'মাতার NID নম্বর',
    phoneLabel: 'অভিভাবকের সচল মোবাইল নম্বর *',
    presentAddrLabel: 'বর্তমান ঠিকানা *',
    permanentAddrLabel: 'স্থায়ী ঠিকানা *',
    sameAsPresent: 'বর্তমান ঠিকানার অনুরূপ',

    photoUploadLabel: 'পাসপোর্ট সাইজের রঙিন ছবি (সর্বোচ্চ 500KB, JPG/PNG) *',
    birthCertUploadLabel: 'জন্ম নিবন্ধন সনদের কপি (JPG/PNG/PDF, সর্বোচ্চ 2MB)',
    submitBtn: 'আবেদন দাখিল ও ট্র্যাকিং আইডি তৈরি করুন',

    errBirthRegDigits: 'জন্ম নিবন্ধন নম্বর অবশ্যই ১৭ ডিজিটের হতে হবে।',
    errDuplicateBirthReg: 'এই জন্ম নিবন্ধন নম্বর দিয়ে ২০২৭ শিক্ষাবর্ষে ইতিমধ্যে আবেদন করা হয়েছে!',
    errPhotoRequired: 'দয়া করে শিক্ষার্থীর বৈধ পাসপোর্ট সাইজের ছবি (JPG/PNG) আপলোড করুন।',

    statusLookupTitle: 'ট্র্যাকিং আইডি দিয়ে আবেদনের অবস্থা যাচাই করুন',
    statusLookupHint: 'উদাহরণ: ADM-2027-001 অথবা ADM-2027-002 লিখে যাচাই করুন',
    trackingPlaceholder: 'ট্র্যাকিং আইডি বা জন্ম নিবন্ধন নম্বর লিখুন...',
    searchBtn: 'স্ট্যাটাস দেখুন',
    notFoundMsg: 'কোনো ভর্তি আবেদন খুঁজে পাওয়া যায়নি। সঠিক ট্র্যাকিং আইডি দিন।',
    printAdmitBtn: 'আবেদন কপি / প্রবেশপত্র প্রিন্ট (PDF)',

    statusPending: 'অপেক্ষমাণ (Pending)',
    statusApproved: 'গৃহীত (Approved)',
    statusRejected: 'বাতিল (Rejected)',

    slipTitle: 'অনলাইন ভর্তি আবেদন কপি ও প্রবেশপত্র — ২০২৭',
    adminTabLabel: 'অনলাইন ভর্তি ও সার্কুলার (২০২৭)',
    circularConfigTitle: '২০২৭ শিক্ষাবর্ষের ভর্তি সার্কুলার নিয়ন্ত্রণ',
    circularActiveLabel: 'অনলাইন ভর্তি চালু রাখুন',
    startDateLabel: 'শুরুর তারিখ',
    endDateLabel: 'শেষ তারিখ',
    saveCircularBtn: 'সার্কুলার সংরক্ষণ করুন',
    approveBtn: 'অনুমোদন (Approve)',
    rejectBtn: 'বাতিল (Reject)'
  },
  en: {
    pageTitle: 'Online Admission & Tracking Portal — Session 2027',
    pageSubtitle: "Talimul Quran Girls' Dakhil Madrasah · Classes 1 to Dakhil 9",
    tabNewApplication: 'New Admission Application Form',
    tabCheckStatus: 'Check Status & Admit Card',
    circularClosedMsg: 'Online admissions for Academic Session 2027 are currently closed. Please contact the office.',
    circularOpenBadge: 'Admissions Open · Deadline:',

    secStudentInfo: '1. Student Information',
    secAcademicInfo: '2. Academic Information',
    secGuardianInfo: '3. Guardian & Address Details',
    secDocuments: '4. Photo & Document Upload',

    studentNameBn: 'Student Name (in Bengali) *',
    studentNameEn: 'Student Name (in English) *',
    dobLabel: 'Date of Birth *',
    birthRegLabel: 'Birth Registration No (17 Digits) *',
    genderLabel: 'Gender',
    genderFemale: 'Female',
    genderMale: 'Male',
    bloodGroupLabel: 'Blood Group',

    targetClassLabel: 'Applying for Class *',
    groupLabel: 'Academic Group (For Dakhil Class 9)',
    groupGeneral: 'General',
    groupScience: 'Science',
    groupNA: 'Not Applicable (Classes 1–8)',
    prevSchoolLabel: 'Previous Institution Name',
    prevRollGpaLabel: 'Last Class Roll / GPA',

    fatherNameLabel: "Father's Name *",
    fatherNidLabel: "Father's NID Number",
    motherNameLabel: "Mother's Name *",
    motherNidLabel: "Mother's NID Number",
    phoneLabel: 'Active Guardian Mobile Number *',
    presentAddrLabel: 'Present Address *',
    permanentAddrLabel: 'Permanent Address *',
    sameAsPresent: 'Same as present address',

    photoUploadLabel: 'Passport Size Color Photo (Max 500KB, JPG/PNG) *',
    birthCertUploadLabel: 'Birth Certificate Copy (JPG/PNG/PDF, Max 2MB)',
    submitBtn: 'Submit Application & Generate Tracking ID',

    errBirthRegDigits: 'Birth Registration Number must be exactly 17 digits.',
    errDuplicateBirthReg: 'An application with this Birth Registration Number already exists for Session 2027!',
    errPhotoRequired: 'Please upload a valid passport-size student photo (JPG/PNG).',

    statusLookupTitle: 'Check Application Status by Tracking ID',
    statusLookupHint: 'Try example: ADM-2027-001 or ADM-2027-002',
    trackingPlaceholder: 'Enter Tracking ID or Birth Reg No...',
    searchBtn: 'Check Status',
    notFoundMsg: 'No admission record found. Please verify your Tracking ID.',
    printAdmitBtn: 'Print Application / Admit Card (PDF)',

    statusPending: 'Pending',
    statusApproved: 'Approved',
    statusRejected: 'Rejected',

    slipTitle: 'Online Admission Application & Admit Card — 2027',
    adminTabLabel: 'Online Admissions & Circular (2027)',
    circularConfigTitle: 'Academic Session 2027 Admission Circular Control',
    circularActiveLabel: 'Keep Online Admission Open',
    startDateLabel: 'Start Date',
    endDateLabel: 'End Date',
    saveCircularBtn: 'Save Circular Settings',
    approveBtn: 'Approve',
    rejectBtn: 'Reject'
  }
} as const;

export function getAdmissionStrings(lang: Language) {
  return admissionStrings[lang];
}
