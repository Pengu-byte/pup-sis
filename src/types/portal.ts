export type UserRole = 'student' | 'teacher';

export type TabId = 'home' | 'schedule' | 'grades' | 'notices' | 'profile';

export type TeacherTabId = 'home' | 'classes' | 'grading' | 'notices' | 'profile';

export type DayFilter = 'All' | 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat';

export type NoticeCategory = 'All' | 'Registrar' | 'Academics' | 'Enrollment';

export type SemesterKey = '1st Sem AY 2026-2027' | '2nd Sem AY 2025-2026';

export interface ClassSession {
  id: string;
  day: Exclude<DayFilter, 'All'>;
  timeRange: string;
  type: 'LEC' | 'LAB';
  startMinutes: number;
}

export interface SubjectCourse {
  code: string;
  title: string;
  units: number;
  faculty: string;
  scheduleSummary: string;
  sessions: ClassSession[];
}

export interface GradeRecord {
  code: string;
  title: string;
  units: number;
  grade: string;
  remarks: 'PASSED' | 'FAILED' | 'INC';
  facultyOrContext: string;
}

export interface SemesterGrades {
  semester: SemesterKey;
  section: string;
  gwa: string;
  honorStanding: string;
  totalUnits: number;
  records: GradeRecord[];
}

export interface GradingScaleRow {
  grade: string;
  equivalence: string;
  description: string;
}

export interface PortalNotice {
  id: string;
  title: string;
  category: Exclude<NoticeCategory, 'All'>;
  date: string;
  office: string;
  reference: string;
  summary: string;
  body: string[];
  unread: boolean;
}

export interface FacultyEvaluationSubmission {
  subjectCode: string;
  faculty: string;
  ratings: {
    mastery: number;
    clarity: number;
    engagement: number;
    punctuality: number;
  };
  comment: string;
  submittedAt: string;
}

export interface ToastItem {
  id: string;
  message: string;
  tone: 'success' | 'info' | 'warning' | 'error';
}
