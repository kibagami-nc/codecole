import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { APP_CONFIG } from '../../core/config';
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
import { BackendPort } from './backend.port';

/** Implémentation "live" : appelle l'API Spring Boot via /api. */
@Injectable()
export class HttpBackend extends BackendPort {
  private http = inject(HttpClient);
  private base = APP_CONFIG.apiBase;

  login(email: string, password: string): Promise<TokenResponse> {
    return firstValueFrom(
      this.http.post<TokenResponse>(`${this.base}/auth/login`, { email, password }),
    );
  }

  redeemCode(code: string): Promise<RedeemResponse> {
    return firstValueFrom(
      this.http.post<RedeemResponse>(`${this.base}/auth/redeem-code`, { code }),
    );
  }

  setCredentials(ticket: string, email: string, password: string): Promise<TokenResponse> {
    const headers = new HttpHeaders({ Authorization: `Bearer ${ticket}` });
    return firstValueFrom(
      this.http.post<TokenResponse>(
        `${this.base}/auth/set-credentials`,
        { email, password },
        { headers },
      ),
    );
  }

  providers(): Promise<ProvidersResponse> {
    return firstValueFrom(this.http.get<ProvidersResponse>(`${this.base}/auth/providers`));
  }

  me(): Promise<Me> {
    return firstValueFrom(this.http.get<Me>(`${this.base}/auth/me`));
  }

  listLanguages(): Promise<LanguageMeta[]> {
    return firstValueFrom(this.http.get<LanguageMeta[]>(`${this.base}/curriculum/languages`));
  }

  async startLesson(payload: StartLessonPayload): Promise<void> {
    await firstValueFrom(this.http.post(`${this.base}/progress/start`, payload));
  }

  async submit(payload: SubmitProgressPayload): Promise<void> {
    await firstValueFrom(this.http.post(`${this.base}/progress/submit`, payload));
  }

  myProgress(): Promise<MyProgressItem[]> {
    return firstValueFrom(this.http.get<MyProgressItem[]>(`${this.base}/progress/me`));
  }

  async teacherGetClass(): Promise<ClassInfo | null> {
    const res = await firstValueFrom(
      this.http.get<ClassInfo | null>(`${this.base}/teacher/class`),
    );
    return res ?? null;
  }

  teacherCreateClass(name: string): Promise<ClassInfo> {
    return firstValueFrom(this.http.post<ClassInfo>(`${this.base}/teacher/class`, { name }));
  }

  async teacherCreateStudents(students: StudentInput[]): Promise<CreatedStudent[]> {
    const res = await firstValueFrom(
      this.http.post<{ students: CreatedStudent[] }>(`${this.base}/teacher/students`, { students }),
    );
    return res.students;
  }

  teacherRegenerateCode(studentId: number): Promise<{ studentId: number; code: string }> {
    return firstValueFrom(
      this.http.post<{ studentId: number; code: string }>(
        `${this.base}/teacher/students/${studentId}/code`,
        {},
      ),
    );
  }

  teacherProgress(): Promise<TeacherProgress> {
    return firstValueFrom(this.http.get<TeacherProgress>(`${this.base}/teacher/progress`));
  }

  teacherStudentDetail(studentId: number): Promise<StudentDetail> {
    return firstValueFrom(this.http.get<StudentDetail>(`${this.base}/teacher/students/${studentId}`));
  }
}
