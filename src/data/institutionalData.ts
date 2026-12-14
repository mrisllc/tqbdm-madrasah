import { TeacherProfile, RoutineSlot } from '../types';

export const institutionProfile = {
  nameBn: 'তালীমুল কুরআন বালিকা দাখিল মাদ্রাসা',
  nameAr: 'تعليم القرآن بنات داخل مدرسة',
  nameEn: "Talimul Quran Girls' Dakhil Madrasah",
  eiin: '138492',
  madrasahCode: '54210',
  establishedYear: '2015',
  establishedDateBn: '০১/০১/২০১৫',
  establishedDateEn: '01/01/2015',
  phone: '+880 1700-000000',
  officePhoneBn: '০১৭০০-০০০০০০',
  email: 'info@tqbm-madrasah.edu.bd',
  addressBn: 'তেতৈয়া জলিয়া বাপের পাড়া, খুরুশকুল, কক্সবাজার সদর, কক্সবাজার',
  addressEn: "Tetoiya Jalia Baper Para, Khurushkul, Cox's Bazar Sadar, Cox's Bazar",
  officeHoursBn: 'শনিবার - বৃহস্পতিবার: সকাল ৮:০০ টা থেকে বিকাল ৩:৩০ টা',
  officeHoursEn: 'Saturday - Thursday: 8:00 AM to 3:30 PM'
};

export const heroSlides = [
  {
    id: 'slide_1',
    image: './images/campus-hero.jpg',
    titleBn: 'দ্বীনি ও আধুনিক শিক্ষার সমন্বয়ে আদর্শ দাখিল মাদ্রাসা',
    titleEn: 'An Ideal Dakhil Madrasah Uniting Islamic Heritage and Modern Education',
    subtitleBn: 'তেতৈয়া জলিয়া বাপের পাড়া, খুরুশকুল, কক্সবাজার সদর · স্থাপিত: ০১/০১/২০১৫ খ্রিস্টাব্দ',
    subtitleEn: "Tetoiya Jalia Baper Para, Khurushkul, Cox's Bazar Sadar · Established 01/01/2015"
  },
  {
    id: 'slide_2',
    image: './images/classroom-hero.jpg',
    titleBn: 'বিশুদ্ধ কুরআন তিলাওয়াত ও তাজবীদ ভিত্তিক পাঠদান',
    titleEn: 'Authentic Quranic Recitation, Tajweed & National Curriculum',
    subtitleBn: 'নূরানি, ইবতেদায়ি এবং দাখিল (ষষ্ঠ থেকে দশম শ্রেণি) পর্যায়ে নিয়মিত ক্লাস ও মূল্যায়ন',
    subtitleEn: 'Structured classroom guidance across Noorani, Ibteda\'i, and Dakhil divisions'
  },
  {
    id: 'slide_3',
    image: './images/library-hero.jpg',
    titleBn: 'সমৃদ্ধ ইসলামি ও সাধারণ পাঠাগার ও গবেষণামুখী পরিবেশ',
    titleEn: 'Well-Equipped Islamic & Academic Library for Focused Study',
    subtitleBn: 'আরবি, বাংলা, ইংরেজি ও বিজ্ঞান বিষয়ের সহায়ক গ্রন্থ ও শান্তিপূর্ণ অধ্যয়ন কক্ষ',
    subtitleEn: 'Reference books in Arabic, Bengali, English, and Sciences in a serene environment'
  }
];

