import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

/** Réservé aux apprenants connectés. Les profs sont renvoyés vers leur espace. */
export const studentGuard: CanMatchFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (!auth.isAuthenticated()) {
    return router.createUrlTree(['/login']);
  }
  if (auth.role() === 'TEACHER') {
    return router.createUrlTree(['/teacher']);
  }
  return true;
};

/** Réservé aux professeurs connectés. */
export const teacherGuard: CanMatchFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (!auth.isAuthenticated()) {
    return router.createUrlTree(['/login']);
  }
  if (auth.role() !== 'TEACHER') {
    return router.createUrlTree(['/learn']);
  }
  return true;
};
