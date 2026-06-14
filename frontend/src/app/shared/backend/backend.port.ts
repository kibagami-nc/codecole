import {
  ClassInfo,
  CreatedStudent,
  LanguageMeta,
  Me,
  MyProgressItem,
  ProvidersResponse,
  RedeemResponse,
  StartLessonPayload,
  StudentDetail,
  StudentInput,
  SubmitProgressPayload,
  TeacherProgress,
  TokenResponse,
} from '../models';

/**
 * Contrat d'accès aux données, indépendant de l'origine (API Spring Boot en
 * mode "live", ou simulation localStorage en mode "mock"). Sert de jeton
 * d'injection : la classe concrète est choisie dans app.config.ts.
 */
export abstract class BackendPort {
  abstract login(email: string, password: string): Promise<TokenResponse>;
  abstract redeemCode(code: string): Promise<RedeemResponse>;
  abstract setCredentials(ticket: string, email: string, password: string): Promise<TokenResponse>;
  abstract providers(): Promise<ProvidersResponse>;
  abstract me(): Promise<Me>;

  abstract listLanguages(): Promise<LanguageMeta[]>;

  abstract startLesson(payload: StartLessonPayload): Promise<void>;
  abstract submit(payload: SubmitProgressPayload): Promise<void>;
  abstract myProgress(): Promise<MyProgressItem[]>;

  abstract teacherGetClass(): Promise<ClassInfo | null>;
  abstract teacherCreateClass(name: string): Promise<ClassInfo>;
  abstract teacherCreateStudents(students: StudentInput[]): Promise<CreatedStudent[]>;
  abstract teacherRegenerateCode(studentId: number): Promise<{ studentId: number; code: string }>;
  abstract teacherProgress(): Promise<TeacherProgress>;
  abstract teacherStudentDetail(studentId: number): Promise<StudentDetail>;
}
