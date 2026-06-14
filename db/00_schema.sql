-- ============================================================================
-- CodeCole — schéma PostgreSQL
-- Base: "code"  ·  Utilisateur: "postgres"  ·  À exécuter dans DBeaver.
--
--   1) Créer la base (une seule fois) :   CREATE DATABASE code;
--   2) Se connecter à la base "code" puis exécuter ce script.
--
-- Le texte des leçons vit côté frontend (src/app/data). La base ne stocke que
-- l'identité, les slugs, les sorties attendues et la progression.
-- ============================================================================

BEGIN;

-- Repartir d'un état propre (ordre inverse des dépendances).
DROP TABLE IF EXISTS submission       CASCADE;
DROP TABLE IF EXISTS lesson_progress  CASCADE;
DROP TABLE IF EXISTS exercise         CASCADE;
DROP TABLE IF EXISTS lesson           CASCADE;
DROP TABLE IF EXISTS language         CASCADE;
DROP TABLE IF EXISTS login_code       CASCADE;
DROP TABLE IF EXISTS app_user         CASCADE;
DROP TABLE IF EXISTS school_class      CASCADE;
DROP TABLE IF EXISTS teacher          CASCADE;

-- ----------------------------------------------------------------------------
-- Professeurs (un prof possède exactement une classe)
-- ----------------------------------------------------------------------------
CREATE TABLE teacher (
    id            BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    email         VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    full_name     VARCHAR(160),
    created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ----------------------------------------------------------------------------
-- Classes — contrainte UNIQUE(teacher_id) => un prof = une seule classe
-- (table "school_class" : "class" est un mot réservé SQL)
-- ----------------------------------------------------------------------------
CREATE TABLE school_class (
    id          BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    teacher_id  BIGINT NOT NULL UNIQUE REFERENCES teacher(id) ON DELETE CASCADE,
    name        VARCHAR(160) NOT NULL,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ----------------------------------------------------------------------------
-- Utilisateurs apprenants — table unifiée :
--   * élève de classe :  auth_provider='LOCAL',  class_id renseigné,
--                        email/password_hash NULL tant que le code n'est pas
--                        échangé (status='PENDING').
--   * apprenant libre :  auth_provider='GOOGLE', google_sub renseigné,
--                        class_id NULL, pas de mot de passe.
-- ----------------------------------------------------------------------------
CREATE TABLE app_user (
    id             BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    auth_provider  VARCHAR(16)  NOT NULL DEFAULT 'LOCAL'
                   CHECK (auth_provider IN ('LOCAL', 'GOOGLE')),
    class_id       BIGINT REFERENCES school_class(id) ON DELETE SET NULL,
    nom            VARCHAR(120),
    prenom         VARCHAR(120),
    email          VARCHAR(255),
    password_hash  VARCHAR(255),
    google_sub     VARCHAR(255) UNIQUE,
    avatar_url     VARCHAR(512),
    status         VARCHAR(16)  NOT NULL DEFAULT 'PENDING'
                   CHECK (status IN ('PENDING', 'ACTIVE')),
    created_at     TIMESTAMPTZ  NOT NULL DEFAULT now(),
    last_login_at  TIMESTAMPTZ
);

-- Un email ne peut servir qu'une fois, mais plusieurs élèves "PENDING"
-- peuvent coexister avec email NULL → index unique partiel, insensible à la casse.
CREATE UNIQUE INDEX ux_app_user_email
    ON app_user (lower(email)) WHERE email IS NOT NULL;

CREATE INDEX ix_app_user_class ON app_user (class_id);

-- ----------------------------------------------------------------------------
-- Codes de première connexion (distribués par le prof, usage unique, hashés)
-- ----------------------------------------------------------------------------
CREATE TABLE login_code (
    id           BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id      BIGINT NOT NULL UNIQUE REFERENCES app_user(id) ON DELETE CASCADE,
    code_hash    VARCHAR(255) NOT NULL,        -- hash bcrypt du code complet, jamais le code en clair
    code_prefix  VARCHAR(16) UNIQUE,           -- préfixe non secret servant de clé de recherche rapide
    redeemed_at  TIMESTAMPTZ,                  -- NULL = encore utilisable
    expires_at   TIMESTAMPTZ,
    created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ----------------------------------------------------------------------------
-- Catalogue des langages
--   mode = stratégie de pratique côté front :
--     PYODIDE      → exécution Python dans le navigateur
--     LIVE_PREVIEW → rendu HTML/CSS dans une iframe
--     OUTPUT_CHECK → comparaison de la sortie attendue (Java/C/PHP)
-- ----------------------------------------------------------------------------
CREATE TABLE language (
    id          BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    code        VARCHAR(16) NOT NULL UNIQUE,   -- 'python','java','html','css','php','c'
    name        VARCHAR(64) NOT NULL,
    mode        VARCHAR(16) NOT NULL
                CHECK (mode IN ('PYODIDE', 'LIVE_PREVIEW', 'OUTPUT_CHECK')),
    sort_order  INT NOT NULL DEFAULT 0
);

-- ----------------------------------------------------------------------------
-- Leçons et exercices (métadonnées ; le contenu prose vit côté front)
-- ----------------------------------------------------------------------------
CREATE TABLE lesson (
    id           BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    language_id  BIGINT NOT NULL REFERENCES language(id) ON DELETE CASCADE,
    slug         VARCHAR(120) NOT NULL,        -- ex. 'py-01-hello'
    title        VARCHAR(200) NOT NULL,
    sort_order   INT NOT NULL DEFAULT 0,
    UNIQUE (language_id, slug)
);

CREATE TABLE exercise (
    id               BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    lesson_id        BIGINT NOT NULL REFERENCES lesson(id) ON DELETE CASCADE,
    slug             VARCHAR(120) NOT NULL,
    kind             VARCHAR(16) NOT NULL
                     CHECK (kind IN ('PYODIDE', 'LIVE_PREVIEW', 'OUTPUT_CHECK')),
    prompt           TEXT,
    expected_output  TEXT,
    max_score        INT NOT NULL DEFAULT 100,
    sort_order       INT NOT NULL DEFAULT 0,
    UNIQUE (lesson_id, slug)
);

-- ----------------------------------------------------------------------------
-- Progression (1 ligne par (utilisateur, leçon)) — alimente le tableau prof
-- ----------------------------------------------------------------------------
CREATE TABLE lesson_progress (
    id            BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id       BIGINT NOT NULL REFERENCES app_user(id) ON DELETE CASCADE,
    lesson_id     BIGINT NOT NULL REFERENCES lesson(id) ON DELETE CASCADE,
    status        VARCHAR(16) NOT NULL DEFAULT 'STARTED'
                  CHECK (status IN ('STARTED', 'COMPLETED')),
    score         INT NOT NULL DEFAULT 0,
    started_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
    completed_at  TIMESTAMPTZ,
    UNIQUE (user_id, lesson_id)
);

-- ----------------------------------------------------------------------------
-- Soumissions (journal append-only des tentatives d'exercices)
-- ----------------------------------------------------------------------------
CREATE TABLE submission (
    id              BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id         BIGINT NOT NULL REFERENCES app_user(id) ON DELETE CASCADE,
    exercise_id     BIGINT NOT NULL REFERENCES exercise(id) ON DELETE CASCADE,
    passed          BOOLEAN NOT NULL,
    score           INT NOT NULL DEFAULT 0,
    submitted_code  TEXT,
    actual_output   TEXT,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX ix_submission_user       ON submission (user_id);
CREATE INDEX ix_submission_exercise   ON submission (exercise_id);
CREATE INDEX ix_lesson_progress_user  ON lesson_progress (user_id);

COMMIT;
