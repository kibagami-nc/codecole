package com.codecole.api.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/** DTO d'authentification (records imbriqués). */
public final class AuthDtos {

    private AuthDtos() {}

    public record LoginRequest(
            @NotBlank @Email String email,
            @NotBlank String password) {}

    public record TokenResponse(
            String token,
            String role,
            String email,
            String displayName) {}

    public record RedeemCodeRequest(
            @NotBlank String code) {}

    /** Renvoyé après un code valide : le ticket autorise /set-credentials. */
    public record RedeemCodeResponse(
            String ticket,
            String prenom,
            String nom) {}

    public record SetCredentialsRequest(
            @NotBlank @Email String email,
            @NotBlank @Size(min = 8, message = "Le mot de passe doit faire au moins 8 caractères.") String password) {}

    public record MeResponse(
            Long id,
            String role,
            String email,
            String prenom,
            String nom,
            String avatarUrl,
            Long classId) {}

    public record ProvidersResponse(
            boolean googleEnabled) {}
}
