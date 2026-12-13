import { BmebGrade, Language, ResultPdfSheet, StudentResultRecord } from '../types';
import { loadState, saveState } from './storageService';

const RESULTS_KEY = 'tqbm_v2_results';
const RESULT_PDFS_KEY = 'tqbm_v2_result_pdfs';

export const EXAM_OPTIONS = [
  { value: 'অর্ধ-বার্ষিক পরীক্ষা', labelBn: 'অর্ধ-বার্ষিক পরীক্ষা', labelEn: 'Half-Yearly Examination' },
  { value: 'বার্ষিক পরীক্ষা', labelBn: 'বার্ষিক পরীক্ষা', labelEn: 'Annual Examination' },
  { value: 'দাখিল নির্বাচনী পরীক্ষা', labelBn: 'দাখিল নির্বাচনী পরীক্ষা', labelEn: 'Dakhil Pre-Test Examination' }
];

export const YEAR_OPTIONS = ['2027', '2026', '2025'];

/**
 * Bangladesh Madrasah Education Board (BMEB) grading rules:
 * Any subject score < 33 results in Grade F (0.00) and overall status = 'Failed'.
 */
export function calculateBmebSubjectGrade(marks: number): { grade: BmebGrade; gp: number } {
  const m = Math.max(0, Math.min(100, Number(marks) || 0));
  if (m >= 80) return { grade: 'A+', gp: 5.0 };
  if (m >= 70) return { grade: 'A', gp: 4.0 };
  if (m >= 60) return { grade: 'A-', gp: 3.5 };
  if (m >= 50) return { grade: 'B', gp: 3.0 };
  if (m >= 40) return { grade: 'C', gp: 2.0 };
  if (m >= 33) return { grade: 'D', gp: 1.0 };
  return { grade: 'F', gp: 0.0 };
}

export function evaluateResultMarks(marksJson: Record<string, number>): {
  totalMarks: number;
  gpa: number;
  status: 'Passed' | 'Failed';
} {
  const entries = Object.entries(marksJson);
  if (entries.length === 0) {
    return { totalMarks: 0, gpa: 0, status: 'Failed' };
  }

  let totalMarks = 0;
  let totalGp = 0;
  let hasFailedSubject = false;

  for (const [, score] of entries) {
    const cleanScore = Math.max(0, Math.min(100, Number(score) || 0));
    totalMarks += cleanScore;
    const { gp } = calculateBmebSubjectGrade(cleanScore);
    if (cleanScore < 33) {
      hasFailedSubject = true;
    }
    totalGp += gp;
  }

  if (hasFailedSubject) {
    return { totalMarks, gpa: 0.0, status: 'Failed' };
  }

  const avgGpa = Number((totalGp / entries.length).toFixed(2));
  return { totalMarks, gpa: avgGpa, status: 'Passed' };
}

export const SEED_RESULTS: StudentResultRecord[] = [
  {
    id: 'res_seed_1',
    academicYear: '2026',
    examName: 'বার্ষিক পরীক্ষা',
    className: 'Class 8',
    rollNo: 1,
    studentName: 'মারিয়াম আক্তার (Mariam Akter)',
    marksJson: {
      'কুরআন মাজীদ ও তাজবীদ': 94,
      'হাদিস শরীফ': 88,
      'আরবি ১ম ও ২য় পত্র': 85,
      'বাংলা': 82,
      'ইংরেজি': 78,
      'সাধারণ গণিত': 90
    },
    totalMarks: 517,
    gpa: 4.83,
    status: 'Passed',
    createdAt: '2026-12-10T09:00:00Z'
  },
  {
    id: 'res_seed_2',
    academicYear: '2026',
    examName: 'বার্ষিক পরীক্ষা',
    className: 'Class 9',
    rollNo: 2,
    studentName: 'আয়েশা সিদ্দিকা (Ayesha Siddiqua)',
    marksJson: {
      'কুরআন মাজীদ': 86,
      'হাদিস শরীফ': 81,
      'আরবি': 76,
      'বাংলা': 74,
      'ইংরেজি': 68,
      'গণিত': 84
    },
    totalMarks: 469,
    gpa: 4.42,
    status: 'Passed',
    createdAt: '2026-12-10T09:05:00Z'
  },
  {
    id: 'res_seed_3',
    academicYear: '2026',
    examName: 'বার্ষিক পরীক্ষা',
    className: 'Class 9',
    rollNo: 5,
    studentName: 'তাসনিয়া তাবাসসুম (Tasnia Tabassum)',
    marksJson: {
      'কুরআন মাজীদ': 78,
      'হাদিস শরীফ': 72,
      'আরবি': 65,
      'বাংলা': 69,
      'ইংরেজি': 28,
      'গণিত': 55
    },
    totalMarks: 367,
    gpa: 0.0,
    status: 'Failed',
    createdAt: '2026-12-10T09:10:00Z'
  }
];

