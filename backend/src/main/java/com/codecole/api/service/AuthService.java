package com.codecole.api.service;

import com.codecole.api.domain.AppUser;
import com.codecole.api.domain.LoginCode;
import com.codecole.api.domain.Teacher;
import com.codecole.api.domain.UserStatus;
import com.codecole.api.dto.AuthDtos.LoginRequest;
import com.codecole.api.dto.AuthDtos.MeResponse;
import com.codecole.api.dto.AuthDtos.RedeemCodeResponse;
import com.codecole.api.dto.AuthDtos.SetCredentialsRequest;
import com.codecole.api.dto.AuthDtos.TokenResponse;
import com.codecole.api.repo.AppUserRepository;
import com.codecole.api.repo.LoginCodeRepository;
import com.codecole.api.repo.SchoolClassRepository;
import com.codecole.api.repo.TeacherRepository;
import com.codecole.api.security.AppPrincipal;
import com.codecole.api.security.JwtService;
import io.jsonwebtoken.Claims;
import java.time.Instant;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.client.registration.ClientRegistrationRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class AuthService {

    private final TeacherRepository teachers;
    private final AppUserRepository users;
    private final LoginCodeRepository codes;
    private final SchoolClassRepository classes;
    private final PasswordEncoder encoder;
    private final JwtService jwt;
    private final ObjectProvider<ClientRegistrationRepository> googleClients;

    public AuthService(TeacherRepository teachers,
                       AppUserRepository users,
                       LoginCodeRepository codes,
                       SchoolClassRepository classes,
                       PasswordEncoder encoder,
                       JwtService jwt,
                       ObjectProvider<ClientRegistrationRepository> googleClients) {
        this.teachers = teachers;
        this.users = users;
        this.codes = codes;
        this.classes = classes;
        this.encoder = encoder;
        this.jwt = jwt;
        this.googleClients = googleClients;
    }

    public boolean googleEnabled() {
        return googleClients.getIfAvailable() != null;
    }

    /** Connexion email + mot de passe, prof OU élève déjà activé. */
    @Transactional
    public TokenResponse login(LoginRequest req) {
        Teacher teacher = teachers.findByEmailIgnoreCase(req.email()).orElse(null);
        if (teacher != null && encoder.matches(req.password(), teacher.getPasswordHash())) {
            String token = jwt.generateSessionToken(teacher.getId(), "TEACHER", teacher.getEmail());
            return new TokenResponse(token, "TEACHER", teacher.getEmail(), teacher.getFullName());
        }

        AppUser user = users.findByEmailIgnoreCase(req.email()).orElse(null);
        if (user != null && user.getStatus() == UserStatus.ACTIVE
                && user.getPasswordHash() != null
                && encoder.matches(req.password(), user.getPasswordHash())) {
            user.setLastLoginAt(Instant.now());
            users.save(user);
            String token = jwt.generateSessionToken(user.getId(), "STUDENT", user.getEmail());
            return new TokenResponse(token, "STUDENT", user.getEmail(), displayName(user));
        }

        throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Identifiants invalides.");
    }

    /** Étape 1 de la 1re connexion : valider le code et délivrer un ticket. */
    @Transactional(readOnly = true)
    public RedeemCodeResponse redeemCode(String rawCode) {
        String code = rawCode.trim().toUpperCase();
        int dash = code.indexOf('-');
        if (dash <= 0) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Code invalide.");
        }
        String prefix = code.substring(0, dash);
        LoginCode lc = codes.findByCodePrefix(prefix)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Code invalide."));

        if (lc.getRedeemedAt() != null) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Ce code a déjà été utilisé.");
        }
        if (lc.getExpiresAt() != null && lc.getExpiresAt().isBefore(Instant.now())) {
            throw new ResponseStatusException(HttpStatus.GONE, "Ce code a expiré.");
        }
        if (!encoder.matches(code, lc.getCodeHash())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Code invalide.");
        }

        AppUser user = users.findById(lc.getUserId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Code invalide."));
        String ticket = jwt.generateRedemptionTicket(user.getId());
        return new RedeemCodeResponse(ticket, user.getPrenom(), user.getNom());
    }

    /** Étape 2 : poser email + mot de passe et consommer le code (même transaction). */
    @Transactional
    public TokenResponse setCredentials(String authorizationHeader, SetCredentialsRequest req) {
        Claims claims = parseTicket(authorizationHeader);
        Long userId = jwt.userId(claims);

        AppUser user = users.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Ticket invalide."));
        if (user.getStatus() == UserStatus.ACTIVE) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Ce compte est déjà activé.");
        }
        if (users.existsByEmailIgnoreCase(req.email())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Cette adresse email est déjà utilisée.");
        }

        user.setEmail(req.email());
        user.setPasswordHash(encoder.encode(req.password()));
        user.setStatus(UserStatus.ACTIVE);
        user.setLastLoginAt(Instant.now());
        users.save(user);

        codes.findByUserId(userId).ifPresent(lc -> {
            lc.setRedeemedAt(Instant.now());
            codes.save(lc);
        });

        String token = jwt.generateSessionToken(user.getId(), "STUDENT", user.getEmail());
        return new TokenResponse(token, "STUDENT", user.getEmail(), displayName(user));
    }

    @Transactional(readOnly = true)
    public MeResponse me(AppPrincipal principal) {
        if ("TEACHER".equals(principal.role())) {
            Teacher teacher = teachers.findById(principal.userId())
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Compte introuvable."));
            Long classId = classes.findByTeacherId(teacher.getId()).map(c -> c.getId()).orElse(null);
            return new MeResponse(teacher.getId(), "TEACHER", teacher.getEmail(),
                    teacher.getFullName(), null, null, classId);
        }
        AppUser user = users.findById(principal.userId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Compte introuvable."));
        return new MeResponse(user.getId(), "STUDENT", user.getEmail(),
                user.getPrenom(), user.getNom(), user.getAvatarUrl(), user.getClassId());
    }

    private Claims parseTicket(String authorizationHeader) {
        if (authorizationHeader == null || !authorizationHeader.startsWith("Bearer ")) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Ticket manquant.");
        }
        try {
            Claims claims = jwt.parse(authorizationHeader.substring(7).trim());
            if (!JwtService.PURPOSE_SET_CREDENTIALS.equals(jwt.purpose(claims))) {
                throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Ticket invalide.");
            }
            return claims;
        } catch (ResponseStatusException e) {
            throw e;
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Ticket invalide ou expiré.");
        }
    }

    private static String displayName(AppUser u) {
        String prenom = u.getPrenom() != null ? u.getPrenom() : "";
        String nom = u.getNom() != null ? u.getNom() : "";
        return (prenom + " " + nom).trim();
    }
}
