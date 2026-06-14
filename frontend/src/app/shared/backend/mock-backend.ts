import { Injectable } from '@angular/core';
import { TOKEN_KEY } from '../../core/config';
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

interface MockTeacher { id: number; email: string; password: string; fullName: string; classId: number | null; }
interface MockClass { id: number; name: string; teacherId: number; }
interface MockUser {
  id: number; classId: number | null; prenom: string; nom: string;
  email: string | null; password: string | null; status: 'PENDING' | 'ACTIVE'; avatarUrl: string | null;
}
interface MockCode { userId: number; code: string; redeemed: boolean; }
interface MockProgress { userId: number; languageCode: string; lessonSlug: string; lessonTitle: string; status: 'STARTED' | 'COMPLETED'; score: number; }

interface MockDb {
  seq: number;
  teachers: MockTeacher[];
  classes: MockClass[];
  users: MockUser[];
  codes: MockCode[];
  progress: MockProgress[];
}

const DB_KEY = 'cc.mockdb';

const LANGUAGES: LanguageMeta[] = [
  { code: 'python', name: 'Python', mode: 'PYODIDE', sortOrder: 1 },
  { code: 'html', name: 'HTML', mode: 'LIVE_PREVIEW', sortOrder: 2 },
  { code: 'css', name: 'CSS', mode: 'LIVE_PREVIEW', sortOrder: 3 },
  { code: 'java', name: 'Java', mode: 'OUTPUT_CHECK', sortOrder: 4 },
  { code: 'c', name: 'C', mode: 'OUTPUT_CHECK', sortOrder: 5 },
  { code: 'php', name: 'PHP', mode: 'OUTPUT_CHECK', sortOrder: 6 },
  { code: 'mysql', name: 'MySQL', mode: 'OUTPUT_CHECK', sortOrder: 7 },
];

/**
 * Implémentation "mock" : simule l'API entièrement en localStorage, avec un
 * jeu de démonstration. Permet d'utiliser l'application sans le backend Java.
 */
@Injectable()
export class MockBackend extends BackendPort {

  constructor() {
    super();
    if (!localStorage.getItem(DB_KEY)) {
      this.save(this.seed());
    }
  }

  /* --- Auth ------------------------------------------------------------ */

  async login(email: string, password: string): Promise<TokenResponse> {
    const db = this.load();
    const teacher = db.teachers.find((t) => eq(t.email, email) && t.password === password);
    if (teacher) {
      return { token: token(teacher.id, 'TEACHER'), role: 'TEACHER', email: teacher.email, displayName: teacher.fullName };
    }
    const user = db.users.find((u) => eq(u.email, email) && u.password === password && u.status === 'ACTIVE');
    if (user) {
      return { token: token(user.id, 'STUDENT'), role: 'STUDENT', email: user.email, displayName: name(user) };
    }
    throw err('Identifiants invalides.');
  }

  async redeemCode(code: string): Promise<RedeemResponse> {
    const db = this.load();
    const c = db.codes.find((x) => eq(x.code, code.trim()) && !x.redeemed);
    if (!c) {
      throw err('Code invalide ou déjà utilisé.');
    }
    const user = db.users.find((u) => u.id === c.userId)!;
    return { ticket: ticket(user.id), prenom: user.prenom, nom: user.nom };
  }

  async setCredentials(ticketStr: string, email: string, password: string): Promise<TokenResponse> {
    const db = this.load();
    const userId = parseTicket(ticketStr);
    const user = db.users.find((u) => u.id === userId);
    if (!user) {
      throw err('Ticket invalide.');
    }
    if (user.status === 'ACTIVE') {
      throw err('Ce compte est déjà activé.');
    }
    if (db.users.some((u) => u.id !== userId && eq(u.email, email))
        || db.teachers.some((t) => eq(t.email, email))) {
      throw err('Cette adresse email est déjà utilisée.');
    }
    user.email = email;
    user.password = password;
    user.status = 'ACTIVE';
    const c = db.codes.find((x) => x.userId === userId);
    if (c) { c.redeemed = true; }
    this.save(db);
    return { token: token(user.id, 'STUDENT'), role: 'STUDENT', email, displayName: name(user) };
  }

  async providers(): Promise<ProvidersResponse> {
    return { googleEnabled: false };
  }

  async me(): Promise<Me> {
    const id = this.currentId();
    const role = this.currentRole();
    const db = this.load();
    if (role === 'TEACHER') {
      const t = db.teachers.find((x) => x.id === id);
      if (!t) { throw err('Session expirée.'); }
      return { id: t.id, role: 'TEACHER', email: t.email, prenom: t.fullName, nom: null, avatarUrl: null, classId: t.classId };
    }
    const u = db.users.find((x) => x.id === id);
    if (!u) { throw err('Session expirée.'); }
    return { id: u.id, role: 'STUDENT', email: u.email, prenom: u.prenom, nom: u.nom, avatarUrl: u.avatarUrl, classId: u.classId };
  }

