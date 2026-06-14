package com.codecole.api.service;

import com.codecole.api.domain.Exercise;
import com.codecole.api.domain.Language;
import com.codecole.api.domain.Lesson;
import com.codecole.api.domain.PracticeMode;
import com.codecole.api.dto.CurriculumDtos.LanguageDto;
import com.codecole.api.repo.ExerciseRepository;
import com.codecole.api.repo.LanguageRepository;
import com.codecole.api.repo.LessonRepository;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Catalogue des langages + création paresseuse des leçons/exercices.
 * Le contenu (prose, code) vit côté front ; ici on ne matérialise que les
 * lignes nécessaires aux clés étrangères de la progression, à la demande.
 */
@Service
public class CurriculumService {

    private final LanguageRepository languages;
    private final LessonRepository lessons;
    private final ExerciseRepository exercises;

    public CurriculumService(LanguageRepository languages,
                             LessonRepository lessons,
                             ExerciseRepository exercises) {
        this.languages = languages;
        this.lessons = lessons;
        this.exercises = exercises;
    }

    @Transactional(readOnly = true)
    public List<LanguageDto> listLanguages() {
        return languages.findAllByOrderBySortOrderAsc().stream()
                .map(l -> new LanguageDto(l.getCode(), l.getName(), l.getMode().name(), l.getSortOrder()))
                .toList();
    }

    @Transactional
    public Language ensureLanguage(String code, String name, String mode) {
        return languages.findByCode(code).orElseGet(() -> {
            Language l = new Language();
            l.setCode(code);
            l.setName(name != null ? name : code);
            l.setMode(parseMode(mode));
            l.setSortOrder(999);
            return languages.save(l);
        });
    }

    @Transactional
    public Lesson ensureLesson(Long languageId, String slug, String title, Integer order) {
        return lessons.findByLanguageIdAndSlug(languageId, slug).orElseGet(() -> {
            Lesson l = new Lesson();
            l.setLanguageId(languageId);
            l.setSlug(slug);
            l.setTitle(title != null ? title : slug);
            l.setSortOrder(order != null ? order : 0);
            return lessons.save(l);
        });
    }

    @Transactional
    public Exercise ensureExercise(Long lessonId, String slug, String kind, Integer order) {
        return exercises.findByLessonIdAndSlug(lessonId, slug).orElseGet(() -> {
            Exercise e = new Exercise();
            e.setLessonId(lessonId);
            e.setSlug(slug);
            e.setKind(parseMode(kind));
            e.setMaxScore(100);
            e.setSortOrder(order != null ? order : 0);
            return exercises.save(e);
        });
    }

    private static PracticeMode parseMode(String value) {
        if (value == null) {
            return PracticeMode.OUTPUT_CHECK;
        }
        try {
            return PracticeMode.valueOf(value.trim().toUpperCase());
        } catch (IllegalArgumentException ex) {
            return PracticeMode.OUTPUT_CHECK;
        }
    }
}
