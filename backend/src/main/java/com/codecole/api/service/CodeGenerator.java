package com.codecole.api.service;

import java.security.SecureRandom;
import org.springframework.stereotype.Component;

/**
 * Génère les codes de première connexion sous la forme PREFIX-SECRET.
 * Le préfixe (non secret) sert de clé de recherche rapide ; le code complet
 * est ensuite hashé en base. Alphabet sans caractères ambigus (ni O/0/I/1).
 */
@Component
public class CodeGenerator {

    private static final char[] ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789".toCharArray();
    private static final int PREFIX_LEN = 5;
    private static final int SECRET_LEN = 6;

    private final SecureRandom random = new SecureRandom();

    public record GeneratedCode(String full, String prefix) {}

    public GeneratedCode generate() {
        String prefix = random(PREFIX_LEN);
        String secret = random(SECRET_LEN);
        return new GeneratedCode(prefix + "-" + secret, prefix);
    }

    private String random(int length) {
        StringBuilder sb = new StringBuilder(length);
        for (int i = 0; i < length; i++) {
            sb.append(ALPHABET[random.nextInt(ALPHABET.length)]);
        }
        return sb.toString();
    }
}
