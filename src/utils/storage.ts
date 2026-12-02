import { STUDENT_CLASSES, StudentClass, StudentSession } from '../types/assessment';

const STORAGE_KEY = 'sas_matematika_ix_premium_pro_session_v1';

export function createNewSession(studentName: string, studentClass: StudentClass): StudentSession {
  return {
    studentName: studentName.trim(),
    studentClass,
    pgAnswers: {},
    matchingAnswers: {},
    lastQuestionIndex: 0,
    startedAt: new Date().toISOString(),
    submitted: false,
  };
}

export function loadSession(): StudentSession | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return null;
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StudentSession>;
    if (
      typeof parsed.studentName !== 'string' ||
      parsed.studentName.trim().length === 0 ||
      !parsed.studentClass ||
      !STUDENT_CLASSES.includes(parsed.studentClass)
    ) {
      return null;
    }
    return {
      studentName: parsed.studentName,
      studentClass: parsed.studentClass,
      pgAnswers: parsed.pgAnswers && typeof parsed.pgAnswers === 'object' ? parsed.pgAnswers : {},
      matchingAnswers:
        parsed.matchingAnswers && typeof parsed.matchingAnswers === 'object'
          ? parsed.matchingAnswers
          : {},
      lastQuestionIndex:
        typeof parsed.lastQuestionIndex === 'number' && parsed.lastQuestionIndex >= 0
          ? parsed.lastQuestionIndex
          : 0,
      startedAt:
        typeof parsed.startedAt === 'string' ? parsed.startedAt : new Date().toISOString(),
      submitted: Boolean(parsed.submitted),
      submittedAt: typeof parsed.submittedAt === 'string' ? parsed.submittedAt : undefined,
    };
  } catch {
    return null;
  }
}

export function saveSession(session: StudentSession): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  } catch {
    // Ignore storage quota errors safely
  }
}

export function clearSession(): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors safely
  }
}
