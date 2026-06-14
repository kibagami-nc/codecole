package com.codecole.api.dto;

import jakarta.validation.constraints.NotNull;

/** DTO d'exécution de code côté serveur (actuellement : Java). */
public final class ExecuteDtos {

    public record ExecuteRequest(@NotNull String code) {}

    /** stdout = sortie du programme ; error = message d'erreur (compilation ou exécution), sinon null. */
    public record ExecuteResponse(String stdout, String error) {}

    private ExecuteDtos() {}
}
