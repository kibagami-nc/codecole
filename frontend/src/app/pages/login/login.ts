import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { APP_CONFIG } from '../../core/config';
import { AuthService } from '../../shared/auth.service';
import { BackendPort } from '../../shared/backend/backend.port';
import { humanError } from '../../shared/util';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login implements OnInit {
  private auth = inject(AuthService);
  private backend = inject(BackendPort);
  private router = inject(Router);

  protected readonly isMock = APP_CONFIG.backend === 'mock';
  protected email = signal('');
  protected password = signal('');
  protected error = signal('');
  protected loading = signal(false);
  protected googleEnabled = signal(false);

  async ngOnInit(): Promise<void> {
    if (this.auth.isAuthenticated()) {
      this.router.navigateByUrl(this.auth.homeRoute());
      return;
    }
    try {
      this.googleEnabled.set((await this.backend.providers()).googleEnabled);
    } catch {
      this.googleEnabled.set(false);
    }
  }

  async submit(): Promise<void> {
    this.error.set('');
    this.loading.set(true);
    try {
      await this.auth.login(this.email().trim(), this.password());
      this.router.navigateByUrl(this.auth.homeRoute());
    } catch (e) {
      this.error.set(humanError(e));
    } finally {
      this.loading.set(false);
    }
  }

  google(): void {
    this.auth.loginWithGoogle();
  }
}