  /* --- Curriculum / progression --------------------------------------- */

  async listLanguages(): Promise<LanguageMeta[]> {
    return [...LANGUAGES];
  }

  async startLesson(p: StartLessonPayload): Promise<void> {
    const db = this.load();
    this.upsertProgress(db, this.currentId(), p.languageCode, p.lessonSlug, p.lessonTitle ?? p.lessonSlug);
    this.save(db);
  }

  async submit(p: SubmitProgressPayload): Promise<void> {
    const db = this.load();
    const row = this.upsertProgress(db, this.currentId(), p.languageCode, p.lessonSlug, p.lessonTitle ?? p.lessonSlug);
    if (p.score > row.score) { row.score = p.score; }
    if (p.lessonCompleted) { row.status = 'COMPLETED'; }
    this.save(db);
  }

  async myProgress(): Promise<MyProgressItem[]> {
    const db = this.load();
    const id = this.currentId();
    return db.progress
      .filter((r) => r.userId === id)
      .map((r) => ({ languageCode: r.languageCode, lessonSlug: r.lessonSlug, status: r.status, score: r.score }));
  }

  /* --- Espace professeur ---------------------------------------------- */

  async teacherGetClass(): Promise<ClassInfo | null> {
    const db = this.load();
    const cls = db.classes.find((c) => c.teacherId === this.currentId());
    return cls ? { id: cls.id, name: cls.name } : null;
  }

  async teacherCreateClass(nameStr: string): Promise<ClassInfo> {
    const db = this.load();
    const teacherId = this.currentId();
    let cls = db.classes.find((c) => c.teacherId === teacherId);
    if (!cls) {
      cls = { id: ++db.seq, name: nameStr, teacherId };
      db.classes.push(cls);
    } else {
      cls.name = nameStr;
    }
    const teacher = db.teachers.find((t) => t.id === teacherId);
    if (teacher) { teacher.classId = cls.id; }
    this.save(db);
    return { id: cls.id, name: cls.name };
  }

  async teacherCreateStudents(students: StudentInput[]): Promise<CreatedStudent[]> {
    const db = this.load();
    const cls = this.requireClass(db);
    const created: CreatedStudent[] = students.map((s) => {
      const user: MockUser = {
        id: ++db.seq, classId: cls.id, prenom: s.prenom, nom: s.nom,
        email: null, password: null, status: 'PENDING', avatarUrl: null,
      };
      db.users.push(user);
      const code = genCode();
      db.codes.push({ userId: user.id, code, redeemed: false });
      return { id: user.id, prenom: user.prenom, nom: user.nom, code };
    });
    this.save(db);
    return created;
  }

  async teacherRegenerateCode(studentId: number): Promise<{ studentId: number; code: string }> {
    const db = this.load();
    const cls = this.requireClass(db);
    const user = db.users.find((u) => u.id === studentId && u.classId === cls.id);
    if (!user) { throw err('Élève introuvable.'); }
    const code = genCode();
    const existing = db.codes.find((c) => c.userId === studentId);
    if (existing) { existing.code = code; existing.redeemed = false; }
    else { db.codes.push({ userId: studentId, code, redeemed: false }); }
    this.save(db);
    return { studentId, code };
  }

  async teacherProgress(): Promise<TeacherProgress> {
    const db = this.load();
    const cls = this.requireClass(db);
    const students = db.users
      .filter((u) => u.classId === cls.id)
      .sort((a, b) => (a.nom + a.prenom).localeCompare(b.nom + b.prenom));

    const rows = students.map((s) => {
      const list = db.progress.filter((r) => r.userId === s.id);
      const perLang = new Map<string, { started: number; completed: number; score: number }>();
      let started = 0, completed = 0, totalScore = 0;
      for (const r of list) {
        started++;
        totalScore += r.score;
        const agg = perLang.get(r.languageCode) ?? { started: 0, completed: 0, score: 0 };
        agg.started++;
        agg.score += r.score;
        if (r.status === 'COMPLETED') { completed++; agg.completed++; }
        perLang.set(r.languageCode, agg);
      }
      const code = db.codes.find((c) => c.userId === s.id);
      return {
        id: s.id, prenom: s.prenom, nom: s.nom, email: s.email, status: s.status,
        hasCode: !!code, codePrefix: code ? code.code.split('-')[0] : null, codeRedeemed: !!code && code.redeemed,
        lessonsStarted: started, lessonsCompleted: completed, totalScore,
        byLanguage: [...perLang.entries()].map(([languageCode, a]) => ({ languageCode, ...a })),
      };
    });
    return { className: cls.name, students: rows };
  }

