package com.codecole.api.domain;

/** Cycle de vie d'un compte apprenant. */
public enum UserStatus {
    PENDING,  // code non encore échangé (pas d'email/mot de passe)
    ACTIVE
}