export const leadershipMessages = {
  chairman: {
    nameBn: 'আলহাজ্ব মাওলানা নুরুল হুদা',
    nameEn: 'Al-Hajj Maulana Nurul Huda',
    titleBn: 'সভাপতি, পরিচালনা কমিটি',
    titleEn: 'Chairman, Managing Committee',
    image: './images/chairman.jpg',
    shortBn: 'নারী শিক্ষার প্রসার ও দ্বীনি মূল্যবোধের বিকাশে তালীমুল কুরআন বালিকা দাখিল মাদ্রাসা কক্সবাজার সদরে এক আলোকবর্তিকা হিসেবে কাজ করে যাচ্ছে।',
    shortEn: "Talimul Quran Girls' Dakhil Madrasah serves as a beacon of moral discipline and modern academic excellence in Cox's Bazar Sadar.",
    fullBn: 'বিসমিল্লাহির রাহমানির রাহিম। সুশিক্ষিত ও নৈতিক মূল্যবোধসম্পন্ন নারী জাতি গঠনে দ্বীনি শিক্ষার পাশাপাশি আধুনিক সাধারণ শিক্ষার বিকল্প নেই। তেতৈয়া জলিয়া বাপের পাড়া, খুরুশকুলে প্রতিষ্ঠিত এই মাদ্রাসাটি দীর্ঘদিন ধরে এলাকার কন্যা সন্তানদের নিরাপদ পরিবেশে ইলমে দ্বীন ও বোর্ড পাঠ্যক্রমের শ্রেষ্ঠ সমন্বয়ে শিক্ষা দিয়ে আসছে। আমি সকল অভিভাবক, শিক্ষক ও শুভাকাঙ্ক্ষীর সার্বিক সহযোগিতা কামনা করি।',
    fullEn: 'Bismillahir Rahmanir Rahim. Empowering young women with authentic Islamic values alongside strong national curriculum competencies is vital for society. Our madrasah in Khurushkul continues to provide a safe, disciplined, and inspiring educational environment. I extend my gratitude to parents, dedicated educators, and well-wishers.'
  },
  superintendent: {
    nameBn: 'মাওলানা রফিকুল ইসলাম',
    nameEn: 'Maulana Rafiqul Islam',
    titleBn: 'সুপারিনটেনডেন্ট (অধ্যক্ষ)',
    titleEn: 'Superintendent (Principal)',
    image: './images/superintendent.jpg',
    shortBn: 'বিশুদ্ধ কুরআন তিলাওয়াত, নিয়মিত হাজিরা এবং শতভাগ বোর্ড পরীক্ষার প্রস্তুতি নিশ্চিত করাই আমাদের প্রধান অঙ্গীকার।',
    shortEn: 'Ensuring authentic Quranic recitation, daily attendance discipline, and 100% board exam readiness is our foremost commitment.',
    fullBn: 'আসসালামু আলাইকুম। একজন শিক্ষার্থীর চরিত্র গঠন ও মেধার পূর্ণ বিকাশে শিক্ষক, শিক্ষার্থী ও অভিভাবকের ত্রিপক্ষীয় সমন্বয় অপরিহার্য। আমাদের মাদ্রাসায় ডিজিটাল হাজিরা, নির্ভুল ফলাফল প্রকাশ ও অভিভাবকদের সরাসরি মতামত গ্রহণের আধুনিক ব্যবস্থা চালু রয়েছে। মহান আল্লাহ আমাদের এই দ্বীনি খেদমত কবুল করুন।',
    fullEn: 'Assalamu Alaikum. Holistic development of every student relies on close collaboration between teachers, students, and guardians. Through digital attendance tracking, transparent examinations, and responsive parent engagement, we strive for excellence in both Deen and Duniya.'
  }
};

