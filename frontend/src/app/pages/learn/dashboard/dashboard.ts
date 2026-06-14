import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../shared/auth.service';
import { CurriculumService } from '../../../shared/curriculum.service';
import { RunnerMode } from '../../../shared/models';
import { ProgressService } from '../../../shared/progress.service';

@Component({
  selector: 'app-learn-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class LearnDashboard implements OnInit {
  private curriculum = inject(CurriculumService);
  protected progress = inject(ProgressService);
  private auth = inject(AuthService);

  protected readonly languages = this.curriculum.languages;

  async ngOnInit(): Promise<void> {
    await this.progress.refresh();
  }

  protected firstName(): string {
    return this.auth.me()?.prenom ?? '';
  }

  protected total(code: string): number {
    return this.curriculum.lessonsFor(code).length;
  }

  protected done(code: string): number {
    return this.progress.completedCount(this.curriculum.lessonsFor(code).map((l) => l.slug));
  }

  protected pct(code: string): number {
    const t = this.total(code);
    return t ? Math.round((this.done(code) / t) * 100) : 0;
  }

  protected modeLabel(mode: RunnerMode): string {
    switch (mode) {
      case 'PYODIDE': return 'exécution';
      case 'LIVE_PREVIEW': return 'aperçu live';
      case 'OUTPUT_CHECK': return 'lecture de code';
    }
  }
}
