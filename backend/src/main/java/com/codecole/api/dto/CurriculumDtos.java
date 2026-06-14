package com.codecole.api.dto;

public final class CurriculumDtos {

    private CurriculumDtos() {}

    public record LanguageDto(
            String code,
            String name,
            String mode,
            int sortOrder) {}
}