export const teachersDirectory: TeacherProfile[] = [
  {
    id: 'tch_1',
    nameBn: 'মাওলানা রফিকুল ইসলাম',
    nameEn: 'Maulana Rafiqul Islam',
    designationBn: 'সুপারিনটেনডেন্ট (অধ্যক্ষ)',
    designationEn: 'Superintendent (Principal)',
    qualificationBn: 'কামিল (তাফসির ও হাদিস), এম.এ (ইসলামিক স্টাডিজ)',
    qualificationEn: 'Kamil (Tafsir & Hadith), M.A. in Islamic Studies',
    departmentBn: 'প্রশাসন ও দাখিল তাফসির',
    departmentEn: 'Administration & Tafsir',
    phone: '01711-000001',
    joinedYear: 2015
  },
  {
    id: 'tch_2',
    nameBn: 'মুয়াল্লিমা ফাতেমা বেগম',
    nameEn: 'Muallima Fatema Begum',
    designationBn: 'সহকারী সুপার ও সিনিয়র শিক্ষিকা',
    designationEn: 'Assistant Superintendent & Senior Teacher',
    qualificationBn: 'কামিল (ফিকহ), বি.এড',
    qualificationEn: 'Kamil (Fiqh), B.Ed.',
    departmentBn: 'কুরআন মাজীদ ও তাজবীদ',
    departmentEn: 'Quran Majid & Tajweed',
    phone: '01711-000002',
    joinedYear: 2015
  },
  {
    id: 'tch_3',
    nameBn: 'মাওলানা আব্দুল হক',
    nameEn: 'Maulana Abdul Haque',
    designationBn: 'সহকারী মৌলভী (আরবি)',
    designationEn: 'Assistant Moulvi (Arabic)',
    qualificationBn: 'ফাজিল ও কামিল (আরবি সাহিত্য)',
    qualificationEn: 'Fazil & Kamil (Arabic Literature)',
    departmentBn: 'আরবি ভাষা ও ব্যাকরণ',
    departmentEn: 'Arabic Language & Grammar',
    phone: '01711-000004',
    joinedYear: 2016
  },
  {
    id: 'tch_4',
    nameBn: 'তাসনিম আক্তার',
    nameEn: 'Tasnim Akter',
    designationBn: 'সহকারী শিক্ষিকা (ইংরেজি)',
    designationEn: 'Assistant Teacher (English)',
    qualificationBn: 'এম.এ (ইংরেজি সাহিত্য)',
    qualificationEn: 'M.A. in English Literature',
    departmentBn: 'ইংরেজি ভাষা বিভাগ',
    departmentEn: 'English Department',
    phone: '01711-000005',
    joinedYear: 2019
  },
  {
    id: 'tch_5',
    nameBn: 'রোকেয়া খাতুন',
    nameEn: 'Rokeya Khatun',
    designationBn: 'সহকারী শিক্ষিকা (বাংলা ও সমাজ)',
    designationEn: 'Assistant Teacher (Bengali & Social Science)',
    qualificationBn: 'এম.এ (বাংলা), বি.এড',
    qualificationEn: 'M.A. in Bengali, B.Ed.',
    departmentBn: 'বাংলা ও সামাজিক বিজ্ঞান',
    departmentEn: 'Bengali & Social Studies',
    phone: '01711-000006',
    joinedYear: 2018
  },
  {
    id: 'tch_6',
    nameBn: 'মাহমুদুল হাসান',
    nameEn: 'Mahmudul Hasan',
    designationBn: 'সহকারী শিক্ষক (গণিত ও বিজ্ঞান)',
    designationEn: 'Assistant Teacher (Mathematics & Science)',
    qualificationBn: 'বি.এসসি (সম্মান), এম.এসসি (গণিত)',
    qualificationEn: 'B.Sc. (Hons), M.Sc. in Mathematics',
    departmentBn: 'গণিত ও সাধারণ বিজ্ঞান',
    departmentEn: 'Mathematics & Science',
    phone: '01711-000007',
    joinedYear: 2020
  }
];

