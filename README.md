# CodeCole

Plateforme web pour **apprendre à coder depuis zéro** en **Python, HTML, CSS, Java, C et PHP**.

- **Apprenants** : parcours de leçons avec exercices exécutés dans le navigateur.
  - Python → exécution réelle via **Pyodide** (WebAssembly)
  - HTML / CSS → **aperçu live** dans une iframe
  - Java / C / PHP → lecture de code + **vérification de la sortie attendue**
- **Éditeur de code CodeMirror** (coloration syntaxique, numéros de ligne, indentation auto)
  et page **« Bac à sable »** pour coder librement (Python exécutable + page Web HTML/CSS/JS en direct).
- **Un exercice par page** (parcours pas-à-pas). Les exercices sont **paramétrés** : quitter la page
  (onglet/fenêtre/souris hors écran) régénère une **variante** du même type — anti-triche.
- **Examen final par chapitre** : chaque langage est découpé en chapitres, chacun terminé par un
  exam noté (variantes d'exercices, réussite à 70%, recommençable).
- **Élèves d'une classe** : le professeur crée les comptes et distribue un **code** ;
  à la première connexion l'élève choisit son email + mot de passe.
- **Apprenants autonomes** : connexion **Google** (OAuth2).
- **Professeur** : gère **une** classe et suit la progression de chaque élève.

> Conception sobre et éditoriale (papier crème, encre, un accent), entièrement responsive.

---

## Stack

| Couche   | Technologie |
|----------|-------------|
| Frontend | Angular 21 + SCSS (composants standalone, signals) |
| Backend  | Java 21 + Spring Boot 3.3 (REST, Spring Security, JWT, OAuth2) |
| Base     | PostgreSQL (base `code`, utilisateur `postgres`), gérée sous DBeaver |

```
codecole/
├─ db/         00_schema.sql  (à exécuter dans DBeaver)
├─ backend/    API Spring Boot (Maven)
└─ frontend/   application Angular
```

---

## Démarrage rapide (mode démo, sans backend)

Le frontend fonctionne **seul**, avec des données de démonstration en `localStorage` —
idéal pour découvrir l'application sans installer Java ni PostgreSQL.

```bash
cd frontend
npm install
npm start            # http://localhost:4200
```

**Comptes de démonstration :**

| Rôle  | Identifiants |
|-------|--------------|
| Professeur | `prof@codecole.fr` / `demo1234` |
| Élève (actif) | `eleve@codecole.fr` / `demo1234` |
| Élève (1re connexion) | code `DEMO-LEA`, `DEMO-HUGO` ou `DEMO-INES` |

Le mode est défini dans [`frontend/src/app/core/config.ts`](frontend/src/app/core/config.ts) :
`backend: 'mock'` (par défaut) ou `'live'`.

---

## Démarrage complet (backend réel)

### 1. Base de données (DBeaver / PostgreSQL)

```sql
CREATE DATABASE code;        -- une fois
```
Connecte-toi à la base `code`, puis exécute [`db/00_schema.sql`](db/00_schema.sql).

### 2. Backend (nécessite **JDK 21** + Maven ou un IDE Java)

```bash
cd backend
mvn spring-boot:run          # http://localhost:8080
```
Variables d'environnement utiles (valeurs par défaut entre parenthèses) :

| Variable | Rôle | Défaut |
|----------|------|--------|
| `DB_PASSWORD` | mot de passe PostgreSQL | `postgres` |
| `APP_JWT_SECRET` | secret de signature JWT (≥ 32 caractères) | secret de dev |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | active la connexion Google | *(vide)* |

Au démarrage en profil `dev`, un **professeur de démonstration** + une classe + des élèves
sont créés automatiquement ; les codes de première connexion s'affichent dans la console.

### 3. Frontend en mode live

Dans [`frontend/src/app/core/config.ts`](frontend/src/app/core/config.ts), mets `backend: 'live'`,
puis `npm start`. Le proxy `/api` → `http://localhost:8080` est déjà configuré
([`proxy.conf.json`](frontend/proxy.conf.json)).

---

## Connexion Google (optionnelle)

La connexion Google est **construite mais inactive** tant que les identifiants ne sont pas fournis
(le bouton reste masqué). Pour l'activer :

1. Crée des identifiants OAuth2 dans la **Google Cloud Console**.
2. Ajoute l'URI de redirection autorisée : `http://localhost:8080/login/oauth2/code/google`.
3. Lance le backend avec `GOOGLE_CLIENT_ID` et `GOOGLE_CLIENT_SECRET`.

Aucune modification de code n'est nécessaire.

---

## Notes

- **Pyodide** est chargé à la demande depuis un CDN (jsDelivr) à la première exécution Python ;
  une connexion internet est donc requise pour ce module (il peut être auto-hébergé au besoin).
- L'exécution Python tourne dans un **Web Worker** : une boucle infinie est interrompue
  automatiquement au bout de quelques secondes, sans figer la page.
- Le contenu des leçons vit dans [`frontend/src/app/data/`](frontend/src/app/data/) ; le parcours
  **Python est complet**, les autres langages disposent du moteur + leçons d'exemple à étoffer.

---

## Déploiement

Mise en production sur un serveur **Ubuntu** (Nginx + Spring Boot + PostgreSQL, HTTPS) :
voir **[DEPLOYMENT.md](DEPLOYMENT.md)**.

> ⚠️ Java est compilé/exécuté côté serveur (`/api/execute/java`). En dev la route est ouverte
> sans authentification : **à sécuriser ou désactiver avant toute mise en ligne** (voir DEPLOYMENT.md).
