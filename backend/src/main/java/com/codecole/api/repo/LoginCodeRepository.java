package com.codecole.api.repo;

import com.codecole.api.domain.LoginCode;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LoginCodeRepository extends JpaRepository<LoginCode, Long> {
    Optional<LoginCode> findByCodePrefix(String codePrefix);
    Optional<LoginCode> findByUserId(Long userId);
    List<LoginCode> findByUserIdIn(List<Long> userIds);
}
