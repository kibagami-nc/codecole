import { Injectable, computed, inject, signal } from '@angular/core';
import { BackendPort } from './backend/backend.port';
import { MyProgressItem, StartLessonPayload, SubmitProgressPayload } from './models';

/** Suit la progression de l'apprenant courant (cache local + synchro backend). */
@Injectable({ providedIn: 'root' })
export class ProgressService {
  private backend = inject(BackendPort);

  private readonly bySlug = signal<Record<string, MyProgressItem>>({});
  readonly loaded = signal(false);
  readonly items = computed(() => Object.values(this.bySlug()));

  async refresh(): Promise<void> {
    try {
      const items = await this.backend.myProgress();
      const map: Record<string, MyProgressItem> = {};
      for (const item of items) {
        map[item.lessonSlug] = item;
      }
      this.bySlug.set(map);
      this.loaded.set(true);
    } catch {
      // En cas d'échec réseau on garde l'état courant (souvent vide).
    }
  }

  status(slug: string): 'STARTED' | 'COMPLETED' | null {
    return this.bySlug()[slug]?.status ?? null;
  }

  score(slug: string): number {
    return this.bySlug()[slug]?.score ?? 0;
  }

  completedCount(slugs: string[]): number {
    const map = this.bySlug();
    return slugs.filter((s) => map[s]?.status === 'COMPLETED').length;
  }

  async start(payload: StartLessonPayload): Promise<void> {
    this.localUpsert(payload.lessonSlug, payload.languageCode, 'STARTED');
    try {
      await this.backend.startLesson(payload);
    } catch {
      // silencieux : la progression locale reste affichée
    }
  }

  async submit(payload: SubmitProgressPayload): Promise<void> {
    this.localUpsert(
      payload.lessonSlug,
      payload.languageCode,
      payload.lessonCompleted ? 'COMPLETED' : 'STARTED',
      payload.score,
    );
    await this.backend.submit(payload);
  }

  private localUpsert(
    slug: string,
    languageCode: string,
    status: 'STARTED' | 'COMPLETED',
    score?: number,
  ): void {
    const map = { ...this.bySlug() };
    const prev = map[slug];
    map[slug] = {
      languageCode,
      lessonSlug: slug,
      status: status === 'COMPLETED' || prev?.status === 'COMPLETED' ? status : 'STARTED',
      score: Math.max(prev?.score ?? 0, score ?? 0),
    };
    this.bySlug.set(map);
  }
}
