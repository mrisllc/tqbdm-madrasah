/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  Language,
  PublicSection,
  AdminViewTab,
  AuthSession,
  Student,
  Invoice,
  PaymentReceipt,
  ExpenseRecord,
  Grievance,
  AuditLogEntry,
  AdmissionApplication,
  AdmissionCircular,
  AdmissionStatus,
  ContactInquiry
} from './types';
import { formatNumber } from './i18n/translations';
import {
  mockDepartments,
  mockExamMarks,
  mockNotices,
  mockDonorProjects
} from './data/mockData';
import { storageRepo, applyInvoicePayment } from './services/storageService';
import { admissionRepo } from './services/admissionService';

import { TopUtilityBar } from './components/layout/TopUtilityBar';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { LoginModal } from './components/auth/LoginModal';
import { ToolsModal } from './components/tools/ToolsModal';
import { PublicPortal } from './components/public/PublicPortal';
import { StudentManagement } from './components/academic/StudentManagement';
import { AttendanceModule } from './components/academic/AttendanceModule';
import { ExamMarksModule } from './components/academic/ExamMarksModule';
import { FinanceModule } from './components/finance/FinanceModule';
import { GuardianPortal } from './components/guardian/GuardianPortal';
import { AdminConsole } from './components/admin/AdminConsole';
import { CommunityModule } from './components/community/CommunityModule';

