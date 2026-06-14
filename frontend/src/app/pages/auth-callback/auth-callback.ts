import { Component, OnInit, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../shared/auth.service';
import { humanError } from '../../shared/util';

/** Reçoit le jeton renvoyé par Google dans le fragment (#token=...). */
@Component({
  selector: 'app-auth-callback',
  template: `
    <section class="callback container">
      <div class="card">
        @if (error()) {
          <h2>Connexion impossible</h2>
          <p class="muted">{{ error() }}</p>
          <a class="btn" href="/login">Retour à la connexion</a>
        } @else {
          <h2>Connexion en cours…</h2>
          <p class="muted">Un instant, on prépare ton espace.</p>
        }
      </div>
    </section>
  `,
  styles: [`
    .callback { display: flex; justify-content: center; padding-block: clamp(60px, 12vw, 140px); }
    .card { max-width: 440px; text-align: center; }
  `],
})
export class AuthCallback implements OnInit {
  private auth = inject(AuthService);
  private router = inject(Router);
  protected error = signal('');

  async ngOnInit(): Promise<void> {
    const fragment = window.location.hash.replace(/^#/, '');
    const token = new URLSearchParams(fragment).get('token');
    if (!token) {
      this.error.set('Jeton de connexion manquant.');
      return;
    }
    try {
      await this.auth.consumeCallbackToken(token);
      // Nettoie le fragment puis entre dans l'espace apprenant.
      history.replaceState(null, '', '/auth/callback');
      this.router.navigateByUrl('/learn');
    } catch (e) {
      this.error.set(humanError(e));
    }
  }
}
