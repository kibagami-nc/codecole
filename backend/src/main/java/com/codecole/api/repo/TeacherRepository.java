package com.codecole.api.repo;

import com.codecole.api.domain.Teacher;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TeacherRepository extends JpaRepository<Teacher, Long> {
    Optional<Teacher> findByEmailIgnoreCase(String email);
    boolean existsByEmailIgnoreCase(String email);
}
