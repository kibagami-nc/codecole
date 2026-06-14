import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { BackendPort } from '../../../shared/backend/backend.port';
import { ClassInfo, CreatedStudent, StudentInput, StudentProgressRow } from '../../../shared/models';
import { humanError } from '../../../shared/util';

@Component({
  selector: 'app-teacher-students',
  imports: [FormsModule, RouterLink],
  templateUrl: './students.html',
  styleUrl: './students.scss',
})
export class TeacherStudents implements OnInit {
  private backend = inject(BackendPort);

  protected classInfo = signal<ClassInfo | null>(null);
  protected className = signal('');
  protected roster = signal<StudentProgressRow[]>([]);
  protected rows = signal<StudentInput[]>([{ prenom: '', nom: '' }]);
  protected created = signal<CreatedStudent[]>([]);
  protected regenerated = signal<Record<number, string>>({});
  protected error = signal('');
  protected notice = signal('');
  protected loading = signal(true);

  async ngOnInit(): Promise<void> {
    await this.load();
  }

  private async load(): Promise<void> {
    this.loading.set(true);
    try {
      this.classInfo.set(await this.backend.teacherGetClass());
      if (this.classInfo()) {
        await this.loadRoster();
      }
    } catch (e) {
      this.error.set(humanError(e));
    } finally {
      this.loading.set(false);
    }
  }

  private async loadRoster(): Promise<void> {
    try {
      const d = await this.backend.teacherProgress();
      this.roster.set(d.students);
    } catch {
      this.roster.set([]);
    }
  }

  async createClass(): Promise<void> {
    const name = this.className().trim();
    if (!name) {
      return;
    }
    this.error.set('');
    try {
      this.classInfo.set(await this.backend.teacherCreateClass(name));
      await this.loadRoster();
    } catch (e) {
      this.error.set(humanError(e));
    }
  }

  addRow(): void {
    this.rows.update((r) => [...r, { prenom: '', nom: '' }]);
  }

  removeRow(i: number): void {
    this.rows.update((r) => (r.length > 1 ? r.filter((_, idx) => idx !== i) : r));
  }

  setRow(i: number, field: 'prenom' | 'nom', value: string): void {
    this.rows.update((r) => r.map((row, idx) => (idx === i ? { ...row, [field]: value } : row)));
  }

  async submitStudents(): Promise<void> {
    const valid = this.rows().filter((r) => r.prenom.trim() && r.nom.trim());
    if (valid.length === 0) {
      this.error.set('Renseignez au moins un élève (prénom et nom).');
      return;
    }
    this.error.set('');
    try {
      this.created.set(await this.backend.teacherCreateStudents(valid));
      this.rows.set([{ prenom: '', nom: '' }]);
      await this.loadRoster();
    } catch (e) {
      this.error.set(humanError(e));
    }
  }

  async regenerate(studentId: number): Promise<void> {
    this.error.set('');
    try {
      const res = await this.backend.teacherRegenerateCode(studentId);
      this.regenerated.update((m) => ({ ...m, [studentId]: res.code }));
    } catch (e) {
      this.error.set(humanError(e));
    }
  }

  copy(text: string): void {
    navigator.clipboard?.writeText(text);
    this.notice.set('Code copié dans le presse-papier.');
    setTimeout(() => this.notice.set(''), 2200);
  }
}