export const classRoutineSlots: RoutineSlot[] = [
  {
    id: 'rt_1',
    className: 'Class 8 (Dakhil)',
    classNameBn: 'অষ্টম শ্রেণি (দাখিল শাখা)',
    period: '1st',
    timeBn: 'সকাল ৮:৩০ - ৯:১৫',
    timeEn: '08:30 AM - 09:15 AM',
    subjectBn: 'কুরআন মাজীদ ও তাজবীদ',
    subjectEn: 'Quran Majid & Tajweed',
    teacherBn: 'মুয়াল্লিমা ফাতেমা বেগম',
    teacherEn: 'Muallima Fatema Begum'
  },
  {
    id: 'rt_2',
    className: 'Class 8 (Dakhil)',
    classNameBn: 'অষ্টম শ্রেণি (দাখিল শাখা)',
    period: '2nd',
    timeBn: 'সকাল ৯:১৫ - ১০:০০',
    timeEn: '09:15 AM - 10:00 AM',
    subjectBn: 'আরবি ভাষা ও ব্যাকরণ',
    subjectEn: 'Arabic Language & Grammar',
    teacherBn: 'মাওলানা আব্দুল হক',
    teacherEn: 'Maulana Abdul Haque'
  },
  {
    id: 'rt_3',
    className: 'Class 8 (Dakhil)',
    classNameBn: 'অষ্টম শ্রেণি (দাখিল শাখা)',
    period: '3rd',
    timeBn: 'সকাল ১০:০০ - ১০:৪৫',
    timeEn: '10:00 AM - 10:45 AM',
    subjectBn: 'ইংরেজি ভাষা',
    subjectEn: 'English Language',
    teacherBn: 'তাসনিম আক্তার',
    teacherEn: 'Tasnim Akter'
  },
  {
    id: 'rt_4',
    className: 'Class 8 (Dakhil)',
    classNameBn: 'অষ্টম শ্রেণি (দাখিল শাখা)',
    period: '4th',
    timeBn: 'বেলা ১১:০০ - ১১:৪৫',
    timeEn: '11:00 AM - 11:45 AM',
    subjectBn: 'সাধারণ গণিত',
    subjectEn: 'General Mathematics',
    teacherBn: 'মাহমুদুল হাসান',
    teacherEn: 'Mahmudul Hasan'
  },
  {
    id: 'rt_5',
    className: 'Class 8 (Dakhil)',
    classNameBn: 'অষ্টম শ্রেণি (দাখিল শাখা)',
    period: '5th',
    timeBn: 'বেলা ১১:৪৫ - ১২:৩০',
    timeEn: '11:45 AM - 12:30 PM',
    subjectBn: 'বাংলা সাহিত্য ও ব্যাকরণ',
    subjectEn: 'Bengali Literature',
    teacherBn: 'রোকেয়া খাতুন',
    teacherEn: 'Rokeya Khatun'
  }
];

export const govtLinks = [
  {
    id: 'gov_1',
    titleBn: 'বাংলাদেশ মাদ্রাসা শিক্ষা বোর্ড (BMEB)',
    titleEn: 'Bangladesh Madrasah Education Board (BMEB)',
    url: 'https://bmeb.gov.bd'
  },
  {
    id: 'gov_2',
    titleBn: 'মাদ্রাসা শিক্ষা অধিদপ্তর (DME)',
    titleEn: 'Directorate of Madrasah Education (DME)',
    url: 'https://dme.gov.bd'
  },
  {
    id: 'gov_3',
    titleBn: 'কারিগরি ও মাদ্রাসা শিক্ষা বিভাগ',
    titleEn: 'Technical and Madrasah Education Division',
    url: 'https://tmed.gov.bd'
  },
  {
    id: 'gov_4',
    titleBn: 'জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ড (NCTB)',
    titleEn: 'National Curriculum & Textbook Board (NCTB)',
    url: 'https://nctb.gov.bd'
  },
  {
    id: 'gov_5',
    titleBn: 'ই-বোর্ড রেজাল্ট পোর্টাল',
    titleEn: 'E-Board Result Portal',
    url: 'https://eboardresults.com'
  }
];

