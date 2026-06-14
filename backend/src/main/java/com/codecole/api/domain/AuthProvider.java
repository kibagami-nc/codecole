package com.codecole.api.domain;

/** Mécanisme d'authentification d'un apprenant. */
public enum AuthProvider {
    LOCAL,   // élève de classe : code puis email/mot de passe
    GOOGLE   // apprenant autonome : connexion Google
}
