# Déploiement de CodeCole sur un serveur Ubuntu

Guide de mise en production sur **Ubuntu 22.04 / 24.04**. Architecture cible :

```
                 Internet (HTTPS)
                        │
                   ┌────▼─────┐
                   │  Nginx   │  443/80
                   │          │
   fichiers statiques (Angular)│  proxy /api, /oauth2 → 127.0.0.1:8080
                   └────┬─────┘
                        │
                 ┌──────▼───────┐        ┌──────────────┐
                 │ Spring Boot  │◄──────►│  PostgreSQL  │
                 │ (java -jar)  │  JDBC  │   base "code"│
                 │  :8080 local │        └──────────────┘
                 └──────────────┘
   (compile/exécute le Java des élèves via javac/java)
```

- **Frontend** Angular → fichiers statiques servis par Nginx.
- **Backend** Spring Boot → service `systemd` (`java -jar`), écoute en local sur `:8080`.
- **Base** PostgreSQL locale.
- Nginx fait le **reverse-proxy** de `/api` (et `/oauth2`) vers le backend et sert l'app + le routage Angular.

---

## ⚠️ Sécurité — à lire avant tout

Le backend **compile et exécute du code Java arbitraire** (`/api/execute/java`, via `javac`/`java`). En développement, cette route est **ouverte sans authentification** (`SecurityConfig`). **En production, c'est un risque majeur** (exécution de code côté serveur).

Avant d'exposer le serveur, choisis une option :

1. **Désactiver l'exécution serveur** : ne pas déployer `ExecuteController` (ou le retirer). Java redeviendra « écris + (exécute quand un serveur dispo) ». Les autres langages tournent dans le navigateur, sans backend.
2. **Restreindre + isoler** : dans `backend/.../config/SecurityConfig.java`, **supprime la ligne** `requestMatchers("/api/execute/**").permitAll()` (la route passe alors sous `.anyRequest().authenticated()` → JWT requis), **et** isole l'exécution (conteneur dédié, utilisateur sans privilèges, quotas CPU/mémoire, pas d'accès réseau, timeouts — déjà 10 s dans `JavaExecService`).

Ne déploie jamais la route `/api/execute/**` ouverte sur Internet.

---

## 1. Préparer le serveur

```bash
sudo apt update && sudo apt upgrade -y

# JDK 21 (compile ET exécute : il faut le JDK complet, pas seulement le JRE,
# car le backend appelle "javac")
sudo apt install -y openjdk-21-jdk

# Node.js 20 LTS (pour builder le frontend) + Nginx + PostgreSQL + Certbot
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs nginx postgresql certbot python3-certbot-nginx git

java -version   # doit afficher 21.x
node -v         # doit afficher 20.x
```

Maven n'est pas indispensable : le projet n'a pas de wrapper, donc soit tu installes Maven (`sudo apt install -y maven`), soit tu **builds le `.jar` sur ta machine** et tu n'envoies que le jar.

---

## 2. Récupérer le code

```bash
cd /opt
sudo git clone https://github.com/<ton-compte>/<ton-repo>.git codecole
sudo chown -R $USER:$USER /opt/codecole
cd /opt/codecole
```

---

## 3. PostgreSQL

```bash
sudo -u postgres psql <<'SQL'
CREATE DATABASE code;
ALTER USER postgres WITH PASSWORD 'un_mot_de_passe_solide';
SQL

# Charger le schéma
sudo -u postgres psql -d code -f /opt/codecole/db/00_schema.sql
```

> Tu peux aussi créer un utilisateur dédié (au lieu de `postgres`) et l'utiliser via `DB_USER`/`DB_PASSWORD`.

---

## 4. Backend (Spring Boot)

### Construire le jar

```bash
cd /opt/codecole/backend
mvn clean package -DskipTests        # produit target/codecole-api-0.1.0.jar
```

### Créer le service systemd

Crée `/etc/systemd/system/codecole.service` :