export const emergencyHotlines = [
  {
    id: 'hot_1',
    codeBn: '৯৯৯',
    codeEn: '999',
    labelBn: 'জাতীয় জরুরি সেবা (পুলিশ/ফায়ার/অ্যাম্বুলেন্স)',
    labelEn: 'National Emergency (Police/Fire/Ambulance)'
  },
  {
    id: 'hot_2',
    codeBn: '৩৩৩',
    codeEn: '333',
    labelBn: 'সরকারি তথ্য ও নাগরিক সেবা',
    labelEn: 'Government Info & Citizen Services'
  },
  {
    id: 'hot_3',
    codeBn: '১০৯',
    codeEn: '109',
    labelBn: 'নারী ও শিশু নির্যাতন প্রতিরোধ',
    labelEn: 'Women & Child Abuse Prevention'
  },
  {
    id: 'hot_4',
    codeBn: '১০৯৮',
    codeEn: '1098',
    labelBn: 'চাইল্ড হেল্পলাইন বাংলাদেশ',
    labelEn: 'Child Helpline Bangladesh'
  },
  {
    id: 'hot_5',
    codeBn: '১৬২৬৩',
    codeEn: '16263',
    labelBn: 'স্বাস্থ্য বাতায়ন (২৪/৭ চিকিৎসা পরামর্শ)',
    labelEn: 'Shasthyo Batayon (24/7 Health Advice)'
  },
  {
    id: 'hot_6',
    codeBn: '১৬১৬৩',
    codeEn: '16163',
    labelBn: 'ফায়ার সার্ভিস ও সিভিল ডিফেন্স',
    labelEn: 'Fire Service & Civil Defence'
  },
  {
    id: 'hot_7',
    codeBn: '১০৯০',
    codeEn: '1090',
    labelBn: 'দুর্যোগের আগাম সতর্কবার্তা (আবহাওয়া)',
    labelEn: 'Disaster & Cyclone Early Warning'
  },
  {
    id: 'hot_8',
    codeBn: '১০৬',
    codeEn: '106',
    labelBn: 'দুর্নীতি দমন কমিশন (দুদক)',
    labelEn: 'Anti-Corruption Commission (ACC)'
  },
  {
    id: 'hot_9',
    codeBn: '১০৫',
    codeEn: '105',
    labelBn: 'জাতীয় পরিচয়পত্র (NID) তথ্য সেবা',
    labelEn: 'National ID (NID) Helpline'
  },
  {
    id: 'hot_10',
    codeBn: '১৬৪৩০',
    codeEn: '16430',
    labelBn: 'জাতীয় আইনগত সহায়তা সেবা',
    labelEn: 'National Legal Aid Helpline'
  }
];

export const emergencyPortalLinks = [
  {
    id: 'epl_1',
    labelBn: 'বাংলাদেশ জাতীয় তথ্য বাতায়ন',
    labelEn: 'Bangladesh National Portal',
    url: 'https://bangladesh.gov.bd'
  },
  {
    id: 'epl_2',
    labelBn: 'কক্সবাজার জেলা পোর্টাল',
    labelEn: "Cox's Bazar District Portal",
    url: 'https://coxsbazar.gov.bd'
  },
  {
    id: 'epl_sadar_parishad',
    labelBn: 'কক্সবাজার সদর উপজেলা পরিষদ',
    labelEn: "Cox's Bazar Sadar Upazila Parishad",
    url: 'https://sadar.coxsbazar.gov.bd'
  },
  {
    id: 'epl_zila_parishad',
    labelBn: 'কক্সবাজার জেলা পরিষদ',
    labelEn: "Cox's Bazar District Parishad",
    url: 'https://jelaporishod.coxsbazar.gov.bd'
  },
  {
    id: 'epl_khurushkul',
    labelBn: 'খুরুশকুল ইউনিয়ন পরিষদ',
    labelEn: 'Khurushkul Union Parishad',
    url: 'https://khurushkulup.smartunionbd.com'
  },
  {
    id: 'epl_3',
    labelBn: 'অনলাইন জন্ম ও মৃত্যু নিবন্ধন (BDRIS)',
    labelEn: 'Birth & Death Registration (BDRIS)',
    url: 'https://bdris.gov.bd'
  },
  {
    id: 'epl_4',
    labelBn: 'প্রধানমন্ত্রীর শিক্ষা সহায়তা ট্রাস্ট (উপবৃত্তি)',
    labelEn: 'Education Assistance Trust (Stipends)',
    url: 'https://pmeat.gov.bd'
  },
  {
    id: 'epl_5',
    labelBn: 'শিক্ষক বাতায়ন',
    labelEn: 'Teachers Portal (Shikkhok Batayon)',
    url: 'https://teachers.gov.bd'
  },
  {
    id: 'epl_6',
    labelBn: 'মাইগভ (MyGov) নাগরিক সেবা',
    labelEn: 'MyGov Citizen Services',
    url: 'https://mygov.bd'
  }
];

