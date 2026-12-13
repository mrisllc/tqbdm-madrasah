import { AdmissionApplication, AdmissionCircular, Language } from '../types';
import { loadState, saveState } from './storageService';

const CIRCULAR_KEY = 'tqbm_v2_admission_circular_2027';
const ADMISSIONS_KEY = 'tqbm_v2_admissions';

export const DEFAULT_CIRCULAR_2027: AdmissionCircular = {
  academicYear: '2027',
  startDate: '2026-12-01',
  endDate: '2027-01-31',
  isActive: true,
  allowedClasses: [
    'Class 1',
    'Class 2',
    'Class 3',
    'Class 4',
    'Class 5',
    'Class 6',
    'Class 7',
    'Class 8',
    'Class 9'
  ]
};

export const SEED_ADMISSIONS_2027: AdmissionApplication[] = [
  {
    id: 'adm_seed_1',
    trackingId: 'ADM-2027-001',
    academicYear: '2027',
    className: 'Class 6',
    groupName: 'Not Applicable',
    studentNameBn: 'নুসরাত জাহান মিম',
    studentNameEn: 'Nusrat Jahan Mim',
    dob: '2014-05-12',
    birthRegNo: '20142212456001234',
    gender: 'Female',
    bloodGroup: 'B+',
    previousSchool: 'খুরুশকুল সরকারি প্রাথমিক বিদ্যালয়',
    previousRollGpa: 'রোল ০২ / জিপিএ ৫.০০',
    fatherName: 'মো. জসিম উদ্দিন',
    fatherNid: '19822212450011',
    motherName: 'হালিমা বেগম',
    motherNid: '19882212450022',
    phone: '01811-223344',
    address: 'তেতৈয়া জলিয়া বাপের পাড়া, খুরুশকুল, কক্সবাজার সদর',
    permanentAddress: 'তেতৈয়া জলিয়া বাপের পাড়া, খুরুশকুল, কক্সবাজার সদর',
    photoName: 'nusrat_photo.jpg',
    photoDataUrl: './images/classroom-hero.jpg',
    birthCertName: 'nusrat_birth_cert.pdf',
    status: 'Approved',
    adminRemarks: 'মৌখিক ও মেধা যাচাইয়ে উত্তীর্ণ। অফিস থেকে ভর্তি নিশ্চিত করুন।',
    createdAt: '2026-12-10T10:30:00Z'
  },
  {
    id: 'adm_seed_2',
    trackingId: 'ADM-2027-002',
    academicYear: '2027',
    className: 'Class 9',
    groupName: 'Science',
    studentNameBn: 'সাদিয়া সুলতানা',
    studentNameEn: 'Sadia Sultana',
    dob: '2011-09-18',
    birthRegNo: '20112212456005678',
    gender: 'Female',
    bloodGroup: 'O+',
    previousSchool: 'কক্সবাজার মডেল দাখিল মাদ্রাসা',
    previousRollGpa: 'রোল ০৫ / জিপিএ ৪.৮৮',
    fatherName: 'মাওলানা ফরিদুল আলম',
    fatherNid: '19792212450033',
    motherName: 'রাহেলা আক্তার',
    motherNid: '19852212450044',
    phone: '01715-667788',
    address: 'খুরুশকুল বাজার পাড়া, কক্সবাজার সদর',
    permanentAddress: 'খুরুশকুল বাজার পাড়া, কক্সবাজার সদর',
    photoName: 'sadia_photo.png',
    photoDataUrl: './images/library-hero.jpg',
    birthCertName: 'sadia_birth_cert.jpg',
    status: 'Pending',
    createdAt: '2026-12-12T14:15:00Z'
  }
];

export const admissionRepo = {
  getCircular: (): AdmissionCircular => loadState<AdmissionCircular>(CIRCULAR_KEY, DEFAULT_CIRCULAR_2027),
  saveCircular: (circular: AdmissionCircular) => saveState(CIRCULAR_KEY, circular),

  getApplications: (): AdmissionApplication[] => {
    const existing = loadState<AdmissionApplication[]>(ADMISSIONS_KEY, []);
    if (existing.length === 0) {
      saveState(ADMISSIONS_KEY, SEED_ADMISSIONS_2027);
      return SEED_ADMISSIONS_2027;
    }
    return existing;
  },
  saveApplications: (apps: AdmissionApplication[]) => saveState(ADMISSIONS_KEY, apps)
};

