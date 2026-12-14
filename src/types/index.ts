export type Language = 'bn' | 'en';

export type ThemeMode = 'light' | 'dark';

export type PublicSection =
  | 'home'
  | 'about'
  | 'administration'
  | 'directors_messages'
  | 'code_of_conduct'
  | 'branches'
  | 'academic'
  | 'daily_diary'
  | 'academic_calendar'
  | 'admission'
  | 'admit_card'
  | 'results'
  | 'exam_schedule'
  | 'certificates'
  | 'student_info'
  | 'student_attendance'
  | 'staff_attendance'
  | 'residential'
  | 'notices'
  | 'gallery'
  | 'contact'
  | 'boys_branch';

export type AdminViewTab =
  | 'public'
  | 'students'
  | 'academic'
  | 'exams'
  | 'finance'
  | 'guardians'
  | 'community'
  | 'admin';

export type UserRole =
  | 'SYS_ADMIN'
  | 'COMMITTEE'
  | 'PRINCIPAL'
  | 'TEACHER_REP'
  | 'GUARDIAN_REP'
  | 'TEACHER'
  | 'OFFICE_ASST'
  | 'ACCOUNTANT'
  | 'ADMISSION_OFF'
  | 'RECRUIT_OFF'
  | 'STUDENT'
  | 'GUARDIAN'
  | 'ALUMNA'
  | 'DONOR'
  | 'PUBLIC';

export interface User {
  id: string;
  name: string;
  nameBn: string;
  email: string;
  phone: string;
  activeRole: UserRole;
  availableRoles: UserRole[];
  avatarUrl?: string;
}

export interface AuthSession {
  isAuthenticated: boolean;
  userId: string;
  nameBn: string;
  nameEn: string;
  role: UserRole;
  loginAt: string;
}

export type DepartmentCode = 'NOORANI' | 'IBTEDA_I' | 'SECONDARY';

export interface Department {
  id: string;
  code: DepartmentCode;
  nameBn: string;
  nameEn: string;
  descriptionBn: string;
  descriptionEn: string;
  classRangeBn: string;
  classRangeEn: string;
  classes: string[];
}

export interface TeacherProfile {
  id: string;
  nameBn: string;
  nameEn: string;
  designationBn: string;
  designationEn: string;
  qualificationBn: string;
  qualificationEn: string;
  departmentBn: string;
  departmentEn: string;
  phone: string;
  joinedYear: number;
}

export interface RoutineSlot {
  id: string;
  className: string;
  classNameBn: string;
  period: string;
  timeBn: string;
  timeEn: string;
  subjectBn: string;
  subjectEn: string;
  teacherBn: string;
  teacherEn: string;
}

export interface Student {
  id: string;
  studentId: string;
  fullNameBn: string;
  fullNameEn: string;
  departmentCode: DepartmentCode;
  className: string;
  classNameBn: string;
  section: string;
  rollNumber: number;
  dob: string;
  bloodGroup: string;
  guardianNameBn: string;
  guardianNameEn: string;
  guardianPhone: string;
  guardianId: string;
  addressBn: string;
  addressEn: string;
  admissionYear: number;
  status: 'ACTIVE' | 'PROMOTED' | 'TRANSFERRED' | 'ALUMNA';
}

export type AttendanceStatus = 'PRESENT' | 'ABSENT' | 'LATE' | 'EXCUSED';

export interface AttendanceRecord {
  id: string;
  date: string;
  studentId: string;
  studentNameBn: string;
  studentNameEn: string;
  rollNumber: number;
  className: string;
  section: string;
  status: AttendanceStatus;
  markedBy: string;
  markedAt: string;
}

export interface Subject {
  id: string;
  code: string;
  nameBn: string;
  nameEn: string;
  className: string;
  totalMarks: number;
  passMarks: number;
  teacherNameBn: string;
  teacherNameEn: string;
}

export type BmebGrade = 'A+' | 'A' | 'A-' | 'B' | 'C' | 'D' | 'F';

export interface ExamMark {
  id: string;
  studentId: string;
  examTerm: 'FIRST_TERM' | 'MID_TERM' | 'ANNUAL' | 'HIFZ_EVAL';
  subjectCode: string;
  subjectNameBn: string;
  subjectNameEn: string;
  marksObtained: number;
  totalMarks: number;
  grade: BmebGrade;
  gpa: number;
  teacherRemarksBn: string;
  teacherRemarksEn: string;
}

export interface StudentResultRecord {
  id: string;
  academicYear: string;
  examName: string;
  className: string;
  rollNo: number;
  studentName: string;
  marksJson: Record<string, number>;
  totalMarks: number;
  gpa: number;
  status: 'Passed' | 'Failed';
  createdAt: string;
}

export interface ResultPdfSheet {
  id: string;
  academicYear: string;
  examName: string;
  className: string;
  title: string;
  fileName: string;
  filePath: string;
  fileDataUrl?: string;
  publishedDate: string;
}

export type PaymentStatus = 'PAID' | 'DUE' | 'PARTIAL';

