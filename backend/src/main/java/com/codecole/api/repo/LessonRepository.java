package com.codecole.api.repo;

import com.codecole.api.domain.Lesson;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LessonRepository extends JpaRepository<Lesson, Long> {
    Optional<Lesson> findByLanguageIdAndSlug(Long languageId, String slug);
    List<Lesson> findByLanguageIdOrderBySortOrderAsc(Long languageId);
}
