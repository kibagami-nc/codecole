import { Routes } from '@angular/router';
import { studentGuard, teacherGuard } from './shared/guards';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },

  // Public
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then((m) => m.Login),
  },
  {
    path: 'redeem',
    loadComponent: () => import('./pages/redeem/redeem').then((m) => m.Redeem),
  },
  {
    path: 'auth/callback',
    loadComponent: () => import('./pages/auth-callback/auth-callback').then((m) => m.AuthCallback),
  },

  // Espace apprenant
  {
    path: 'learn',
    canMatch: [studentGuard],
    loadComponent: () => import('./pages/learn/dashboard/dashboard').then((m) => m.LearnDashboard),
  },
  {
    path: 'learn/:lang',
    canMatch: [studentGuard],
    loadComponent: () => import('./pages/learn/language/language').then((m) => m.LearnLanguage),
  },
  {
    path: 'learn/:lang/exam/:examSlug',
    canMatch: [studentGuard],
    loadComponent: () => import('./pages/exam/exam').then((m) => m.Exam),
  },
  {
    path: 'learn/:lang/cours/:chapterSlug',
    canMatch: [studentGuard],
    loadComponent: () => import('./pages/course/course').then((m) => m.Course),
  },
  {
    path: 'learn/:lang/:lessonSlug',
    canMatch: [studentGuard],
    loadComponent: () => import('./pages/learn/lesson/lesson').then((m) => m.LearnLesson),
  },
  {
    path: 'bac-a-sable',
    canMatch: [studentGuard],
    loadComponent: () => import('./pages/sandbox/sandbox').then((m) => m.Sandbox),
  },

  // Espace professeur
  {
    path: 'teacher',
    canMatch: [teacherGuard],
    loadComponent: () => import('./pages/teacher/dashboard/dashboard').then((m) => m.TeacherDashboard),
  },
  {
    path: 'teacher/students',
    canMatch: [teacherGuard],
    loadComponent: () => import('./pages/teacher/students/students').then((m) => m.TeacherStudents),
  },
  {
    path: 'teacher/student/:id',
    canMatch: [teacherGuard],
    loadComponent: () =>
      import('./pages/teacher/student-detail/student-detail').then((m) => m.TeacherStudentDetail),
  },

  { path: '**', redirectTo: 'login' },
];