export const galleryItems = [
  {
    id: 'gal_1',
    image: './images/campus-hero.jpg',
    titleBn: 'মাদ্রাসা মূল ভবন ও সবুজ প্রাঙ্গণ',
    titleEn: 'Main Madrasah Campus & Green Courtyard',
    captionBn: 'তেতৈয়া জলিয়া বাপের পাড়া, খুরুশকুল ক্যাম্পাস',
    captionEn: 'Tetoiya Jalia Baper Para, Khurushkul Campus'
  },
  {
    id: 'gal_2',
    image: './images/classroom-hero.jpg',
    titleBn: 'কুরআন তিলাওয়াত ও তাজবীদ শ্রেণিকক্ষ',
    titleEn: 'Quran Recitation & Tajweed Classroom',
    captionBn: 'সকালের পবিত্র কুরআন পাঠ ও তাজবীদ অনুশীলন',
    captionEn: 'Morning Quranic recitation and Tajweed guided learning'
  },
  {
    id: 'gal_3',
    image: './images/library-hero.jpg',
    titleBn: 'মাদ্রাসা পাঠাগার ও অধ্যয়ন কক্ষ',
    titleEn: 'Madrasah Library & Research Hall',
    captionBn: 'তাফসির, হাদিস ও জাতীয় শিক্ষাক্রমের গ্রন্থসম্ভার',
    captionEn: 'Tafsir, Hadith, and national curriculum textbook collection'
  }
];

export const admissionClassOptions = [
  { value: 'Nursery', labelBn: 'প্লে / নার্সারি', labelEn: 'Play / Nursery' },
  { value: 'Class 1', labelBn: 'প্রথম শ্রেণি (নূরানি)', labelEn: 'Class 1 (Noorani)' },
  { value: 'Class 2', labelBn: 'দ্বিতীয় শ্রেণি (নূরানি)', labelEn: 'Class 2 (Noorani)' },
  { value: 'Class 3', labelBn: 'তৃতীয় শ্রেণি (নূরানি)', labelEn: 'Class 3 (Noorani)' },
  { value: 'Class 4', labelBn: 'চতুর্থ শ্রেণি (ইবতেদায়ি)', labelEn: "Class 4 (Ibteda'i)" },
  { value: 'Class 5', labelBn: 'পঞ্চম শ্রেণি (ইবতেদায়ি)', labelEn: "Class 5 (Ibteda'i)" },
  { value: 'Class 6', labelBn: 'ষষ্ঠ শ্রেণি (দাখিল)', labelEn: 'Class 6 (Dakhil)' },
  { value: 'Class 7', labelBn: 'সপ্তম শ্রেণি (দাখিল)', labelEn: 'Class 7 (Dakhil)' },
  { value: 'Class 8', labelBn: 'অষ্টম শ্রেণি (দাখিল)', labelEn: 'Class 8 (Dakhil)' },
  { value: 'Class 9', labelBn: 'নবম শ্রেণি (দাখিল)', labelEn: 'Class 9 (Dakhil)' }
];

