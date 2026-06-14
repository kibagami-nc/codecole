import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { APP_CONFIG } from '../../core/config';
import { AuthService } from '../../shared/auth.service';
import { humanError } from '../../shared/util';

@Component({
  selector: 'app-redeem',
  imports: [FormsModule, RouterLink],
  templateUrl: './redeem.html',
  styleUrl: './redeem.scss',
})
export class Redeem {
  private auth = inject(AuthService);
  private router = inject(Router);

  protected readonly isMock = APP_CONFIG.backend === 'mock';
  protected step = signal<'code' | 'credentials'>('code');
  protected code = signal('');
  protected email = signal('');
  protected password = signal('');
  protected error = signal('');
  protected loading = signal(false);

  protected readonly greeting = computed(() => {
    const n = this.auth.redeemName();
    if (!n) {
      return '';
    }
    return `${n.prenom ?? ''} ${n.nom ?? ''}`.trim();
  });

  async submitCode(): Promise<void> {
    this.error.set('');
    this.loading.set(true);
    try {
      await this.auth.redeemCode(this.code().trim());
      this.step.set('credentials');
    } catch (e) {
      this.error.set(humanError(e));
    } finally {
      this.loading.set(false);
    }
  }

  async submitCredentials(): Promise<void> {
    this.error.set('');
    this.loading.set(true);
    try {
      await this.auth.setCredentials(this.email().trim(), this.password());
      this.router.navigateByUrl('/learn');
    } catch (e) {
      this.error.set(humanError(e));
    } finally {
      this.loading.set(false);
    }
  }
}
