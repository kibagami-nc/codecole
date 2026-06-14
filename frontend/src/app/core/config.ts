/**
 * Configuration applicative.
 *
 * backend = 'mock'  → l'application fonctionne seule, sans le serveur Java
 *                     (données de démonstration en localStorage). Idéal pour
 *                     découvrir l'app sans installer PostgreSQL/JDK.
 * backend = 'live'  → l'application appelle l'API Spring Boot via /api
 *                     (proxy vers http://localhost:8080).
 *
 * Passez en 'live' une fois le backend démarré.
 */
export const APP_CONFIG = {
  backend: 'mock' as 'mock' | 'live',
  apiBase: '/api',
  // Le bouton Google vise directement le backend (:8080) pour garder une
  // redirect_uri stable côté Google Cloud.
  googleStartUrl: 'http://localhost:8080/oauth2/authorization/google',
};

/** Clé localStorage du jeton de session (partagée AuthService ↔ MockBackend). */
export const TOKEN_KEY = 'cc.token';