```ini
[Unit]
Description=CodeCole API (Spring Boot)
After=network.target postgresql.service

[Service]
User=codecole
WorkingDirectory=/opt/codecole/backend
# JDK complet sur le PATH : le backend lance "javac"/"java" pour exécuter le Java
Environment=JAVA_HOME=/usr/lib/jvm/java-21-openjdk-amd64
Environment=PATH=/usr/lib/jvm/java-21-openjdk-amd64/bin:/usr/bin:/bin
# --- Configuration (voir application-prod.yml) ---
Environment=SPRING_PROFILES_ACTIVE=prod
Environment=DB_URL=jdbc:postgresql://localhost:5432/code
Environment=DB_USER=postgres
Environment=DB_PASSWORD=un_mot_de_passe_solide
Environment=APP_JWT_SECRET=remplace-par-un-secret-aleatoire-de-32-caracteres-min
Environment=APP_CORS_ORIGINS=https://ton-domaine.fr
Environment=APP_OAUTH_SUCCESS_REDIRECT=https://ton-domaine.fr/auth/callback
# Google (optionnel) :
# Environment=GOOGLE_CLIENT_ID=...
# Environment=GOOGLE_CLIENT_SECRET=...
ExecStart=/usr/lib/jvm/java-21-openjdk-amd64/bin/java -jar /opt/codecole/backend/target/codecole-api-0.1.0.jar
SuccessExitStatus=143
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

Crée l'utilisateur de service puis démarre :

```bash
sudo useradd -r -s /usr/sbin/nologin codecole || true
sudo chown -R codecole:codecole /opt/codecole/backend
sudo systemctl daemon-reload
sudo systemctl enable --now codecole
sudo systemctl status codecole          # doit être "active (running)"
curl -s localhost:8080/api/curriculum/languages   # doit répondre du JSON
```

Génère un secret JWT solide : `openssl rand -base64 48`.

---

## 5. Frontend (Angular)

### Passer l'app en mode serveur

Édite `frontend/src/app/core/config.ts` :

```ts
export const APP_CONFIG = {
  backend: 'live',                 // ← au lieu de 'mock'
  apiBase: '/api',
  googleStartUrl: 'https://ton-domaine.fr/oauth2/authorization/google',
};
```

### Builder

```bash
cd /opt/codecole/frontend
npm ci
npm run build                      # sortie dans dist/frontend/browser/
```

### Publier les fichiers

```bash
sudo mkdir -p /var/www/codecole
sudo cp -r dist/frontend/browser/* /var/www/codecole/
sudo chown -R www-data:www-data /var/www/codecole
```

> Le chemin de sortie peut varier (`dist/frontend/browser` avec l'application builder d'Angular). Vérifie où se trouve `index.html` après le build.

---

## 6. Nginx

Crée `/etc/nginx/sites-available/codecole` :

```nginx
server {
    listen 80;
    server_name ton-domaine.fr;

    root /var/www/codecole;
    index index.html;

    # API + OAuth2 → backend Spring Boot (local)
    location /api/ {
        proxy_pass http://127.0.0.1:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
    location /oauth2/ {
        proxy_pass http://127.0.0.1:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
    location /login/oauth2/ {
        proxy_pass http://127.0.0.1:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Routage côté client Angular : tout le reste → index.html
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

Activer + HTTPS :

```bash
sudo ln -s /etc/nginx/sites-available/codecole /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d ton-domaine.fr        # certificat Let's Encrypt + redirection HTTPS
```

L'app est alors disponible sur **https://ton-domaine.fr**.

---

## 7. Connexion Google (optionnel)

Si tu actives `GOOGLE_CLIENT_ID`/`GOOGLE_CLIENT_SECRET` :

- Dans la console Google Cloud, autorise l'URI de redirection :
  `https://ton-domaine.fr/login/oauth2/code/google`
- Mets `APP_OAUTH_SUCCESS_REDIRECT=https://ton-domaine.fr/auth/callback`.
- Sans ces variables, le bouton Google reste inerte (le reste fonctionne).

---

## 8. Mettre à jour

```bash
cd /opt/codecole && git pull

# Backend
cd backend && mvn clean package -DskipTests
sudo systemctl restart codecole

# Frontend
cd ../frontend && npm ci && npm run build
sudo rm -rf /var/www/codecole/* && sudo cp -r dist/frontend/browser/* /var/www/codecole/
sudo chown -R www-data:www-data /var/www/codecole
```

---

## Aide-mémoire

| Élément | Valeur |
|---|---|
| Backend | service `codecole` (systemd), `:8080` local, profil `prod` |
| Logs backend | `journalctl -u codecole -f` |
| Frontend | `/var/www/codecole`, servi par Nginx |
| Base | PostgreSQL `code` ; schéma = `db/00_schema.sql` |
| Secrets | variables d'environnement du service (JWT, DB, OAuth) |
| ⚠️ Exécution Java | sécuriser ou désactiver `/api/execute/**` (voir § Sécurité) |
