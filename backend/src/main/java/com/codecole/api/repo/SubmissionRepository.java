package com.codecole.api.repo;

import com.codecole.api.domain.Submission;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SubmissionRepository extends JpaRepository<Submission, Long> {
    List<Submission> findByUserIdOrderByCreatedAtDesc(Long userId);
    long countByUserIdAndPassedTrue(Long userId);
}