  async teacherStudentDetail(studentId: number): Promise<StudentDetail> {
    const db = this.load();
    const cls = this.requireClass(db);
    const user = db.users.find((u) => u.id === studentId && u.classId === cls.id);
    if (!user) {
      throw err('Élève introuvable.');
    }
    const code = db.codes.find((c) => c.userId === studentId);
    const items = db.progress
      .filter((r) => r.userId === studentId)
      .map((r) => ({ languageCode: r.languageCode, lessonSlug: r.lessonSlug, status: r.status, score: r.score }));
    return {
      id: user.id, prenom: user.prenom, nom: user.nom, email: user.email, status: user.status,
      hasCode: !!code, codePrefix: code ? code.code.split('-')[0] : null, codeRedeemed: !!code && code.redeemed,
      items,
    };
  }

  /* --- Outils internes ------------------------------------------------- */

  private upsertProgress(db: MockDb, userId: number, languageCode: string, lessonSlug: string, lessonTitle: string): MockProgress {
    let row = db.progress.find((r) => r.userId === userId && r.lessonSlug === lessonSlug);
    if (!row) {
      row = { userId, languageCode, lessonSlug, lessonTitle, status: 'STARTED', score: 0 };
      db.progress.push(row);
    }
    return row;
  }

  private requireClass(db: MockDb): MockClass {
    const cls = db.classes.find((c) => c.teacherId === this.currentId());
    if (!cls) { throw err("Créez d'abord votre classe."); }
    return cls;
  }

  private currentId(): number {
    const t = localStorage.getItem(TOKEN_KEY);
    if (!t) { throw err('Non authentifié.'); }
    return parseToken(t).sub;
  }

  private currentRole(): 'TEACHER' | 'STUDENT' {
    const t = localStorage.getItem(TOKEN_KEY)!;
    return parseToken(t).role;
  }

  private load(): MockDb {
    return JSON.parse(localStorage.getItem(DB_KEY)!) as MockDb;
  }

  private save(db: MockDb): void {
    localStorage.setItem(DB_KEY, JSON.stringify(db));
  }

  private seed(): MockDb {
    const db: MockDb = { seq: 100, teachers: [], classes: [], users: [], codes: [], progress: [] };
    const teacher: MockTeacher = { id: 1, email: 'prof@codecole.fr', password: 'demo1234', fullName: 'Prof. Démo', classId: 1 };
    const cls: MockClass = { id: 2, name: 'Classe de démonstration', teacherId: 1 };
    teacher.classId = cls.id;
    db.teachers.push(teacher);
    db.classes.push(cls);

    db.users.push({ id: 10, classId: cls.id, prenom: 'Camille', nom: 'Martin', email: 'eleve@codecole.fr', password: 'demo1234', status: 'ACTIVE', avatarUrl: null });

    const pending: Array<[number, string, string, string]> = [
      [11, 'Léa', 'Bernard', 'DEMO-LEA'],
      [12, 'Hugo', 'Petit', 'DEMO-HUGO'],
      [13, 'Inès', 'Moreau', 'DEMO-INES'],
    ];
    for (const [id, prenom, nom, code] of pending) {
      db.users.push({ id, classId: cls.id, prenom, nom, email: null, password: null, status: 'PENDING', avatarUrl: null });
      db.codes.push({ userId: id, code, redeemed: false });
    }

    // Un peu de progression pour l'élève activé (rend le tableau prof vivant).
    db.progress.push(
      { userId: 10, languageCode: 'python', lessonSlug: 'py-01-hello', lessonTitle: 'Premiers pas', status: 'COMPLETED', score: 100 },
      { userId: 10, languageCode: 'python', lessonSlug: 'py-02-variables', lessonTitle: 'Variables et types', status: 'STARTED', score: 50 },
    );
    return db;
  }
}

/* --- Fonctions utilitaires de module ------------------------------------ */

function eq(a: string | null, b: string | null): boolean {
  return (a ?? '').toLowerCase() === (b ?? '').toLowerCase();
}

function name(u: MockUser): string {
  return `${u.prenom ?? ''} ${u.nom ?? ''}`.trim();
}

function token(sub: number, role: 'TEACHER' | 'STUDENT'): string {
  return 'mock.' + btoa(JSON.stringify({ sub, role }));
}

function parseToken(t: string): { sub: number; role: 'TEACHER' | 'STUDENT' } {
  return JSON.parse(atob(t.replace(/^mock\./, '')));
}

function ticket(sub: number): string {
  return 'mockticket.' + btoa(JSON.stringify({ sub }));
}

function parseTicket(t: string): number {
  return JSON.parse(atob(t.replace(/^mockticket\./, ''))).sub;
}

function genCode(): string {
  const alpha = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const pick = (n: number) => Array.from({ length: n }, () => alpha[Math.floor(Math.random() * alpha.length)]).join('');
  return `${pick(5)}-${pick(6)}`;
}

function err(message: string): Error {
  return new Error(message);
}