export default function App() {
  const [lang, setLang] = useState<Language>('bn');
  const [activePublicSection, setActivePublicSection] = useState<PublicSection>('home');
  const [isManagementView, setIsManagementView] = useState(false);
  const [activeAdminTab, setActiveAdminTab] = useState<AdminViewTab>('students');

  // Auth & Modals
  const [session, setSession] = useState<AuthSession | null>(() => storageRepo.getSession());
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [toolsModalOpen, setToolsModalOpen] = useState(false);

  // Persistent Data States
  const [students, setStudents] = useState<Student[]>(() => storageRepo.getStudents());
  const [invoices, setInvoices] = useState<Invoice[]>(() => storageRepo.getInvoices());
  const [receipts, setReceipts] = useState<PaymentReceipt[]>(() => storageRepo.getReceipts());
  const [expenses, setExpenses] = useState<ExpenseRecord[]>(() => storageRepo.getExpenses());
  const [grievances, setGrievances] = useState<Grievance[]>(() => storageRepo.getGrievances());
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(() => storageRepo.getAuditLogs());
  const [admissionCircular, setAdmissionCircular] = useState<AdmissionCircular>(() => admissionRepo.getCircular());
  const [admissions, setAdmissions] = useState<AdmissionApplication[]>(() => admissionRepo.getApplications());
  const [inquiries, setInquiries] = useState<ContactInquiry[]>(() => storageRepo.getInquiries());

  useEffect(() => storageRepo.saveStudents(students), [students]);
  useEffect(() => storageRepo.saveInvoices(invoices), [invoices]);
  useEffect(() => storageRepo.saveReceipts(receipts), [receipts]);
  useEffect(() => storageRepo.saveExpenses(expenses), [expenses]);
  useEffect(() => storageRepo.saveGrievances(grievances), [grievances]);
  useEffect(() => storageRepo.saveAuditLogs(auditLogs), [auditLogs]);
  useEffect(() => admissionRepo.saveCircular(admissionCircular), [admissionCircular]);
  useEffect(() => admissionRepo.saveApplications(admissions), [admissions]);
  useEffect(() => storageRepo.saveInquiries(inquiries), [inquiries]);
  useEffect(() => storageRepo.saveSession(session), [session]);

  const activeRole = session?.role || 'PUBLIC';

  const addAuditEntry = (actionType: string, module: string, detailsBn: string, detailsEn: string) => {
    const newEntry: AuditLogEntry = {
      id: `aud_${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      actorName: session ? (lang === 'bn' ? session.nameBn : session.nameEn) : 'Public Portal',
      actorRole: activeRole,
      actionType,
      module,
      detailsBn,
      detailsEn,
      ipAddress: typeof window !== 'undefined' ? window.location.hostname : 'localhost'
    };
    setAuditLogs((prev) => [newEntry, ...prev]);
  };

  const handleLoginSuccess = (newSession: AuthSession) => {
    setSession(newSession);
    setIsManagementView(true);
    setActiveAdminTab(newSession.role === 'GUARDIAN' ? 'guardians' : newSession.role === 'ACCOUNTANT' ? 'finance' : 'students');
  };

  const handleLogout = () => {
    setSession(null);
    setIsManagementView(false);
    setActivePublicSection('home');
  };

  const handleAddStudent = (newStudent: Student) => {
    setStudents((prev) => [newStudent, ...prev]);
    addAuditEntry(
      'STUDENT_REGISTERED',
      'Student Management',
      `নতুন ছাত্রী ${newStudent.fullNameBn} (${newStudent.studentId}) নিবন্ধিত।`,
      `New student ${newStudent.fullNameEn} (${newStudent.studentId}) registered.`
    );
  };

  const handlePromoteStudent = (studentId: string) => {
    setStudents((prev) => prev.map((s) => (s.id === studentId ? { ...s, status: 'PROMOTED' } : s)));
    const target = students.find((s) => s.id === studentId);
    if (target) {
      addAuditEntry(
        'STUDENT_PROMOTED',
        'Academic Promotion',
        `${target.fullNameBn} (${target.studentId})-কে পরবর্তী শ্রেণিতে উত্তীর্ণ করা হয়েছে।`,
        `${target.fullNameEn} (${target.studentId}) promoted to next grade level.`
      );
    }
  };

  const handleCollectPayment = (newReceipt: PaymentReceipt) => {
    setReceipts((prev) => [newReceipt, ...prev]);
    setInvoices((prev) =>
      prev.map((inv) =>
        inv.id === newReceipt.invoiceId ? applyInvoicePayment(inv, newReceipt.amount) : inv
      )
    );
    addAuditEntry(
      'PAYMENT_COLLECTED',
      'Finance',
      `রসিদ ${newReceipt.receiptNo} বাবদ ${formatNumber(newReceipt.amount, 'bn')} টাকা আদায় করা হয়েছে।`,
      `Receipt ${newReceipt.receiptNo} for BDT ${newReceipt.amount} collected.`
    );
  };

  const handleApproveExpense = (expenseId: string) => {
    setExpenses((prev) =>
      prev.map((e) =>
        e.id === expenseId
          ? { ...e, status: 'APPROVED', approvedBy: activeRole === 'PRINCIPAL' ? 'সুপারিনটেনডেন্ট' : 'পরিচালনা কমিটি' }
          : e
      )
    );
    const exp = expenses.find((e) => e.id === expenseId);
    if (exp) {
      addAuditEntry(
        'EXPENSE_APPROVED',
        'Finance',
        `ব্যয় ভাউচার ${exp.voucherNo} (${formatNumber(exp.amount, 'bn')} টাকা) অনুমোদিত।`,
        `Expense voucher ${exp.voucherNo} (BDT ${exp.amount}) approved.`
      );
    }
  };

  const handleGrievanceSubmit = (newGrievance: Grievance) => {
    setGrievances((prev) => [newGrievance, ...prev]);
    addAuditEntry(
      'GRIEVANCE_SUBMITTED',
      'Guardian Redressal',
      `অভিযোগ ${newGrievance.trackingCode} নিবন্ধিত হয়েছে।`,
      `Grievance ${newGrievance.trackingCode} filed.`
    );
  };

  const handleRateGrievance = (grievanceId: string, rating: number, comment: string) => {
    setGrievances((prev) =>
      prev.map((g) =>
        g.id === grievanceId
          ? {
              ...g,
              guardianRating: rating,
              feedbackCommentBn: comment,
              feedbackCommentEn: comment,
              currentStage: 'FEEDBACK_SUBMITTED'
            }
          : g
      )
    );
  };

  const handleSaveAdmission = (app: AdmissionApplication) => {
    setAdmissions((prev) => [app, ...prev]);
    addAuditEntry(
      'ADMISSION_APPLIED',
      'Admissions',
      `নতুন অনলাইন ভর্তি আবেদন ${app.trackingId} (${app.studentNameBn}) জমা হয়েছে।`,
      `Online admission application ${app.trackingId} (${app.studentNameEn}) submitted.`
    );
  };

  const handleUpdateCircular = (updated: AdmissionCircular) => {
    setAdmissionCircular(updated);
    addAuditEntry(
      'CIRCULAR_UPDATED',
      'Admissions',
      `${updated.academicYear} শিক্ষাবর্ষের ভর্তি সার্কুলার হালনাগাদ করা হয়েছে (${updated.isActive ? 'চালু' : 'বন্ধ'})।`,
      `Admission circular for ${updated.academicYear} updated (${updated.isActive ? 'Active' : 'Closed'}).`
    );
  };

  const handleUpdateAdmissionStatus = (id: string, status: AdmissionStatus, remarks?: string) => {
    const target = admissions.find((a) => a.id === id);
    setAdmissions((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status, adminRemarks: remarks } : a))
    );
    if (target) {
      addAuditEntry(
        `ADMISSION_${status.toUpperCase()}`,
        'Admissions',
        `ভর্তি আবেদন ${target.trackingId} (${target.studentNameBn}) — ${status} করা হয়েছে।`,
        `Admission application ${target.trackingId} (${target.studentNameEn}) marked ${status}.`
      );
    }
  };

  const handleSaveInquiry = (inquiry: ContactInquiry) => {
    setInquiries((prev) => [inquiry, ...prev]);
  };

  // Isolate linked students dynamically to authenticated guardian ID (or admin preview)
  const linkedStudents =
    session?.role === 'GUARDIAN'
      ? students.filter((s) => s.guardianId === session.userId)
      : students.filter((s) => s.guardianId === 'usr_guardian');

  const guardianGrievances =
    session?.role === 'GUARDIAN'
      ? grievances.filter((g) => g.guardianId === session.userId)
      : grievances;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col selection:bg-emerald-200">
      <TopUtilityBar
        lang={lang}
        setLang={setLang}
        session={session}
        isManagementView={isManagementView}
        onToggleManagementView={() => setIsManagementView((prev) => !prev)}
        onOpenLogin={() => setLoginModalOpen(true)}
        onLogout={handleLogout}
        onOpenAdmission={() => {
          setIsManagementView(false);
          setActivePublicSection('admission');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenToolsModal={() => setToolsModalOpen(true)}
      />

      <Header
        lang={lang}
        activePublicSection={activePublicSection}
        onSelectPublicSection={(sec) => {
          setIsManagementView(false);
          setActivePublicSection(sec);
        }}
        isManagementView={isManagementView}
        activeAdminTab={activeAdminTab}
        onSelectAdminTab={(tab) => setActiveAdminTab(tab)}
        session={session}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {!isManagementView ? (
          <PublicPortal
            lang={lang}
            activeSection={activePublicSection}
            onSelectSection={setActivePublicSection}
            departments={mockDepartments}
            notices={mockNotices}
            projects={mockDonorProjects}
            students={students}
            marks={mockExamMarks}
            circular={admissionCircular}
            admissions={admissions}
            onSaveAdmission={handleSaveAdmission}
            onSaveInquiry={handleSaveInquiry}
          />
        ) : (
          <div className="space-y-6">
            {activeAdminTab === 'students' && (
              <StudentManagement
                lang={lang}
                students={students}
                onAddStudent={handleAddStudent}
                onPromoteStudent={handlePromoteStudent}
              />
            )}
            {activeAdminTab === 'academic' && (
              <AttendanceModule lang={lang} students={students} />
            )}
            {activeAdminTab === 'exams' && (
              <ExamMarksModule lang={lang} students={students} marks={mockExamMarks} />
            )}
            {activeAdminTab === 'finance' && (
              <FinanceModule
                lang={lang}
                activeRole={activeRole}
                invoices={invoices}
                receipts={receipts}
                expenses={expenses}
                onCollectPayment={handleCollectPayment}
                onApproveExpense={handleApproveExpense}
              />
            )}
            {activeAdminTab === 'guardians' && (
              <GuardianPortal
                lang={lang}
                linkedStudents={linkedStudents}
                grievances={guardianGrievances}
                onSubmitGrievance={handleGrievanceSubmit}
                onRateGrievance={handleRateGrievance}
              />
            )}
            {activeAdminTab === 'community' && (
              <CommunityModule lang={lang} projects={mockDonorProjects} />
            )}
            {activeAdminTab === 'admin' && (
              <AdminConsole
                lang={lang}
                activeRole={activeRole}
                auditLogs={auditLogs}
                admissionCircular={admissionCircular}
                admissions={admissions}
                onUpdateCircular={handleUpdateCircular}
                onUpdateAdmissionStatus={handleUpdateAdmissionStatus}
              />
            )}
          </div>
        )}
      </main>

      <Footer
        lang={lang}
        onSelectPublicSection={(sec) => {
          setIsManagementView(false);
          setActivePublicSection(sec);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenToolsModal={() => setToolsModalOpen(true)}
      />

      <ToolsModal
        isOpen={toolsModalOpen}
        onClose={() => setToolsModalOpen(false)}
        lang={lang}
      />

      <LoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        lang={lang}
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
}
