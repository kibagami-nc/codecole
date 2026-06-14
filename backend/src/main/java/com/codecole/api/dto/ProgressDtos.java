package com.codecole.api.dto;

import jakarta.validation.constraints.NotBlank;

/** DTO de suivi de progression. Le front envoie assez de métadonnées pour que
 * le backend crée à la volée langage/leçon/exercice si nécessaire. */
public final class ProgressDtos {

    private ProgressDtos() {}

    public record StartLessonRequest(
            @NotBlank String languageCode,
            String languageName,
            String languageMode,
            @NotBlank String lessonSlug,
            String lessonTitle,
            Integer lessonOrder) {}

    public record SubmitProgressRequest(
            @NotBlank String languageCode,
            String languageName,
            String languageMode,
            @NotBlank String lessonSlug,
            String lessonTitle,
            Integer lessonOrder,
            @NotBlank String exerciseSlug,
            String exerciseKind,
            boolean passed,
            int score,
            String code,
            String actualOutput,
            Boolean lessonCompleted) {}

    public record ProgressAck(
            String lessonSlug,
            String status,
            int score) {}

    public record MyProgressItem(
            String languageCode,
            String lessonSlug,
            String status,
            int score) {}
}
