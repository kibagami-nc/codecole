import { Injectable, computed, inject, signal } from '@angular/core';
import { APP_CONFIG, TOKEN_KEY } from '../core/config';
import { BackendPort } from './backend/backend.port';
import { Me, RedeemResponse, Role } from './models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private backend = inject(BackendPort);

  readonly token = signal<string | null>(localStorage.getItem(TOKEN_KEY));
  readonly me = signal<Me | null>(null);

  readonly role = computed<Role | null>(() => this.me()?.role ?? null);
  readonly isAuthenticated = computed(() => !!this.token() && !!this.me());

  /** Ticket de rachat conservé entre l'étape "code" et "définir le mot de passe". */
  private ticket = signal<string | null>(null);
  readonly redeemName = signal<{ prenom: string | null; nom: string | null } | null>(null);

  /** Appelé au démarrage : recharge le profil si un jeton est présent. */
  async bootstrap(): Promise<void> {
    if (!this.token()) {
      return;
    }
    try {
      this.me.set(await this.backend.me());
    } catch {
      this.clearSession();
    }
  }

  async login(email: string, password: string): Promise<Role> {
    const res = await this.backend.login(email, password);
    this.setToken(res.token);
    this.me.set(await this.backend.me());
    return res.role;
  }

  async redeemCode(code: string): Promise<RedeemResponse> {
    const res = await this.backend.redeemCode(code);
    this.ticket.set(res.ticket);
    this.redeemName.set({ prenom: res.prenom, nom: res.nom });
    return res;
  }

  hasPendingTicket(): boolean {
    return !!this.ticket();
  }

  async setCredentials(email: string, password: string): Promise<void> {
    const t = this.ticket();
    if (!t) {
      throw new Error('Aucun code validé. Recommencez la première connexion.');
    }
    const res = await this.backend.setCredentials(t, email, password);
    this.setToken(res.token);
    this.ticket.set(null);
    this.redeemName.set(null);
    this.me.set(await this.backend.me());
  }

  loginWithGoogle(): void {
    window.location.href = APP_CONFIG.googleStartUrl;
  }

  async consumeCallbackToken(token: string): Promise<void> {
    this.setToken(token);
    this.me.set(await this.backend.me());
  }

  logout(): void {
    this.clearSession();
  }

  clearSession(): void {
    localStorage.removeItem(TOKEN_KEY);
    this.token.set(null);
    this.me.set(null);
  }

  homeRoute(): string {
    return this.role() === 'TEACHER' ? '/teacher' : '/learn';
  }

  private setToken(token: string): void {
    localStorage.setItem(TOKEN_KEY, token);
    this.token.set(token);
  }
}
