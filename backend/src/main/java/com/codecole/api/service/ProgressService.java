package com.codecole.api.service;

import com.codecole.api.domain.Exercise;
import com.codecole.api.domain.Language;
import com.codecole.api.domain.Lesson;
import com.codecole.api.domain.LessonProgress;
import com.codecole.api.domain.ProgressStatus;
import com.codecole.api.domain.Submission;
import com.codecole.api.dto.ProgressDtos.MyProgressItem;
import com.codecole.api.dto.ProgressDtos.ProgressAck;
import com.codecole.api.dto.ProgressDtos.StartLessonRequest;
import com.codecole.api.dto.ProgressDtos.SubmitProgressRequest;
import com.codecole.api.repo.LanguageRepository;
import com.codecole.api.repo.LessonProgressRepository;
import com.codecole.api.repo.LessonRepository;
import com.codecole.api.repo.SubmissionRepository;
import java.time.Instant;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ProgressService {

    private final CurriculumService curriculum;
    private final LessonProgressRepository progress;
    private final SubmissionRepository submissions;
    private final LessonRepository lessons;
    private final LanguageRepository languages;

    public ProgressService(CurriculumService curriculum,
                           LessonProgressRepository progress,
                           SubmissionRepository submissions,
                           LessonRepository lessons,
                           LanguageRepository languages) {
        this.curriculum = curriculum;
        this.progress = progress;
        this.submissions = submissions;
        this.lessons = lessons;
        this.languages = languages;
    }

    @Transactional(readOnly = true)
    public List<MyProgressItem> myProgress(Long userId) {
        Map<Long, String> langIdToCode = languages.findAll().stream()
                .collect(Collectors.toMap(Language::getId, Language::getCode));
        Map<Long, Lesson> lessonById = lessons.findAll().stream()
                .collect(Collectors.toMap(Lesson::getId, l -> l));
        return progress.findByUserId(userId).stream().map(lp -> {
            Lesson lesson = lessonById.get(lp.getLessonId());
            String langCode = lesson != null ? langIdToCode.getOrDefault(lesson.getLanguageId(), "?") : "?";
            String slug = lesson != null ? lesson.getSlug() : String.valueOf(lp.getLessonId());
            return new MyProgressItem(langCode, slug, lp.getStatus().name(), lp.getScore());
        }).toList();
    }

    @Transactional
    public ProgressAck startLesson(Long userId, StartLessonRequest req) {
        Language lang = curriculum.ensureLanguage(req.languageCode(), req.languageName(), req.languageMode());
        Lesson lesson = curriculum.ensureLesson(lang.getId(), req.lessonSlug(), req.lessonTitle(), req.lessonOrder());
        LessonProgress lp = upsertProgress(userId, lesson.getId());
        return new ProgressAck(lesson.getSlug(), lp.getStatus().name(), lp.getScore());
    }

    @Transactional
    public ProgressAck submit(Long userId, SubmitProgressRequest req) {
        Language lang = curriculum.ensureLanguage(req.languageCode(), req.languageName(), req.languageMode());
        Lesson lesson = curriculum.ensureLesson(lang.getId(), req.lessonSlug(), req.lessonTitle(), req.lessonOrder());
        Exercise exercise = curriculum.ensureExercise(lesson.getId(), req.exerciseSlug(), req.exerciseKind(), null);

        Submission s = new Submission();
        s.setUserId(userId);
        s.setExerciseId(exercise.getId());
        s.setPassed(req.passed());
        s.setScore(req.score());
        s.setSubmittedCode(req.code());
        s.setActualOutput(req.actualOutput());
        submissions.save(s);

        LessonProgress lp = upsertProgress(userId, lesson.getId());
        if (req.score() > lp.getScore()) {
            lp.setScore(req.score());
        }
        if (Boolean.TRUE.equals(req.lessonCompleted()) && lp.getStatus() != ProgressStatus.COMPLETED) {
            lp.setStatus(ProgressStatus.COMPLETED);
            lp.setCompletedAt(Instant.now());
        }
        progress.save(lp);
        return new ProgressAck(lesson.getSlug(), lp.getStatus().name(), lp.getScore());
    }

    private LessonProgress upsertProgress(Long userId, Long lessonId) {
        return progress.findByUserIdAndLessonId(userId, lessonId).orElseGet(() -> {
            LessonProgress lp = new LessonProgress();
            lp.setUserId(userId);
            lp.setLessonId(lessonId);
            lp.setStatus(ProgressStatus.STARTED);
            lp.setScore(0);
            return progress.save(lp);
        });
    }
}
