import {
  Student,
  Invoice,
  PaymentReceipt,
  ExpenseRecord,
  Grievance,
  AuditLogEntry,
  AdmissionApplication,
  ContactInquiry,
  AuthSession,
  UserRole
} from '../types';
import {
  mockStudents,
  mockInvoices,
  mockReceipts,
  mockExpenses,
  mockGrievances,
  mockAuditLogs
} from '../data/mockData';

const STORAGE_KEYS = {
  STUDENTS: 'tqbm_v2_students',
  INVOICES: 'tqbm_v2_invoices',
  RECEIPTS: 'tqbm_v2_receipts',
  EXPENSES: 'tqbm_v2_expenses',
  GRIEVANCES: 'tqbm_v2_grievances',
  AUDIT_LOGS: 'tqbm_v2_audit_logs',
  ADMISSIONS: 'tqbm_v2_admissions',
  INQUIRIES: 'tqbm_v2_inquiries',
  SESSION: 'tqbm_v2_auth_session'
};

export function loadState<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function saveState<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage quota exceeded or unavailable
  }
}

export const storageRepo = {
  getStudents: () => loadState<Student[]>(STORAGE_KEYS.STUDENTS, mockStudents),
  saveStudents: (data: Student[]) => saveState(STORAGE_KEYS.STUDENTS, data),

  getInvoices: () => loadState<Invoice[]>(STORAGE_KEYS.INVOICES, mockInvoices),
  saveInvoices: (data: Invoice[]) => saveState(STORAGE_KEYS.INVOICES, data),

  getReceipts: () => loadState<PaymentReceipt[]>(STORAGE_KEYS.RECEIPTS, mockReceipts),
  saveReceipts: (data: PaymentReceipt[]) => saveState(STORAGE_KEYS.RECEIPTS, data),

  getExpenses: () => loadState<ExpenseRecord[]>(STORAGE_KEYS.EXPENSES, mockExpenses),
  saveExpenses: (data: ExpenseRecord[]) => saveState(STORAGE_KEYS.EXPENSES, data),

  getGrievances: () => loadState<Grievance[]>(STORAGE_KEYS.GRIEVANCES, mockGrievances),
  saveGrievances: (data: Grievance[]) => saveState(STORAGE_KEYS.GRIEVANCES, data),

  getAuditLogs: () => loadState<AuditLogEntry[]>(STORAGE_KEYS.AUDIT_LOGS, mockAuditLogs),
  saveAuditLogs: (data: AuditLogEntry[]) => saveState(STORAGE_KEYS.AUDIT_LOGS, data),

  getAdmissions: () => loadState<AdmissionApplication[]>(STORAGE_KEYS.ADMISSIONS, []),
  saveAdmissions: (data: AdmissionApplication[]) => saveState(STORAGE_KEYS.ADMISSIONS, data),

  getInquiries: () => loadState<ContactInquiry[]>(STORAGE_KEYS.INQUIRIES, []),
  saveInquiries: (data: ContactInquiry[]) => saveState(STORAGE_KEYS.INQUIRIES, data),

  getSession: () => loadState<AuthSession | null>(STORAGE_KEYS.SESSION, null),
  saveSession: (session: AuthSession | null) => {
    if (!session) {
      localStorage.removeItem(STORAGE_KEYS.SESSION);
    } else {
      saveState(STORAGE_KEYS.SESSION, session);
    }
  }
};

/**
 * Computes accurate partial/full payment transition for an Invoice.
 */
export function applyInvoicePayment(invoice: Invoice, paymentAmount: number): Invoice {
  const safePayment = Math.max(0, Math.min(paymentAmount, invoice.totalAmount - invoice.paidAmount));
  const newPaidAmount = invoice.paidAmount + safePayment;
  const status: Invoice['status'] =
    newPaidAmount >= invoice.totalAmount
      ? 'PAID'
      : newPaidAmount > 0
      ? 'PARTIAL'
      : 'DUE';

  return {
    ...invoice,
    paidAmount: newPaidAmount,
    status
  };
}

export interface DemoAccount {
  email: string;
  password: string;
  role: UserRole;
  userId: string;
  nameBn: string;
  nameEn: string;
}

export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    email: 'principal@tqbm-madrasah.edu.bd',
    password: 'tqbm-principal-2026',
    role: 'PRINCIPAL',
    userId: 'usr_admin',
    nameBn: 'মাওলানা রফিকুল ইসলাম',
    nameEn: 'Maulana Rafiqul Islam'
  },
  {
    email: 'teacher@tqbm-madrasah.edu.bd',
    password: 'tqbm-teacher-2026',
    role: 'TEACHER',
    userId: 'usr_teacher',
    nameBn: 'মুয়াল্লিমা ফাতেমা বেগম',
    nameEn: 'Muallima Fatema Begum'
  },
  {
    email: 'accounts@tqbm-madrasah.edu.bd',
    password: 'tqbm-accounts-2026',
    role: 'ACCOUNTANT',
    userId: 'usr_accountant',
    nameBn: 'মোহাম্মদ তরিকুল ইসলাম',
    nameEn: 'Mohammad Tariqul Islam'
  },
  {
    email: 'guardian@tqbm-madrasah.edu.bd',
    password: 'tqbm-guardian-2026',
    role: 'GUARDIAN',
    userId: 'usr_guardian',
    nameBn: 'মোহাম্মদ আব্দুর রহমান',
    nameEn: 'Mohammad Abdur Rahman'
  }
];
