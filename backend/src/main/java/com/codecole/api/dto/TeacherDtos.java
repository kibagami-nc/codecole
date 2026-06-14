package com.codecole.api.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import java.util.List;

/** DTO du parcours professeur. */
public final class TeacherDtos {

    private TeacherDtos() {}

    public record CreateClassRequest(
            @NotBlank String name) {}

    public record ClassResponse(
            Long id,
            String name) {}

    public record StudentInput(
            @NotBlank String prenom,
            @NotBlank String nom) {}

    public record CreateStudentsRequest(
            @NotEmpty List<StudentInput> students) {}

    /** Le code en clair n'est renvoyé qu'à cette occasion, jamais ensuite. */
    public record StudentWithCode(
            Long id,
            String prenom,
            String nom,
            String code) {}

    public record CreateStudentsResponse(
            List<StudentWithCode> students) {}

    public record GenerateCodeResponse(
            Long studentId,
            String code) {}

    public record LanguageProgressDto(
            String languageCode,
            int started,
            int completed,
            int score) {}

    public record StudentProgressDto(
            Long id,
            String prenom,
            String nom,
            String email,
            String status,
            boolean hasCode,
            String codePrefix,
            boolean codeRedeemed,
            int lessonsStarted,
            int lessonsCompleted,
            int totalScore,
            List<LanguageProgressDto> byLanguage) {}

    public record TeacherProgressResponse(
            String className,
            List<StudentProgressDto> students) {}

    public record StudentProgressItem(
            String languageCode,
            String lessonSlug,
            String status,
            int score) {}

    /** Vue détaillée d'un élève : identité + progression leçon par leçon. */
    public record StudentDetailResponse(
            Long id,
            String prenom,
            String nom,
            String email,
            String status,
            boolean hasCode,
            String codePrefix,
            boolean codeRedeemed,
            List<StudentProgressItem> items) {}
}
