package com.codecole.api.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.autoconfigure.condition.ConditionalOnExpression;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.oauth2.client.CommonOAuth2Provider;
import org.springframework.security.oauth2.client.registration.ClientRegistration;
import org.springframework.security.oauth2.client.registration.ClientRegistrationRepository;
import org.springframework.security.oauth2.client.registration.InMemoryClientRegistrationRepository;

/**
 * Enregistre le client OAuth2 Google UNIQUEMENT si app.google.client-id est
 * renseigné. Sans identifiants, ce bean n'existe pas, la connexion Google est
 * désactivée et l'application démarre quand même (le bouton est masqué côté
 * front via /api/auth/providers).
 *
 * Pour activer : définir GOOGLE_CLIENT_ID et GOOGLE_CLIENT_SECRET, et déclarer
 * l'URI de redirection http://localhost:8080/login/oauth2/code/google dans la
 * console Google Cloud. Aucune modification de code nécessaire.
 */
@Configuration
public class GoogleOAuthConfig {

    @Bean
    @ConditionalOnExpression("'${app.google.client-id:}'.length() > 0")
    ClientRegistrationRepository clientRegistrationRepository(
            @Value("${app.google.client-id}") String clientId,
            @Value("${app.google.client-secret:}") String clientSecret) {

        ClientRegistration google = CommonOAuth2Provider.GOOGLE
                .getBuilder("google")
                .clientId(clientId)
                .clientSecret(clientSecret)
                .scope("openid", "email", "profile")
                .build();

        return new InMemoryClientRegistrationRepository(google);
    }
}
