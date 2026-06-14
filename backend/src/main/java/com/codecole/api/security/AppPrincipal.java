package com.codecole.api.security;

/** Identité authentifiée portée par le SecurityContext (issue du JWT). */
public record AppPrincipal(Long userId, String role, String email) {
}