export function generateSequentialTrackingId(apps: AdmissionApplication[], academicYear: string): string {
  const prefix = `ADM-${academicYear}-`;
  let maxNum = 0;
  for (const app of apps) {
    if (app.trackingId.startsWith(prefix)) {
      const n = parseInt(app.trackingId.slice(prefix.length), 10);
      if (!Number.isNaN(n) && n > maxNum) maxNum = n;
    }
  }
  return `${prefix}${String(maxNum + 1).padStart(3, '0')}`;
}

export function isDuplicateBirthReg(
  apps: AdmissionApplication[],
  birthRegNo: string,
  academicYear: string
): boolean {
  const normalized = birthRegNo.replace(/\s+/g, '').trim();
  return apps.some(
    (a) => a.academicYear === academicYear && a.birthRegNo.replace(/\s+/g, '').trim() === normalized
  );
}

const BLOCKED_EXTENSIONS = ['.exe', '.php', '.js', '.sh', '.bat', '.cmd', '.svg', '.html'];

export async function validatePhotoFile(file: File, lang: Language): Promise<{ valid: boolean; error?: string; dataUrl?: string }> {
  const nameLower = file.name.toLowerCase();
  if (BLOCKED_EXTENSIONS.some((ext) => nameLower.endsWith(ext))) {
    return {
      valid: false,
      error: lang === 'bn' ? 'নিরাপত্তা সতর্কতা: এই ধরনের ফাইল আপলোড নিষিদ্ধ। শুধুমাত্র JPG/PNG ছবি দিন।' : 'Security error: Executable or script files are blocked. Upload JPG/PNG only.'
    };
  }
  if (!nameLower.endsWith('.jpg') && !nameLower.endsWith('.jpeg') && !nameLower.endsWith('.png')) {
    return {
      valid: false,
      error: lang === 'bn' ? 'শুধুমাত্র JPG, JPEG অথবা PNG ফরম্যাটের ছবি গ্রহণযোগ্য।' : 'Only JPG, JPEG, or PNG image formats are allowed.'
    };
  }
  if (file.size > 500 * 1024) {
    return {
      valid: false,
      error: lang === 'bn' ? 'ছবির আকার সর্বোচ্চ ৫০০ কিলোবাইট (500KB) হতে হবে।' : 'Photo file size must not exceed 500KB.'
    };
  }

  // Magic-byte verification
  const headerBuf = new Uint8Array(await file.slice(0, 4).arrayBuffer());
  const isJpeg = headerBuf[0] === 0xff && headerBuf[1] === 0xd8 && headerBuf[2] === 0xff;
  const isPng = headerBuf[0] === 0x89 && headerBuf[1] === 0x50 && headerBuf[2] === 0x4e && headerBuf[3] === 0x47;
  if (!isJpeg && !isPng) {
    return {
      valid: false,
      error: lang === 'bn' ? 'ফাইলের ভেতরের হেডার বৈধ JPG বা PNG ছবি নয়।' : 'Invalid image signature detected. Upload a genuine JPG or PNG image.'
    };
  }

  const dataUrl = await readFileAsDataUrl(file);
  return { valid: true, dataUrl };
}

export async function validateBirthCertFile(file: File, lang: Language): Promise<{ valid: boolean; error?: string; dataUrl?: string }> {
  const nameLower = file.name.toLowerCase();
  if (BLOCKED_EXTENSIONS.some((ext) => nameLower.endsWith(ext))) {
    return {
      valid: false,
      error: lang === 'bn' ? 'নিরাপত্তা সতর্কতা: ক্ষতিকর ফাইল নিষিদ্ধ।' : 'Security error: Blocked file type.'
    };
  }
  if (!nameLower.endsWith('.jpg') && !nameLower.endsWith('.jpeg') && !nameLower.endsWith('.png') && !nameLower.endsWith('.pdf')) {
    return {
      valid: false,
      error: lang === 'bn' ? 'জন্ম নিবন্ধন সনদ শুধুমাত্র JPG, PNG অথবা PDF হতে হবে।' : 'Birth certificate must be JPG, PNG, or PDF.'
    };
  }
  if (file.size > 2 * 1024 * 1024) {
    return {
      valid: false,
      error: lang === 'bn' ? 'সনদের ফাইল সর্বোচ্চ ২ মেগাবাইট হতে পারবে।' : 'Birth certificate file must be under 2MB.'
    };
  }
  const dataUrl = await readFileAsDataUrl(file);
  return { valid: true, dataUrl };
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('File read error'));
    reader.readAsDataURL(file);
  });
}
