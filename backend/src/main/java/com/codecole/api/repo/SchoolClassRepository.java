package com.codecole.api.repo;

import com.codecole.api.domain.SchoolClass;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SchoolClassRepository extends JpaRepository<SchoolClass, Long> {
    Optional<SchoolClass> findByTeacherId(Long teacherId);
}
