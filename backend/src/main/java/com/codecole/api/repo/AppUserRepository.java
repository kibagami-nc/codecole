package com.codecole.api.repo;

import com.codecole.api.domain.AppUser;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AppUserRepository extends JpaRepository<AppUser, Long> {
    Optional<AppUser> findByEmailIgnoreCase(String email);
    Optional<AppUser> findByGoogleSub(String googleSub);
    List<AppUser> findByClassIdOrderByNomAscPrenomAsc(Long classId);
    boolean existsByEmailIgnoreCase(String email);
}
