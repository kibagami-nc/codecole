package com.codecole.api.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.Date;
import javax.crypto.SecretKey;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

/**
 * Émission et vérification des JWT (HS256, sans état).
 * Deux types de jetons :
 *   - jeton de session    : claim "role" (TEACHER/STUDENT), longue durée.
 *   - ticket de rachat     : claim "purpose"=SET_CREDENTIALS, courte durée,
 *                            autorise uniquement /api/auth/set-credentials.
 */
@Service
public class JwtService {

    public static final String PURPOSE_SET_CREDENTIALS = "SET_CREDENTIALS";

    private final SecretKey key;
    private final long sessionTtlMinutes;

    public JwtService(
            @Value("${app.jwt.secret}") String secret,
            @Value("${app.jwt.ttl-minutes:720}") long sessionTtlMinutes) {
        byte[] keyBytes = secret.getBytes(StandardCharsets.UTF_8);
        if (keyBytes.length < 32) {
            throw new IllegalStateException(
                    "app.jwt.secret doit faire au moins 32 caractères pour HS256.");
        }
        this.key = Keys.hmacShaKeyFor(keyBytes);
        this.sessionTtlMinutes = sessionTtlMinutes;
    }

    /** Jeton de session complet pour un utilisateur authentifié. */
    public String generateSessionToken(Long userId, String role, String email) {
        Instant now = Instant.now();
        return Jwts.builder()
                .subject(String.valueOf(userId))
                .claim("role", role)
                .claim("email", email)
                .issuedAt(Date.from(now))
                .expiration(Date.from(now.plusSeconds(sessionTtlMinutes * 60)))
                .signWith(key)
                .compact();
    }

    /** Ticket court n'autorisant que la définition des identifiants (1re connexion). */
    public String generateRedemptionTicket(Long userId) {
        Instant now = Instant.now();
        return Jwts.builder()
                .subject(String.valueOf(userId))
                .claim("purpose", PURPOSE_SET_CREDENTIALS)
                .issuedAt(Date.from(now))
                .expiration(Date.from(now.plusSeconds(15 * 60)))
                .signWith(key)
                .compact();
    }

    /** Vérifie la signature + l'expiration et renvoie les claims (lève une exception sinon). */
    public Claims parse(String token) {
        return Jwts.parser()
                .verifyWith(key)
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }

    public Long userId(Claims claims) {
        return Long.valueOf(claims.getSubject());
    }

    public String role(Claims claims) {
        return claims.get("role", String.class);
    }

    public String email(Claims claims) {
        return claims.get("email", String.class);
    }

    public String purpose(Claims claims) {
        return claims.get("purpose", String.class);
    }
}
