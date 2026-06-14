import { Injectable, signal } from '@angular/core';
import { APP_CONFIG, TOKEN_KEY } from '../../core/config';
import { RunResult } from './runner.types';

/* --- Types minimaux des moteurs chargés depuis un CDN -------------------- */
interface SqlJsStatic {
  Database: new () => SqlJsDatabase;
}
interface SqlJsDatabase {
  run(sql: string): void;
  exec(sql: string): { columns: string[]; values: unknown[][] }[];
  close(): void;
}
interface JsCppStatic {
  run(code: string, input: string, config: unknown): number;
}
interface PhpWebLike {
  addEventListener(type: string, cb: (e: { detail: string[] }) => void): void;
  run(code: string): Promise<unknown>;
  ready?: Promise<unknown>;
}

const SQL_VERSION = '1.12.0';
const SQL_UMD = `https://cdn.jsdelivr.net/npm/sql.js@${SQL_VERSION}/dist/sql-wasm.js`;
const SQL_DIST = `https://cdn.jsdelivr.net/npm/sql.js@${SQL_VERSION}/dist/`;
const JSCPP_ESM = 'https://esm.sh/JSCPP@2.0.9';
const PHP_ESM = 'https://cdn.jsdelivr.net/npm/php-wasm@0.1.0/PhpWeb.mjs';

/**
 * Exécute le code des langages « côté serveur » directement dans le navigateur,
 * chaque moteur étant chargé paresseusement sur le fil principal :
 *   - mysql → sql.js (SQLite/WASM)   - c → JSCPP (interprète JS)   - php → php-wasm
 * Java fait exception : il s'exécute sur le backend Spring Boot (route /execute),
 * disponible uniquement quand le serveur tourne (mode « live »).
 */
@Injectable({ providedIn: 'root' })
export class CodeRunnerService {
  /** true pendant une exécution (chargement du moteur compris). */
  readonly busy = signal(false);

  private sqlReady?: Promise<SqlJsStatic>;
  private cReady?: Promise<JsCppStatic>;
  private phpReady?: Promise<new () => PhpWebLike>;

  /** Indique si le langage peut s'exécuter dans ce contexte. Java tente toujours
   *  le backend ; s'il n'est pas démarré, l'exécution renvoie un message clair. */
  canRun(lang: string): boolean {
    return lang === 'mysql' || lang === 'c' || lang === 'php' || lang === 'java';
  }

  /** Exécute `code` pour le langage donné. `setupSql` ne sert qu'à MySQL. */
  async run(lang: string, code: string, setupSql?: string): Promise<RunResult> {
    if (lang === 'java') {
      return this.runJava(code);
    }
    this.busy.set(true);
    try {
      switch (lang) {
        case 'mysql':
          return await this.runSql(setupSql, code);
        case 'c':
          return await this.runC(code);
        case 'php':
          return await this.runPhp(code);
        default:
          return { stdout: '', error: `Langage non exécutable : ${lang}.` };
      }
    } catch (e) {
      return { stdout: '', error: e instanceof Error ? e.message : String(e) };
    } finally {
      this.busy.set(false);
    }
  }

  /* --- MySQL (sql.js) --------------------------------------------------- */
  private async runSql(setupSql: string | undefined, code: string): Promise<RunResult> {
    let SQL: SqlJsStatic;
    try {
      SQL = await this.getSql();
    } catch (e) {
      return { stdout: '', error: 'Impossible de charger le moteur SQL : ' + msg(e) };
    }
    let db: SqlJsDatabase | null = null;
    try {
      db = new SQL.Database();
      if (setupSql && setupSql.trim()) {
        db.run(setupSql);
      }
      const results = db.exec(code);
      return { stdout: formatSql(results), error: null };
    } catch (e) {
      return { stdout: '', error: msg(e) };
    } finally {
      db?.close();
    }
  }

  private getSql(): Promise<SqlJsStatic> {
    if (!this.sqlReady) {
      this.sqlReady = loadScript(SQL_UMD).then(() => {
        const initSqlJs = (self as unknown as {
          initSqlJs: (o: { locateFile: (f: string) => string }) => Promise<SqlJsStatic>;
        }).initSqlJs;
        return initSqlJs({ locateFile: (f: string) => SQL_DIST + f });
      });
    }
    return this.sqlReady;
  }