export interface Invoice {
  id: string;
  invoiceNo: string;
  studentId: string;
  studentNameBn: string;
  studentNameEn: string;
  className: string;
  monthBn: string;
  monthEn: string;
  academicYear: number;
  tuitionFee: number;
  examFee: number;
  hostelVanFee: number;
  otherFee: number;
  discount: number;
  totalAmount: number;
  paidAmount: number;
  status: PaymentStatus;
  dueDate: string;
}

export interface PaymentReceipt {
  id: string;
  receiptNo: string;
  invoiceId: string;
  studentId: string;
  studentNameBn: string;
  studentNameEn: string;
  amount: number;
  paymentMethod: 'CASH' | 'BKASH' | 'NAGAD' | 'BANK';
  paymentDate: string;
  collectedBy: string;
  verifiedBy?: string;
  remarksBn?: string;
  remarksEn?: string;
}

export interface ExpenseRecord {
  id: string;
  voucherNo: string;
  categoryBn: string;
  categoryEn: string;
  titleBn: string;
  titleEn: string;
  amount: number;
  date: string;
  submittedBy: string;
  approvedBy?: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
}

export type GrievanceStage =
  | 'SUBMITTED'
  | 'REGISTERED'
  | 'UNDER_REVIEW'
  | 'STATEMENT_RECORDED'
  | 'DISCUSSION'
  | 'DECISION'
  | 'ACTION_ASSIGNED'
  | 'IN_PROGRESS'
  | 'RESOLVED'
  | 'FEEDBACK_SUBMITTED';

export interface Grievance {
  id: string;
  trackingCode: string;
  guardianId: string;
  guardianNameBn: string;
  guardianNameEn: string;
  studentId: string;
  studentNameBn: string;
  studentNameEn: string;
  category: 'ACADEMIC' | 'TRANSPORT' | 'HOSTEL' | 'DISCIPLINE' | 'FEE';
  subjectBn: string;
  subjectEn: string;
  descriptionBn: string;
  descriptionEn: string;
  isSensitive: boolean;
  currentStage: GrievanceStage;
  submittedAt: string;
  assignedOfficerBn?: string;
  assignedOfficerEn?: string;
  deadline?: string;
  actionNoteBn?: string;
  actionNoteEn?: string;
  guardianRating?: number;
  feedbackCommentBn?: string;
  feedbackCommentEn?: string;
}

export type NoticePortalCategory = 'Notice' | 'Class_Routine' | 'Exam_Routine' | 'Syllabus';

export interface Notice {
  id: string;
  titleBn: string;
  titleEn: string;
  bodyBn: string;
  bodyEn: string;
  category: 'ACADEMIC' | 'ADMIN' | 'EXAM' | 'EMERGENCY' | 'RECRUITMENT';
  portalCategory?: NoticePortalCategory;
  className?: string | null;
  fileName?: string;
  filePath?: string;
  fileDataUrl?: string;
  isBreaking?: boolean;
  targetAudience: 'ALL' | 'STUDENTS' | 'TEACHERS' | 'GUARDIANS' | 'PUBLIC';
  publishedDate: string;
  authorBn: string;
  authorEn: string;
  isEmergency?: boolean;
}

export interface SiteSettings {
  madrasahNameBn: string;
  madrasahNameEn: string;
  logoUrl: string;
  phone: string;
  phoneBn: string;
  email: string;
  addressBn: string;
  addressEn: string;
  chairmanNameBn: string;
  chairmanNameEn: string;
  chairmanTitleBn: string;
  chairmanTitleEn: string;
  chairmanImage: string;
  chairmanShortBn: string;
  chairmanShortEn: string;
  chairmanFullBn: string;
  chairmanFullEn: string;
  superNameBn: string;
  superNameEn: string;
  superTitleBn: string;
  superTitleEn: string;
  superImage: string;
  superShortBn: string;
  superShortEn: string;
  superFullBn: string;
  superFullEn: string;
}

export interface DonorProject {
  id: string;
  titleBn: string;
  titleEn: string;
  descriptionBn: string;
  descriptionEn: string;
  targetAmount: number;
  raisedAmount: number;
  donorCount: number;
  category: 'HIFZ_SPONSOR' | 'ORPHAN_CARE' | 'LIBRARY' | 'INFRASTRUCTURE';
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actorName: string;
  actorRole: UserRole;
  actionType: string;
  module: string;
  detailsBn: string;
  detailsEn: string;
  ipAddress: string;
}

export type AdmissionStatus = 'Pending' | 'Approved' | 'Rejected';

export interface AdmissionCircular {
  academicYear: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
  allowedClasses: string[];
}

export interface AdmissionApplication {
  id: string;
  trackingId: string;
  academicYear: string;
  className: string;
  groupName: 'General' | 'Science' | 'Not Applicable';
  studentNameBn: string;
  studentNameEn: string;
  dob: string;
  birthRegNo: string;
  gender: 'Female' | 'Male';
  bloodGroup: string;
  previousSchool?: string;
  previousRollGpa?: string;
  fatherName: string;
  fatherNid?: string;
  motherName: string;
  motherNid?: string;
  phone: string;
  address: string;
  permanentAddress: string;
  photoName: string;
  photoDataUrl: string;
  birthCertName?: string;
  birthCertDataUrl?: string;
  status: AdmissionStatus;
  adminRemarks?: string;
  createdAt: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: string;
}
