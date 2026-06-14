package com.codecole.api.repo;

import com.codecole.api.domain.Exercise;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ExerciseRepository extends JpaRepository<Exercise, Long> {
    Optional<Exercise> findByLessonIdAndSlug(Long lessonId, String slug);
    List<Exercise> findByLessonIdOrderBySortOrderAsc(Long lessonId);
}
