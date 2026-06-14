import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { APP_CONFIG } from './core/config';
import { AuthService } from './shared/auth.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  protected readonly isMock = APP_CONFIG.backend === 'mock';

  protected readonly displayName = computed(() => {
    const me = this.auth.me();
    if (!me) {
      return '';
    }
    return `${me.prenom ?? ''} ${me.nom ?? ''}`.trim() || (me.email ?? 'Compte');
  });

  protected logout(): void {
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }
}