  /* --- C (JSCPP) -------------------------------------------------------- */
  private async runC(code: string): Promise<RunResult> {
    let JSCPP: JsCppStatic;
    try {
      JSCPP = await this.getC();
    } catch (e) {
      return { stdout: '', error: 'Impossible de charger le moteur C : ' + msg(e) };
    }
    let out = '';
    const config = { stdio: { write: (s: string) => { out += s; } }, unsigned_overflow: 'warn', maxTimeout: 5000 };
    // JSCPP refuse `int main(void)` (pourtant standard) : on le ramène à `main()`.
    const prepared = code.replace(/\bmain\s*\(\s*void\s*\)/g, 'main()');
    try {
      JSCPP.run(prepared, '', config);
      return { stdout: out, error: null };
    } catch (e) {
      return { stdout: out, error: msg(e) };
    }
  }

  private getC(): Promise<JsCppStatic> {
    if (!this.cReady) {
      const url = JSCPP_ESM;
      this.cReady = import(/* @vite-ignore */ url).then((m) => (m.default ?? m) as JsCppStatic);
    }
    return this.cReady;
  }

  /* --- PHP (php-wasm) --------------------------------------------------- */
  private async runPhp(code: string): Promise<RunResult> {
    let PhpWeb: new () => PhpWebLike;
    try {
      PhpWeb = await this.getPhp();
    } catch (e) {
      return { stdout: '', error: 'Impossible de charger le moteur PHP : ' + msg(e) };
    }
    try {
      const php = new PhpWeb();
      let out = '';
      let err = '';
      php.addEventListener('output', (e) => { out += (e.detail || []).join(''); });
      php.addEventListener('error', (e) => { err += (e.detail || []).join(''); });
      if (php.ready) {
        await php.ready;
      }
      await php.run(code);
      return { stdout: out, error: err.trim() ? err.trim() : null };
    } catch (e) {
      return { stdout: '', error: msg(e) };
    }
  }

  private getPhp(): Promise<new () => PhpWebLike> {
    if (!this.phpReady) {
      const url = PHP_ESM;
      this.phpReady = import(/* @vite-ignore */ url).then(
        (m) => (m.PhpWeb ?? m.default) as new () => PhpWebLike,
      );
    }
    return this.phpReady;
  }

  /* --- Java (backend Spring Boot : compile javac + exécute) -------------
     Java ne peut pas tourner dans le navigateur : on appelle TOUJOURS le backend
     (via le proxy /api → :8080), indépendamment du mode mock/live, pour garder
     l'appli autonome tout en permettant Java dès que le serveur est lancé. */
  private async runJava(code: string): Promise<RunResult> {
    this.busy.set(true);
    try {
      const token = localStorage.getItem(TOKEN_KEY);
      const res = await fetch(`${APP_CONFIG.apiBase}/execute/java`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ code }),
      });
      if (!res.ok) {
        // Un backend sain répond 200 (même pour une compilation en échec) : un
        // statut d'erreur signifie qu'il n'est pas joignable / pas prêt.
        return { stdout: '', error: javaServerHint(`réponse ${res.status}`) };
      }
      const data = (await res.json()) as { stdout?: string; error?: string | null };
      return { stdout: data.stdout ?? '', error: data.error ?? null };
    } catch {
      return { stdout: '', error: javaServerHint('serveur injoignable') };
    } finally {
      this.busy.set(false);
    }
  }
}

function msg(e: unknown): string {
  return e instanceof Error ? e.message : String(e);
}

/** Message clair quand le backend Java n'est pas joignable. */
function javaServerHint(reason: string): string {
  return (
    `Java a besoin du serveur (${reason}). Démarre le backend Spring Boot ` +
    '(mvn spring-boot:run, ou via ton IDE), puis relance — le reste de l’appli continue de fonctionner sans serveur.'
  );
}

/** Charge un script classique (UMD) via une balise <script>. */
function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[data-src="${src}"]`);
    if (existing) {
      resolve();
      return;
    }
    const s = document.createElement('script');
    s.src = src;
    s.dataset['src'] = src;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error('chargement du script ' + src));
    document.head.appendChild(s);
  });
}

/** Formate le dernier jeu de résultats selon la convention du cours. */
function formatSql(results: { columns: string[]; values: unknown[][] }[]): string {
  if (!results || results.length === 0) {
    return '';
  }
  const last = results[results.length - 1];
  const cell = (v: unknown) => (v === null || v === undefined ? 'NULL' : String(v));
  const header = last.columns.join(' | ');
  const rows = last.values.map((row) => row.map(cell).join(' | '));
  return [header, ...rows].join('\n');
}
