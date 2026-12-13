import { ExpenseRecord, Invoice, PaymentReceipt } from '../types';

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
