export type GalleryCategory = 'EVENTS' | 'ACADEMICS' | 'CAMPUS';

export interface GalleryPhotoItem {
  id: string;
  image: string;
  category: GalleryCategory;
  titleBn: string;
  titleEn: string;
  captionBn: string;
  captionEn: string;
}

export const galleryPhotos: GalleryPhotoItem[] = [
  {
    id: 'gal_qirat',
    image: './images/event-qirat.jpg',
    category: 'EVENTS',
    titleBn: 'বার্ষিক ক্বিরাত প্রতিযোগিতা',
    titleEn: 'Annual Quran Recitation (Qirat) Competition',
    captionBn: 'বিশুদ্ধ তাজবীদ ও সুরেলা কণ্ঠে কুরআন তিলাওয়াত প্রতিযোগিতা',
    captionEn: 'Students presenting Tajweed-guided Quran recitation on the annual stage'
  },
  {
    id: 'gal_prize',
    image: './images/event-prize.jpg',
    category: 'EVENTS',
    titleBn: 'বার্ষিক পুরস্কার বিতরণী ও সংবর্ধনা',
    titleEn: 'Annual Prize Distribution Ceremony',
    captionBn: 'কৃতী শিক্ষার্থীদের মাঝে ক্রেস্ট ও মূল্যবান গ্রন্থ পুরস্কার প্রদান',
    captionEn: 'Awarding crests and merit prizes to top-performing students'
  },
  {
    id: 'gal_book_fest',
    image: './images/event-book-festival.jpg',
    category: 'EVENTS',
    titleBn: 'নতুন শিক্ষাবর্ষের বই বিতরণ উৎসব',
    titleEn: 'New Academic Year Book Distribution Festival',
    captionBn: 'জানুয়ারি শিক্ষাবর্ষের প্রথম দিনে নতুন পাঠ্যবই হাতে শিক্ষার্থীদের আনন্দ',
    captionEn: 'Joyful students receiving new textbooks on opening day of the session'
  },
  {
    id: 'gal_hamd_naat',
    image: './images/event-hamd-naat.jpg',
    category: 'EVENTS',
    titleBn: 'ইসলামী সাংস্কৃতিক ও হামদ-নাত অনুষ্ঠান',
    titleEn: 'Islamic Cultural & Hamd-Naat Program',
    captionBn: 'ইসলামী সংগীত, হামদ ও নাতে রাসূল (সা.) পরিবেশনা',
    captionEn: 'Annual student recitations of Hamd, Naat, and Islamic poetry'
  },
  {
    id: 'gal_hifz',
    image: './images/event-hifz.jpg',
    category: 'ACADEMICS',
    titleBn: 'হিফজুল কুরআন সমাপনী ও দোয়া মাহফিল',
    titleEn: 'Hifzul Quran Completion & Dua Mahfil',
    captionBn: 'পবিত্র কুরআন হিফজ সমাপনকারীদের সম্মাননা ও বিশেষ মোনাজাত',
    captionEn: 'Honoring Hifzul Quran graduates with heartfelt community prayers'
  },
  {
    id: 'gal_science_fair',
    image: './images/event-science-fair.jpg',
    category: 'EVENTS',
    titleBn: 'বিজ্ঞান ও আরবি ক্যালিগ্রাফি প্রদর্শনী',
    titleEn: 'Science Project & Arabic Calligraphy Fair',
    captionBn: 'শিক্ষার্থীদের হাতে তৈরি বিজ্ঞান মডেল ও ইসলামী হস্তলিপি প্রদর্শন',
    captionEn: 'Student-built science exhibits alongside framed Arabic calligraphy art'
  },
  {
    id: 'gal_campus',
    image: './images/campus-hero.jpg',
    category: 'CAMPUS',
    titleBn: 'মাদ্রাসা মূল ভবন ও সবুজ প্রাঙ্গণ',
    titleEn: 'Main Madrasah Campus & Green Courtyard',
    captionBn: 'তেতৈয়া জলিয়া বাপের পাড়া, খুরুশকুল প্রধান ক্যাম্পাস',
    captionEn: 'Tetoiya Jalia Baper Para, Khurushkul main campus grounds'
  },
  {
    id: 'gal_noorani',
    image: './images/event-noorani.jpg',
    category: 'ACADEMICS',
    titleBn: 'নূরানি কায়দা ও আরবি বর্ণমালা পাঠদান',
    titleEn: 'Noorani Qaida & Arabic Alphabet Lesson',
    captionBn: 'শিশু শ্রেণিতে মাখরাজ ও আরবি হরফ শুদ্ধ উচ্চারণ অনুশীলন',
    captionEn: 'Interactive classroom guidance on Arabic phonetics and Noorani Qaida'
  },
  {
    id: 'gal_classroom',
    image: './images/classroom-hero.jpg',
    category: 'ACADEMICS',
    titleBn: 'কুরআন তিলাওয়াত ও তাজবীদ শ্রেণিকক্ষ',
    titleEn: 'Quran Recitation & Tajweed Classroom',
    captionBn: 'সকালের পবিত্র কুরআন পাঠ ও তাজবীদ অনুশীলন',
    captionEn: 'Morning Quranic recitation and guided Tajweed practice'
  },
  {
    id: 'gal_library',
    image: './images/library-hero.jpg',
    category: 'ACADEMICS',
    titleBn: 'মাদ্রাসা পাঠাগার ও অধ্যয়ন কক্ষ',
    titleEn: 'Madrasah Library & Study Hall',
    captionBn: 'তাফসির, হাদিস ও জাতীয় শিক্ষাক্রমের গ্রন্থসম্ভার',
    captionEn: 'Reference collection of Tafsir, Hadith, and national curriculum books'
  },
  {
    id: 'gal_ict',
    image: './images/event-ict-lab.jpg',
    category: 'ACADEMICS',
    titleBn: 'ডিজিটাল ও কম্পিউটার শিক্ষা ক্লাস',
    titleEn: 'Digital Literacy & ICT Classroom',
    captionBn: 'আধুনিক তথ্যপ্রযুক্তি ও কম্পিউটার ব্যবহারিক প্রশিক্ষণ',
    captionEn: 'Hands-on computer training alongside religious studies'
  },
  {
    id: 'gal_sports',
    image: './images/event-sports.jpg',
    category: 'CAMPUS',
    titleBn: 'প্রাত্যহিক সমাবেশ ও বার্ষিক শরীরচর্চা',
    titleEn: 'Morning Assembly & Physical Drill Day',
    captionBn: 'জাতীয় পতাকা উত্তোলন, শপথ পাঠ ও শৃঙ্খলাবদ্ধ শরীরচর্চা',
    captionEn: 'Morning flag hoisting, oath taking, and disciplined physical drill'
  },
  {
    id: 'gal_parents',
    image: './images/event-parents.jpg',
    category: 'CAMPUS',
    titleBn: 'অভিভাবক ও মতবিনিময় সমাবেশ',
    titleEn: 'Guardians & Parent-Teacher Conference',
    captionBn: 'শিক্ষার্থীদের অগ্রগতি নিয়ে অভিভাবক ও শিক্ষকদের যৌথ আলোচনা',
    captionEn: 'Collaborative review of student progress with parents and teachers'
  },
  {
    id: 'gal_dua_mahfil',
    image: './images/event-dua-mahfil.jpg',
    category: 'EVENTS',
    titleBn: 'জাতীয় দিবস আলোচনা ও বিশেষ দোয়া মাহফিল',
    titleEn: 'National Day Seminar & Special Dua Assembly',
    captionBn: 'দেশের কল্যাণ ও শহীদদের মাগফিরাত কামনায় বিশেষ দোয়া অনুষ্ঠান',
    captionEn: 'Special community prayer gathering for national peace and welfare'
  },
  {
    id: 'gal_ramadan_iftar',
    image: './images/event-ramadan-iftar.jpg',
    category: 'EVENTS',
    titleBn: 'পবিত্র রমজান ইফতার ও মিলাদ মাহফিল',
    titleEn: 'Ramadan Community Iftar & Milad Gathering',
    captionBn: 'অভিভাবক, শিক্ষক ও এলাকাবাসীর অংশগ্রহণে সম্প্রীতির ইফতার মাহফিল',
    captionEn: 'Sacred Ramadan Iftar gathering uniting students, teachers, and elders'
  },
  {
    id: 'gal_tree',
    image: './images/event-tree-plantation.jpg',
    category: 'CAMPUS',
    titleBn: 'সবুজ ক্যাম্পাস ও বৃক্ষরোপণ অভিযান',
    titleEn: 'Green Campus & Tree Plantation Campaign',
    captionBn: 'পরিবেশ সুরক্ষায় শিক্ষক ও শিক্ষার্থীদের ফলদ ও বনজ চারা রোপণ',
    captionEn: 'Teachers and students planting saplings to keep the campus green'
  },
  {
    id: 'gal_residential',
    image: './images/event-residential.jpg',
    category: 'CAMPUS',
    titleBn: 'আবাসিক ছাত্রীনিবাস ও সান্ধ্যকালীন অধ্যয়ন',
    titleEn: 'Residential Hostel Supervised Evening Study',
    captionBn: 'আবাসিক শিক্ষার্থীদের শান্ত পরিবেশে কুরআন ও পাঠ অনুশীলন',
    captionEn: 'Calm evening study session inside the supervised girls boarding hall'
  },
  {
    id: 'gal_workshop',
    image: './images/event-teachers-workshop.jpg',
    category: 'ACADEMICS',
    titleBn: 'শিক্ষকমণ্ডলীর পাঠ্যক্রম ও প্রশিক্ষণ কর্মশালা',
    titleEn: 'Faculty Curriculum & Training Workshop',
    captionBn: 'পাঠদানের মানোন্নয়ন ও মূল্যায়ন কৌশল নিয়ে নিয়মিত শিক্ষক কর্মশালা',
    captionEn: 'Regular faculty workshop on lesson planning and academic quality'
  }
];