export const SEED_RESULT_PDFS: ResultPdfSheet[] = [
  {
    id: 'rpdf_1',
    academicYear: '2026',
    examName: 'বার্ষিক পরীক্ষা',
    className: 'Class 8',
    title: 'অষ্টম শ্রেণি বার্ষিক পরীক্ষা ২০২৬ — সমন্বিত মেধাতালিকা (PDF)',
    fileName: 'class8_annual_2026.pdf',
    filePath: 'uploads/results/1765610000_class8_annual_2026.pdf',
    publishedDate: '2026-12-10'
  }
];

export const resultRepo = {
  getResults: (): StudentResultRecord[] => {
    const existing = loadState<StudentResultRecord[]>(RESULTS_KEY, []);
    if (existing.length === 0) {
      saveState(RESULTS_KEY, SEED_RESULTS);
      return SEED_RESULTS;
    }
    return existing;
  },
  saveResults: (records: StudentResultRecord[]) => saveState(RESULTS_KEY, records),

  getPdfSheets: (): ResultPdfSheet[] => {
    const existing = loadState<ResultPdfSheet[]>(RESULT_PDFS_KEY, []);
    if (existing.length === 0) {
      saveState(RESULT_PDFS_KEY, SEED_RESULT_PDFS);
      return SEED_RESULT_PDFS;
    }
    return existing;
  },
  savePdfSheets: (sheets: ResultPdfSheet[]) => saveState(RESULT_PDFS_KEY, sheets)
};

const BLOCKED_EXT = ['.exe', '.php', '.js', '.sh', '.bat', '.cmd', '.svg', '.html'];

export async function validateDocumentUpload(
  file: File,
  folder: 'results' | 'notices',
  lang: Language
): Promise<{ valid: boolean; error?: string; filePath?: string; dataUrl?: string }> {
  const lower = file.name.toLowerCase();
  if (BLOCKED_EXT.some((ext) => lower.endsWith(ext))) {
    return {
      valid: false,
      error: lang === 'bn' ? 'নিরাপত্তা সতর্কতা: ক্ষতিকর ফাইল আপলোড নিষিদ্ধ।' : 'Security error: Executable or script files are blocked.'
    };
  }
  if (!lower.endsWith('.pdf') && !lower.endsWith('.jpg') && !lower.endsWith('.jpeg') && !lower.endsWith('.png')) {
    return {
      valid: false,
      error: lang === 'bn' ? 'শুধুমাত্র PDF, JPG অথবা PNG ফাইল আপলোড করুন।' : 'Only PDF, JPG, or PNG files are permitted.'
    };
  }
  if (file.size > 5 * 1024 * 1024) {
    return {
      valid: false,
      error: lang === 'bn' ? 'ফাইলের আকার সর্বোচ্চ ৫ মেগাবাইট হতে পারবে।' : 'File size must not exceed 5MB.'
    };
  }

  const sanitized = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const filePath = `uploads/${folder}/${Date.now()}_${sanitized}`;
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('File read error'));
    reader.readAsDataURL(file);
  });

  return { valid: true, filePath, dataUrl };
}
