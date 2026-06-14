package com.codecole.api.config;

import com.codecole.api.security.JwtAuthEntryPoint;
import com.codecole.api.security.JwtAuthFilter;
import com.codecole.api.security.OAuth2LoginSuccessHandler;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.annotation.Order;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.client.registration.ClientRegistrationRepository;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfigurationSource;

/**
 * Deux chaînes de filtres, isolées par securityMatcher :
 *   - Chaîne API (/api/**)  : sans état, JWT, 401 JSON. (@Order 1)
 *   - Chaîne web (le reste) : connexion OAuth2 Google si configurée. (@Order 2)
 * Cette séparation évite que des appels /api non authentifiés soient
 * redirigés (302) vers la page de connexion Google.
 */
@Configuration
@EnableWebSecurity
public class SecurityConfig {

    private final JwtAuthFilter jwtAuthFilter;
    private final JwtAuthEntryPoint entryPoint;
    private final CorsConfigurationSource corsSource;

    public SecurityConfig(JwtAuthFilter jwtAuthFilter,
                          JwtAuthEntryPoint entryPoint,
                          @Qualifier("corsConfigurationSource") CorsConfigurationSource corsSource) {
        this.jwtAuthFilter = jwtAuthFilter;
        this.entryPoint = entryPoint;
        this.corsSource = corsSource;
    }

    @Bean
    @Order(1)
    SecurityFilterChain apiChain(HttpSecurity http) throws Exception {
        http
            .securityMatcher("/api/**")
            .csrf(csrf -> csrf.disable())
            .cors(cors -> cors.configurationSource(corsSource))
            .sessionManagement(sm -> sm.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()
                .requestMatchers(
                        "/api/auth/login",
                        "/api/auth/redeem-code",
                        "/api/auth/set-credentials",
                        "/api/auth/providers").permitAll()
                .requestMatchers(HttpMethod.GET, "/api/curriculum/**").permitAll()
                // Exécution de code (Java) accessible sans session : permet au front
                // autonome (mode mock) d'appeler l'exécuteur. ⚠️ DEV/LOCAL UNIQUEMENT —
                // exécuter du code arbitraire sans authentification est dangereux : à
                // protéger (auth + bac à sable isolé) avant tout déploiement réel.
                .requestMatchers("/api/execute/**").permitAll()
                .requestMatchers("/api/teacher/**").hasRole("TEACHER")
                .requestMatchers("/api/progress/**", "/api/student/**").hasAnyRole("STUDENT", "TEACHER")
                .anyRequest().authenticated())
            .exceptionHandling(ex -> ex.authenticationEntryPoint(entryPoint))
            .httpBasic(basic -> basic.disable())
            .formLogin(form -> form.disable())
            .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);
        return http.build();
    }

    @Bean
    @Order(2)
    SecurityFilterChain webChain(HttpSecurity http,
                                 ObjectProvider<ClientRegistrationRepository> clientRegistrations,
                                 ObjectProvider<OAuth2LoginSuccessHandler> successHandler) throws Exception {
        http
            .cors(cors -> cors.configurationSource(corsSource))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/", "/error", "/login/**", "/oauth2/**").permitAll()
                .anyRequest().authenticated());

        // N'active la connexion Google que si un client OAuth2 est enregistré.
        if (clientRegistrations.getIfAvailable() != null) {
            http.oauth2Login(oauth -> oauth.successHandler(successHandler.getObject()));
        }
        return http.build();
    }

    @Bean
    PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
