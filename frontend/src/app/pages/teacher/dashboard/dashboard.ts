import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BackendPort } from '../../../shared/backend/backend.port';
import { CurriculumService } from '../../../shared/curriculum.service';
import { StudentProgressRow, TeacherProgress } from '../../../shared/models';

@Component({
  selector: 'app-teacher-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class TeacherDashboard implements OnInit {
  private backend = inject(BackendPort);
  private curriculum = inject(CurriculumService);

  protected data = signal<TeacherProgress | null>(null);
  protected needsClass = signal(false);
  protected loading = signal(true);

  protected readonly languages = this.curriculum.languages;

  async ngOnInit(): Promise<void> {
    try {
      this.data.set(await this.backend.teacherProgress());
    } catch {
      this.needsClass.set(true);
    } finally {
      this.loading.set(false);
    }
  }

  protected total(code: string): number {
    return this.curriculum.lessonsFor(code).length;
  }

  protected completedFor(student: StudentProgressRow, code: string): number {
    return student.byLanguage.find((b) => b.languageCode === code)?.completed ?? 0;
  }
}
